import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, password, role, workshopData } = body;

    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { error: "Alla obligatoriska fält måste fyllas i" },
        { status: 400 }
      );
    }

    if (role !== "customer" && role !== "workshop") {
      return NextResponse.json(
        { error: "Ogiltig roll" },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    // Sign up with metadata (trigger auto-creates profile)
    const { data: signUpData, error: signUpError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { name, role, phone },
    });

    if (signUpError) {
      if (signUpError.message?.includes("already") || signUpError.message?.includes("exists")) {
        return NextResponse.json(
          { error: "E-postadressen är redan registrerad" },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: signUpError.message },
        { status: 400 }
      );
    }

    const user = signUpData.user;

    if (!user) {
      return NextResponse.json(
        { error: "Kunde inte skapa konto" },
        { status: 500 }
      );
    }

    // Update profile with phone if trigger didn't set it
    await supabase
      .from("profiles")
      .update({ phone })
      .eq("id", user.id);

    // If workshop role, create workshop record
    let workshop = null;
    if (role === "workshop" && workshopData) {
      const { data: workshopRow, error: workshopError } = await supabase
        .from("workshops")
        .insert({
          owner_id: user.id,
          name: workshopData.name,
          org_number: workshopData.org_number,
          address: workshopData.address || null,
          zip_code: workshopData.zip_code || null,
          city: workshopData.city || null,
          phone: phone || null,
          email: email,
          services: workshopData.services || [],
          plan: workshopData.plan || "start",
        })
        .select()
        .single();

      if (workshopError) {
        console.error("Workshop insert error:", workshopError);
      } else {
        workshop = workshopRow;
      }
    }

    // Fetch the profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("id, name, email, phone, role")
      .eq("id", user.id)
      .single();

    return NextResponse.json({ user, profile, workshop });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json(
      { error: "Något gick fel, försök igen" },
      { status: 500 }
    );
  }
}
