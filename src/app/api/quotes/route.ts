import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Du måste vara inloggad" }, { status: 401 });
    }

    const body = await req.json();
    const { request_id, workshop_id, price, note, availability } = body;

    if (!request_id || !workshop_id || !price) {
      return NextResponse.json({ error: "Alla obligatoriska fält måste fyllas i" }, { status: 400 });
    }

    // Use service client to bypass RLS
    const serviceClient = createServiceClient();

    // Check max 3 quotes per request
    const { count, error: countError } = await serviceClient
      .from("quotes")
      .select("id", { count: "exact", head: true })
      .eq("request_id", request_id);

    if (countError) {
      console.error("Quote count error:", countError);
      return NextResponse.json({ error: "Kunde inte kontrollera antal offerter" }, { status: 500 });
    }

    if (count !== null && count >= 3) {
      return NextResponse.json({ error: "Max 3 offerter per förfrågan" }, { status: 400 });
    }

    const { data, error } = await serviceClient
      .from("quotes")
      .insert({
        request_id,
        workshop_id,
        price: Number(price),
        note: note || null,
        availability: availability || null,
        status: "pending",
      })
      .select()
      .single();

    if (error) {
      console.error("Quote insert error:", error);
      return NextResponse.json({ error: "Kunde inte skapa offert: " + error.message }, { status: 500 });
    }

    // Update service request status to "quoted"
    await serviceClient
      .from("service_requests")
      .update({ status: "quoted" })
      .eq("id", request_id);

    return NextResponse.json({ quote: data });
  } catch (err) {
    console.error("Quotes POST error:", err);
    return NextResponse.json({ error: "Något gick fel" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Du måste vara inloggad" }, { status: 401 });
    }

    const requestId = req.nextUrl.searchParams.get("request_id");

    if (!requestId) {
      return NextResponse.json({ error: "request_id krävs" }, { status: 400 });
    }

    // Use service client to bypass RLS for reading quotes with workshop names
    const serviceClient = createServiceClient();

    const { data, error } = await serviceClient
      .from("quotes")
      .select("*, workshops(name)")
      .eq("request_id", requestId)
      .order("price", { ascending: true });

    if (error) {
      return NextResponse.json({ error: "Kunde inte hämta offerter" }, { status: 500 });
    }

    // Map workshop name into quote object
    const quotes = (data || []).map((q: Record<string, unknown>) => ({
      ...q,
      workshop_name: (q.workshops as Record<string, string>)?.name || "Verkstad",
    }));

    return NextResponse.json({ quotes });
  } catch (err) {
    console.error("Quotes GET error:", err);
    return NextResponse.json({ error: "Något gick fel" }, { status: 500 });
  }
}
