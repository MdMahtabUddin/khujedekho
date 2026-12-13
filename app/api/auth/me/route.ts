// app/api/auth/me/route.ts
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    const headers = { "Cache-Control": "private, no-store, max-age=0" };
    if (!user) {
      return NextResponse.json({ user: null }, { headers });
    }

    const { passwordHash: _, ...safeUser } = user;
    return NextResponse.json({ user: safeUser }, { headers });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
