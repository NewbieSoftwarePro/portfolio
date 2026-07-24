import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { verifyRecaptcha } from "@/lib/recaptcha";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  recaptchaToken: z.string().min(1),
});

const MAX_ATTEMPTS = 5;
const BLOCK_DURATION_MS = 15 * 60 * 1000; // 15 minutes

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const { email, password, recaptchaToken } = parsed.data;
  const ip = getClientIp(request);

  // 1. Check if this IP is currently blocked
  const existingAttempt = await prisma.loginAttempt.findUnique({
    where: { ipAddress: ip },
  });

  if (
    existingAttempt?.blockedUntil &&
    existingAttempt.blockedUntil > new Date()
  ) {
    const minutesLeft = Math.ceil(
      (existingAttempt.blockedUntil.getTime() - Date.now()) / 60000
    );
    return NextResponse.json(
      {
        error: `Too many login attempts. Please try again in ${minutesLeft} minute${
          minutesLeft === 1 ? "" : "s"
        }.`,
      },
      { status: 429 }
    );
  }

  // 2. Verify reCAPTCHA before touching credentials at all
  const isHuman = await verifyRecaptcha(recaptchaToken);
  if (!isHuman) {
    return NextResponse.json(
      { error: "Security check failed. Please refresh and try again." },
      { status: 400 }
    );
  }

  // 3. Attempt the actual sign-in
  const supabase = await createClient();
  const { error: authError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (authError) {
    // Record the failed attempt, incrementing or starting fresh for this IP
    const attempts = (existingAttempt?.attempts ?? 0) + 1;
    const shouldBlock = attempts >= MAX_ATTEMPTS;

    await prisma.loginAttempt.upsert({
      where: { ipAddress: ip },
      create: {
        ipAddress: ip,
        attempts,
        blockedUntil: shouldBlock
          ? new Date(Date.now() + BLOCK_DURATION_MS)
          : null,
      },
      update: {
        attempts,
        lastAttemptAt: new Date(),
        blockedUntil: shouldBlock
          ? new Date(Date.now() + BLOCK_DURATION_MS)
          : null,
      },
    });

    // Generic message — never reveal whether the email or password was wrong
    return NextResponse.json(
      { error: "Invalid email or password. Please try again." },
      { status: 401 }
    );
  }

  // 4. Success — reset this IP's attempt count
  if (existingAttempt) {
    await prisma.loginAttempt.update({
      where: { ipAddress: ip },
      data: { attempts: 0, blockedUntil: null },
    });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}