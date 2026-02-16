import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia", // 如果报错就删掉此行或改为你本地stripe版本支持的
});

export async function POST(req: Request) {
  const { userId } = await req.json();

  if (!userId) {
    return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL!;
  const priceId = process.env.STRIPE_PRICE_ID!;

  const session = await stripe.checkout.sessions.create({
    mode: "subscription", // 如果你要一次性付费，改成 payment
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/membership/success`,
    cancel_url: `${appUrl}/membership`,
    metadata: { userId },
  });

  return NextResponse.json({ url: session.url });
}

