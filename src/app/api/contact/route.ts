import { NextRequest, NextResponse } from 'next/server';
import { sendContactEmail, validateContact } from '@/lib/email';
import { sanitizeContactPayload } from '@/lib/email/validation';
import { rateLimit } from '@/lib/rateLimit';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a minute and try again.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  // Subtle honeypot trap for automated spam bots
  if (body && typeof body === 'object' && 'website' in body) {
    const honeypot = (body as { website?: unknown }).website;
    if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
      return NextResponse.json({ success: true });
    }
  }

  const validation = validateContact(body);
  if (!validation.valid) {
    const firstError = Object.values(validation.errors).find(Boolean) ?? 'Invalid input.';
    return NextResponse.json({ error: firstError }, { status: 400 });
  }

  const payload = sanitizeContactPayload(
    body as { name: string; email: string; subject: string; message: string }
  );

  try {
    const result = await sendContactEmail(payload);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error ?? 'Failed to send message.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact route error:', err);
    return NextResponse.json(
      { error: 'Unexpected error while sending message.' },
      { status: 500 }
    );
  }
}
