import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  // If webhook secret is set, verify signature
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  let event: Stripe.Event;

  try {
    if (webhookSecret && sig) {
      event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
    } else {
      event = JSON.parse(body) as Stripe.Event;
    }
  } catch {
    return NextResponse.json({ error: "Webhook signature verification failed" }, { status: 400 });
  }

  const supabase = createServiceClient();

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const workshopId = session.metadata?.workshop_id;
      const plan = session.metadata?.plan;

      if (workshopId && plan) {
        await supabase
          .from("workshops")
          .update({
            plan,
            stripe_customer_id: session.customer as string,
          })
          .eq("id", workshopId);
      }
      break;
    }

    case "customer.subscription.updated": {
      const subscription = event.data.object as Stripe.Subscription;
      const workshopId = subscription.metadata?.workshop_id;
      const plan = subscription.metadata?.plan;

      if (workshopId) {
        const status = subscription.status;
        if (status === "active" && plan) {
          await supabase.from("workshops").update({ plan }).eq("id", workshopId);
        } else if (status === "canceled" || status === "unpaid") {
          await supabase.from("workshops").update({ plan: "start" }).eq("id", workshopId);
        }
      }
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const workshopId = subscription.metadata?.workshop_id;

      if (workshopId) {
        await supabase.from("workshops").update({ plan: "start" }).eq("id", workshopId);
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}
