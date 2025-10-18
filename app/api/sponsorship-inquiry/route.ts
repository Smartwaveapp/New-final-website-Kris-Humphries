import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

type InquiryPayload = {
  companyName?: string;
  contactName?: string;
  email?: string;
  website?: string;
  tierInterest?: string;
  message?: string;
};

const TIER_VALUES = new Set(['Platinum', 'Gold', 'Silver', 'Community', 'Custom']);

const getResendClient = () => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return null;
  }

  return new Resend(apiKey);
};

export async function POST(request: NextRequest) {
  let payload: InquiryPayload;

  try {
    payload = (await request.json()) as InquiryPayload;
  } catch (error) {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const companyName = payload.companyName?.trim() ?? '';
  const contactName = payload.contactName?.trim() ?? '';
  const email = payload.email?.trim() ?? '';
  const website = payload.website?.trim() ?? '';
  const tierInterest = payload.tierInterest?.trim() ?? '';
  const message = payload.message?.trim() ?? '';

  if (!companyName || !contactName || !email || !tierInterest || !message) {
    return NextResponse.json({ error: 'Please provide all required fields.' }, { status: 400 });
  }

  if (!TIER_VALUES.has(tierInterest)) {
    return NextResponse.json({ error: 'Invalid sponsorship tier selection.' }, { status: 400 });
  }

  const resend = getResendClient();
  const toAddress = process.env.SPONSORSHIP_INQUIRY_TO;

  if (!resend || !toAddress) {
    console.warn('Sponsorship inquiry email service is not fully configured.');
    return NextResponse.json({ error: 'Email service is not configured.' }, { status: 500 });
  }

  const recipients = toAddress
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean);

  if (recipients.length === 0) {
    return NextResponse.json({ error: 'Email service is not configured.' }, { status: 500 });
  }

  const fromAddress = process.env.SPONSORSHIP_INQUIRY_FROM ?? 'partnerships@forwardfuture.org';

  try {
    await resend.emails.send({
      from: `Forward Future Partnerships <${fromAddress}>`,
      to: recipients,
      replyTo: email,
      subject: `[Sponsorship Inquiry] ${companyName} – ${tierInterest} tier`,
      text: [
        `Company: ${companyName}`,
        `Primary contact: ${contactName}`,
        `Email: ${email}`,
        website ? `Website: ${website}` : null,
        `Tier interest: ${tierInterest}`,
        '',
        'Message:',
        message
      ]
        .filter(Boolean)
        .join('\n')
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to send sponsorship inquiry email', error);
    return NextResponse.json({ error: 'Unable to send email at this time.' }, { status: 502 });
  }
}
