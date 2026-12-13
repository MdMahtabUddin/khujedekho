// app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { comparePassword, createToken, AUTH_COOKIE_NAME, AUTH_HINT_COOKIE_NAME } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const identifier = (email || "").trim().toLowerCase();
    let user = db.getUserByEmail(identifier);
    if (!user) {
      user = db.getUsers().find(u => 
        (u as any).username?.toLowerCase() === identifier ||
        u.email.toLowerCase() === identifier ||
        ((identifier === "mahtab" || identifier === "admin") && u.role === "ADMIN")
      );
    }
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const isValid = comparePassword(password, user.passwordHash);
    if (!isValid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const token = createToken(user);
    const { passwordHash: _, ...safeUser } = user;

    const response = NextResponse.json({
      success: true,
      user: safeUser,
      token,
    });

    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });
    response.cookies.set({
      name: AUTH_HINT_COOKIE_NAME,
      value: "1",
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Login failed" }, { status: 500 });
  }
}
