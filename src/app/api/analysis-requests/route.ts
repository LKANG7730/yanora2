import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAnalysisRequest } from "@/lib/serverStore";

const schema = z.object({
  customerEmail: z.string().email().optional().or(z.literal("")),
  profile: z.object({
    phone: z.string().min(1),
    country: z.string().min(1),
    age: z.string().min(1),
    concern: z.string().min(1),
    surgeryPreference: z.string().min(1),
  }),
  photos: z.array(z.object({
    slot: z.string().min(1),
    name: z.string().min(1),
    dataUrl: z.string().optional(),
  })).min(4),
  paymentProvider: z.enum(["stripe", "paypal", "apple_pay", "alipay", "wechat_pay", "bank"]),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid analysis request" }, { status: 400 });
  }

  const request = await createAnalysisRequest({
    customerEmail: parsed.data.customerEmail || undefined,
    profile: parsed.data.profile,
    photos: parsed.data.photos,
    payment: {
      provider: parsed.data.paymentProvider,
      status: "pending",
      amount: 180,
      currency: "USD",
      reference: `yanora_${Date.now().toString(36)}`,
    },
  });

  return NextResponse.json({ success: true, request });
}
