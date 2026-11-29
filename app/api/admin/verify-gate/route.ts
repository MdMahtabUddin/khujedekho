import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

const GATE_COOKIE_NAME = "kd_admin_gate";
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 5 * 60 * 1000;

const attemptMap = new Map<string, { count: number; lockedUntil: number }>();

function getClientIp(req: Request): string {
  return (
    req.headers.get("cf-connecting-ip")?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export async function GET() {
  const cookieStore = await cookies();
  const gateCookie = cookieStore.get(GATE_COOKIE_NAME)?.value;
  return NextResponse.json({ unlocked: gateCookie === "verified_v1" });
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const now = Date.now();
  const entry = attemptMap.get(ip);

  if (entry && entry.lockedUntil > now) {
    const secs = Math.ceil((entry.lockedUntil - now) / 1000);
    return NextResponse.json(
      { error: `অনেকবার ভুল কোড দেওয়া হয়েছে। অনুগ্রহ করে ${secs} সেকেন্ড পর আবার চেষ্টা করুন।` },
      { status: 429 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const submittedCode = typeof body?.code === "string" ? body.code.trim() : "";
    const expectedCode = process.env.ADMIN_GATE_CODE || "KD@2026#ADMIN";

    if (!submittedCode || submittedCode !== expectedCode) {
      const nextCount = (entry?.count || 0) + 1;
      attemptMap.set(ip, {
        count: nextCount,
        lockedUntil: nextCount >= MAX_ATTEMPTS ? now + LOCKOUT_MS : 0,
      });
      return NextResponse.json(
        { error: "ভুল অ্যাক্সেস কোড। সঠিক কোড দিয়ে আবার চেষ্টা করুন।" },
        { status: 401 }
      );
    }

    attemptMap.delete(ip);
    const res = NextResponse.json({ success: true, unlocked: true });
    res.cookies.set(GATE_COOKIE_NAME, "verified_v1", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 2,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
