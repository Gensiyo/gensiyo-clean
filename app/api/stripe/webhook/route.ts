import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia",
});

export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "Missing signature" }, { status: 400 });

  const body = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // 订阅创建/付款成功最常用事件（你也可以按需加）
  if (
    event.type === "checkout.session.completed" ||
    event.type === "customer.subscription.created" ||
    event.type === "invoice.payment_succeeded"
  ) {
    const session = event.data.object as Stripe.Checkout.Session;

    const userId = session.metadata?.userId;
    const customerId =
      typeof session.customer === "string" ? session.customer : session.customer?.id;

    // TODO: 写入 DB：memberships (userId -> active)
    // 伪代码：
    // await upsertMembership({ userId, status: "active", stripe_customer_id: customerId })

    // 你先用 console.log 验证 webhook 是否成功收到：
    console.log("Membership activate:", { userId, customerId });
  }

  return NextResponse.json({ received: true });
}

