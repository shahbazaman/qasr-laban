import { NextResponse } from 'next/server';
import { feedbackSchema } from '@/lib/validation';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = feedbackSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || 'Invalid feedback submission.';
      return NextResponse.json({ ok: false, message: firstIssue }, { status: 400 });
    }

    // Safe serverless stub — wire real integrations behind env vars.
    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      // TODO: Send feedback notification via Resend API
    }

    console.info('[api/feedback] mock submission logged:', {
      outlet: parsed.data.outlet || 'unspecified',
      rating: parsed.data.rating,
    });

    return NextResponse.json({
      ok: true,
      message: 'Feedback received (mock mode).',
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }
}
