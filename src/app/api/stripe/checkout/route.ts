import { NextRequest, NextResponse } from "next/server";
import { stripe, PLANS } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { plan, workshopId, email } = await req.json();

    const planConfig = PLANS[plan];
    if (!planConfig || !planConfig.priceId) {
      return NextResponse.json({ error: "Ogiltig plan" }, { status: 400 });
    }

    // Create or get Stripe customer
    const supabase = createServiceClient();
    const { data: workshop } = await supabase
      .from("workshops")
      .select("stripe_customer_id, name")
      .eq("id", workshopId)
      .single();

    let customerId = workshop?.stripe_customer_id;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email,
        name: workshop?.name || undefined,
        metadata: { workshop_id: workshopId },
      });
      customerId = customer.id;

      await supabase
        .from("workshops")
        .update({ stripe_customer_id: customerId })
        .eq("id", workshopId);
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: "subscription",
      payment_method_types: ["card", "klarna"],
      line_items: [{ price: planConfig.priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/verkstad/dashboard?upgraded=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/for-verkstader`,
      metadata: { workshop_id: workshopId, plan },
      subscription_data: {
        metadata: { workshop_id: workshopId, plan },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json({ error: "Kunde inte skapa betalning" }, { status: 500 });
  }
}
