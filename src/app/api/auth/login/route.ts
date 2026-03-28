import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "E-post och lösenord krävs" },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabase();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return NextResponse.json(
        { error: "Fel e-post eller lösenord" },
        { status: 401 }
      );
    }

    return NextResponse.json({ user: data.user });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Något gick fel, försök igen" },
      { status: 500 }
    );
  }
}
