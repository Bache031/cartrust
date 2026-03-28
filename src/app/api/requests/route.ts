import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase, createServiceClient } from "@/lib/supabase/server";
import { emailNewRequest } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Du måste vara inloggad" }, { status: 401 });
    }

    const body = await req.json();

    if (!body.reg || !body.service) {
      return NextResponse.json({ error: "Registreringsnummer och tjänst krävs" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("service_requests")
      .insert({
        customer_id: user.id,
        reg: body.reg || "",
        car_make: body.make || "",
        car_model: body.model || "",
        car_year: body.year ? parseInt(body.year) : null,
        service_type: body.service || "",
        description: body.description || "",
        mileage: body.mileage || "",
        preferred_date: body.preferred_date || null,
        city: body.city || "",
        pickup: body.pickup || false,
        status: "open",
      })
      .select()
      .single();

    if (error) {
      console.error("Service request insert error:", error);
      return NextResponse.json({ error: "Kunde inte skapa förfrågan: " + error.message }, { status: 500 });
    }

    // Notify workshops in the same city via email
    try {
      const sc = createServiceClient();
      const { data: workshops } = await sc
        .from("workshops")
        .select("email")
        .ilike("city", body.city || "%");

      if (workshops) {
        for (const w of workshops.slice(0, 20)) {
          if (w.email) {
            emailNewRequest(w.email, body.make || "", body.model || "", body.service || "", body.city || "");
          }
        }
      }
    } catch { /* don't block request creation if email fails */ }

    return NextResponse.json({ request: data });
  } catch (err) {
    console.error("Requests POST error:", err);
    return NextResponse.json({ error: "Något gick fel" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Du måste vara inloggad" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("service_requests")
      .select("*")
      .eq("customer_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: "Kunde inte hämta förfrågningar" }, { status: 500 });
    }

    return NextResponse.json({ requests: data });
  } catch (err) {
    console.error("Requests GET error:", err);
    return NextResponse.json({ error: "Något gick fel" }, { status: 500 });
  }
}
