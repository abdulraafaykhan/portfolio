import { NextResponse } from 'next/server';

import { contactSchema } from '@/lib/validation';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  // Email delivery is intentionally stubbed until RESEND_API_KEY is set.
  // To go live: npm install resend, then send here with Resend using
  // process.env.RESEND_API_KEY and deliver to the address in SITE.email.
  console.log('Contact form submission:', parsed.data);

  return NextResponse.json({ ok: true });
}
