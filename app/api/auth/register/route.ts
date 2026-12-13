// app/api/auth/register/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, createToken, AUTH_COOKIE_NAME, AUTH_HINT_COOKIE_NAME } from "@/lib/auth";
import { User } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const { name, email, password, phone, role } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email, and password are required" }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
    }

    const existing = db.getUserByEmail(email);
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 });
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name,
      email,
      passwordHash: hashPassword(password),
      role: role === "OWNER" ? "OWNER" : "USER",
      phone: phone || undefined,
      contributionCount: 0,
      reputationScore: 10,
      isVerified: false,
      createdAt: new Date().toISOString(),
    };

    db.createUser(newUser);

    const token = createToken(newUser);
    const { passwordHash: _, ...safeUser } = newUser;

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
      maxAge: 7 * 24 * 60 * 60,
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
    return NextResponse.json({ error: err.message || "Registration failed" }, { status: 500 });
  }
}
