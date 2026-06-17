import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createCustomer } from '@/lib/serverStore';

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  }

  try {
    await createCustomer(parsed.data);
  } catch (error) {
    if ((error as Error).message === 'EMAIL_EXISTS') {
      return NextResponse.json({ error: 'Email already exists' }, { status: 409 });
    }
    throw error;
  }

  return NextResponse.json({ success: true });
}
