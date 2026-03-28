import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-03-25.dahlia",
});

export const PLANS: Record<string, { priceId: string | null; name: string }> = {
  start: { priceId: null, name: "Start (Gratis)" },
  plus: { priceId: process.env.STRIPE_PRICE_PLUS!, name: "Plus" },
  pro: { priceId: process.env.STRIPE_PRICE_PRO!, name: "Pro" },
  enterprise: { priceId: process.env.STRIPE_PRICE_ENTERPRISE!, name: "Enterprise" },
};
