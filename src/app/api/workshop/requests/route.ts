import { NextResponse } from "next/server";
import { createServerSupabase, createServiceClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Du måste vara inloggad" }, { status: 401 });
    }

    // Use service client to bypass RLS
    const serviceClient = createServiceClient();

    const { data, error } = await serviceClient
      .from("service_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: "Kunde inte hämta förfrågningar" }, { status: 500 });
    }

    // Get quote counts per request
    const requestIds = (data || []).map((r: Record<string, unknown>) => r.id as string);
    let quoteCounts: Record<string, number> = {};

    if (requestIds.length > 0) {
      const { data: quotes, error: quotesError } = await serviceClient
        .from("quotes")
        .select("request_id")
        .in("request_id", requestIds);

      if (!quotesError && quotes) {
        quoteCounts = quotes.reduce((acc: Record<string, number>, q: Record<string, unknown>) => {
          const rid = q.request_id as string;
          acc[rid] = (acc[rid] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);
      }
    }

    const enrichedRequests = (data || []).map((r: Record<string, unknown>) => ({
      ...r,
      quote_count: quoteCounts[r.id as string] || 0,
    }));

    return NextResponse.json({ requests: enrichedRequests });
  } catch {
    return NextResponse.json({ error: "Något gick fel" }, { status: 500 });
  }
}
