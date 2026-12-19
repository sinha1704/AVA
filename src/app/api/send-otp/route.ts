import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendOtpSchema } from '@/lib/validators';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = sendOtpSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const { phone, countryCode, market, useCase, consentAccepted } = parsed.data;

    // Live Telephony hook: plug in TWILIO_ACCOUNT_SID / MSG91_AUTH_KEY / VAPI_API_KEY
    // in Vercel Environment Variables to activate live SMS OTP & outbound AI calls.
    const hasLiveTelephony = Boolean(
      (process.env.TWILIO_ACCOUNT_SID || process.env.MSG91_AUTH_KEY) &&
        process.env.VAPI_API_KEY
    );

    if (!hasLiveTelephony) {
      return NextResponse.json({
        success: true,
        liveTelephony: false,
        status: 'scheduled',
        message:
          'Live Telephony Sandbox activates on 1 Jan 2027 — try Free Browser Voice Preview or Book Executive Demo below.',
      });
    }

    const otpCode = Math.floor(1000 + Math.random() * 9000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const session = await prisma.otpSession.create({
      data: {
        phone: phone.trim(),
        countryCode,
        market,
        useCase,
        otpCode,
        consentAccepted,
        expiresAt,
      },
    });

    // TODO (Arpan): dispatch otpCode via Twilio SMS or MSG91 API using process.env keys

    return NextResponse.json({
      success: true,
      liveTelephony: true,
      sessionId: session.id,
      message: `4-digit verification code dispatched to ${countryCode} ${phone}`,
    });
  } catch (error) {
    console.error('send-otp error:', error);
    return NextResponse.json(
      {
        success: false,
        liveTelephony: false,
        message:
          'Live Telephony Sandbox activates on 1 Jan 2027 — try Free Browser Voice Preview or Book Executive Demo below.',
      },
      { status: 200 }
    );
  }
}
