import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  provider: z.enum(["stripe", "paypal", "apple_pay", "alipay", "wechat_pay", "bank"]),
  amount: z.number().positive().default(180),
  currency: z.string().min(3).max(3).default("USD"),
  requestId: z.string().optional(),
});

const providerLabels = {
  stripe: "Stripe / Cards",
  paypal: "PayPal",
  apple_pay: "Apple Pay",
  alipay: "Alipay",
  wechat_pay: "WeChat Pay",
  bank: "Bank Transfer",
};

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid checkout request" }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    mode: "sandbox-placeholder",
    provider: parsed.data.provider,
    providerLabel: providerLabels[parsed.data.provider],
    amount: parsed.data.amount,
    currency: parsed.data.currency,
    paymentStatus: "pending",
    message: "Payment provider credentials are required before enabling live checkout.",
  });
}
