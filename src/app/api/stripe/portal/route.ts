import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { workshopId } = await req.json();

    const supabase = createServiceClient();
    const { data: workshop } = await supabase
      .from("workshops")
      .select("stripe_customer_id")
      .eq("id", workshopId)
      .single();

    if (!workshop?.stripe_customer_id) {
      // No Stripe customer yet — create one and start checkout instead
      const { data: workshopFull } = await supabase
        .from("workshops")
        .select("name, email, plan")
        .eq("id", workshopId)
        .single();

      const customer = await stripe.customers.create({
        email: workshopFull?.email || undefined,
        name: workshopFull?.name || undefined,
        metadata: { workshop_id: workshopId },
      });

      await supabase
        .from("workshops")
        .update({ stripe_customer_id: customer.id })
        .eq("id", workshopId);

      // Determine price based on current plan
      const planMap: Record<string, string | undefined> = {
        plus: process.env.STRIPE_PRICE_PLUS,
        pro: process.env.STRIPE_PRICE_PRO,
        enterprise: process.env.STRIPE_PRICE_ENTERPRISE,
      };
      const priceId = planMap[workshopFull?.plan || ""] || process.env.STRIPE_PRICE_PRO;

      if (!priceId) {
        return NextResponse.json({ error: "Ingen prisplan hittad" }, { status: 400 });
      }

      const checkoutSession = await stripe.checkout.sessions.create({
        customer: customer.id,
        mode: "subscription",
        payment_method_types: ["card", "klarna"],
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/verkstad/dashboard?upgraded=true`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/verkstad/dashboard`,
        metadata: { workshop_id: workshopId, plan: workshopFull?.plan || "pro" },
        subscription_data: { metadata: { workshop_id: workshopId, plan: workshopFull?.plan || "pro" } },
      });

      return NextResponse.json({ url: checkoutSession.url });
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: workshop.stripe_customer_id,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/verkstad/dashboard`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe portal error:", error);
    return NextResponse.json({ error: "Kunde inte öppna kundportal" }, { status: 500 });
  }
}
