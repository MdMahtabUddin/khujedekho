// lib/auth.ts - JWT & Cookie Authentication for KholaAche
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { User, Role } from "./types";
import { db } from "./db";

const JWT_SECRET = process.env.JWT_SECRET || "kholaache-super-secret-jwt-key-dhaka-2026";
export const AUTH_COOKIE_NAME = "kholaache_token";
// Non-sensitive presence hint only (never a credential): lets the client
// skip /api/auth/me entirely for anonymous visitors.
export const AUTH_HINT_COOKIE_NAME = "kd_auth_hint";

export interface SessionPayload {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export function createToken(user: User): string {
  const payload: SessionPayload = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): SessionPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as SessionPayload;
  } catch {
    return null;
  }
}

export function hashPassword(plain: string): string {
  return bcrypt.hashSync(plain, 10);
}

export function comparePassword(plain: string, hash: string): boolean {
  return bcrypt.compareSync(plain, hash);
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    if (!token) return null;

    const payload = verifyToken(token);
    if (!payload?.id) return null;

    const user = db.getUserById(payload.id);
    return user || null;
  } catch {
    return null;
  }
}

export function getSessionFromHeader(authHeader?: string | null): SessionPayload | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  const token = authHeader.split(" ")[1];
  return verifyToken(token);
}
