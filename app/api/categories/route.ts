// app/api/categories/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const categories = db.getCategories();
  return NextResponse.json({ categories });
}
