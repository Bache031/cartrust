import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase, createServiceClient } from "@/lib/supabase/server";
import { emailBookingConfirmed } from "@/lib/email";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: quoteId } = await params;
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Du måste vara inloggad" }, { status: 401 });
    }

    // Use service client to bypass RLS
    const sc = createServiceClient();

    // Get the quote with workshop name
    const { data: quote, error: quoteError } = await sc
      .from("quotes")
      .select("*, workshops(name)")
      .eq("id", quoteId)
      .single();

    if (quoteError || !quote) {
      return NextResponse.json({ error: "Offert hittades inte" }, { status: 404 });
    }

    // Get the service request
    const { data: request } = await sc
      .from("service_requests")
      .select("*")
      .eq("id", quote.request_id)
      .single();

    if (!request) {
      return NextResponse.json({ error: "Förfrågan hittades inte" }, { status: 404 });
    }

    const workshopName = (quote.workshops as Record<string, string>)?.name || "Verkstad";

    // Parse date/time/completion from quote note
    let bookedDate = "";
    let bookedTime = "";
    let estimatedCompletion = "";
    let quoteMessage = "";

    if (quote.availability) {
      const parts = (quote.availability as string).split(" kl ");
      if (parts.length === 2) {
        bookedDate = parts[0];
        bookedTime = parts[1];
      }
    }

    if (quote.note) {
      const lines = (quote.note as string).split("\n");
      for (const line of lines) {
        if (line.startsWith("Uppskattad tid:")) {
          estimatedCompletion = line.replace("Uppskattad tid:", "").trim();
        } else if (line.startsWith("Meddelande:")) {
          quoteMessage = line.replace("Meddelande:", "").trim();
        }
      }
    }

    // Build booking note with structured info
    const bookingNoteParts: string[] = [];
    if (bookedDate && bookedTime) bookingNoteParts.push(`Inlämning: ${bookedDate} kl ${bookedTime}`);
    if (estimatedCompletion) bookingNoteParts.push(`Uppskattad tid: ${estimatedCompletion}`);
    if (quoteMessage) bookingNoteParts.push(`Meddelande: ${quoteMessage}`);
    const bookingNote = bookingNoteParts.length > 0 ? bookingNoteParts.join("\n") : null;

    // Update quote status
    await sc.from("quotes").update({ status: "accepted" }).eq("id", quoteId);

    // Update request status
    await sc.from("service_requests").update({ status: "booked" }).eq("id", quote.request_id);

    // Create booking with correct field names
    const { data: booking, error: bookingError } = await sc
      .from("bookings")
      .insert({
        customer_id: user.id,
        workshop_id: quote.workshop_id,
        request_id: quote.request_id,
        quote_id: quoteId,
        reg: request.reg || "",
        car_info: `${request.car_make || ""} ${request.car_model || ""} ${request.car_year || ""}`.trim(),
        service_type: request.service_type || "",
        price: quote.price,
        note: bookingNote,
        status: "confirmed",
      })
      .select()
      .single();

    if (bookingError) {
      console.error("Booking insert error:", bookingError);
      return NextResponse.json({ error: "Kunde inte skapa bokning: " + bookingError.message }, { status: 500 });
    }

    // Email booking confirmation to customer
    try {
      const { data: customer } = await sc.from("profiles").select("email").eq("id", user.id).single();
      if (customer?.email) {
        const carInfo = `${request.car_make || ""} ${request.car_model || ""} ${request.car_year || ""}`.trim();
        emailBookingConfirmed(customer.email, workshopName, quote.price, carInfo, request.service_type || "");
      }
    } catch { /* don't block booking */ }

    return NextResponse.json({ booking });
  } catch (err) {
    console.error("Accept quote error:", err);
    return NextResponse.json({ error: "Något gick fel" }, { status: 500 });
  }
}
