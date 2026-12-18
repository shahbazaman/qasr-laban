import { NextResponse } from 'next/server';
import { franchiseSchema } from '@/lib/validation';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = franchiseSchema.safeParse(body);

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!errors[key]) errors[key] = issue.message;
      }
      return NextResponse.json(
        { ok: false, message: 'Please correct the highlighted fields.', errors },
        { status: 400 }
      );
    }

    const referenceId = `LH-${Date.now().toString(36).toUpperCase()}`;

    // Safe serverless stub — wire real email/CRM integrations behind env vars.
    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      // TODO: Send email notification using Resend REST API with RESEND_API_KEY
    }
    if (process.env.CRM_WEBHOOK_URL) {
      // TODO: Forward validated payload to CRM webhook
    }
    if (process.env.GOOGLE_SHEETS_WEBHOOK_URL) {
      // TODO: Append validated payload to Google Sheets Apps Script endpoint
    }

    console.info('[api/franchise] mock submission logged:', {
      referenceId,
      city: parsed.data.preferredCity,
      state: parsed.data.preferredState,
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      message: 'Franchise enquiry received (mock mode).',
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }
}
