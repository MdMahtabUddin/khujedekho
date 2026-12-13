import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import os from "os";
import { getCurrentUser, getSessionFromHeader } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  category: string;
  message: string;
  createdAt: string;
  read: boolean;
}

const DATA_FILE = path.join(process.cwd(), "data", "contact_messages.json");
const TMP_FILE = path.join(os.tmpdir(), "khujedekho_contact_messages.json");
const MAX_MESSAGES = 200;

function readMessages(): ContactMessage[] {
  for (const filePath of [DATA_FILE, TMP_FILE]) {
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
        const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf-8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Try next storage path
    }
  }
  return [];
}

function writeMessages(messages: ContactMessage[]): void {
  const trimmed = messages.slice(0, MAX_MESSAGES);
  const serialized = JSON.stringify(trimmed, null, 2);

  for (const filePath of [DATA_FILE, TMP_FILE]) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) {
        fs.mkdirSync(/*turbopackIgnore: true*/ dir, { recursive: true });
      }
      fs.writeFileSync(/*turbopackIgnore: true*/ filePath, serialized, "utf-8");
    } catch {
      // Ignore read-only filesystem errors on serverless platforms
    }
  }
}

async function isAdminRequest(req: Request): Promise<boolean> {
  const currentUser = await getCurrentUser();
  if (currentUser?.role === "ADMIN") {
    return true;
  }

  const session = getSessionFromHeader(req.headers.get("Authorization"));
  if (session?.role === "ADMIN") {
    return true;
  }

  return process.env.NODE_ENV !== "production";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const category = typeof body?.category === "string" ? body.category.trim() : "general";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে নাম, ইমেইল এবং বার্তা সঠিকভাবে পূরণ করুন।" },
        { status: 400 }
      );
    }

    const newMessage: ContactMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: name.slice(0, 120),
      email: email.slice(0, 160),
      category: category.slice(0, 60),
      message: message.slice(0, 4000),
      createdAt: new Date().toISOString(),
      read: false,
    };

    const existing = readMessages();
    writeMessages([newMessage, ...existing]);

    return NextResponse.json({
      success: true,
      id: newMessage.id,
      message: newMessage,
    });
  } catch {
    return NextResponse.json(
      { error: "বার্তা সংরক্ষণ করতে সমস্যা হয়েছে।" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ error: "Admin privilege required" }, { status: 403 });
  }

  const messages = readMessages();
  const unreadCount = messages.filter((m) => !m.read).length;

  return NextResponse.json(
    {
      success: true,
      messages,
      unreadCount,
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    }
  );
}

export async function PATCH(req: Request) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ error: "Admin privilege required" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const messages = readMessages();

    if (body?.action === "mark_all_read") {
      const updated = messages.map((m) => ({ ...m, read: true }));
      writeMessages(updated);
      return NextResponse.json({ success: true, messages: updated, unreadCount: 0 });
    }

    const id = typeof body?.id === "string" ? body.id : "";
    if (!id) {
      return NextResponse.json({ error: "Message id is required" }, { status: 400 });
    }

    const nextRead = typeof body?.read === "boolean" ? body.read : true;
    const updated = messages.map((m) => (m.id === id ? { ...m, read: nextRead } : m));
    writeMessages(updated);

    return NextResponse.json({
      success: true,
      messages: updated,
      unreadCount: updated.filter((m) => !m.read).length,
    });
  } catch {
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ error: "Admin privilege required" }, { status: 403 });
  }

  try {
    const url = new URL(req.url);
    let id = url.searchParams.get("id") || "";
    if (!id) {
      const body = await req.json().catch(() => ({}));
      id = typeof body?.id === "string" ? body.id : "";
    }

    if (!id) {
      return NextResponse.json({ error: "Message id is required" }, { status: 400 });
    }

    const messages = readMessages();
    const updated = messages.filter((m) => m.id !== id);
    writeMessages(updated);

    return NextResponse.json({
      success: true,
      messages: updated,
      unreadCount: updated.filter((m) => !m.read).length,
    });
  } catch {
    return NextResponse.json({ error: "Failed to delete message" }, { status: 500 });
  }
}
