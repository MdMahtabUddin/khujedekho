// app/api/indexnow/route.ts - Instant Search Engine URL Submission (Bing, Yandex, DuckDuckGo, IndexNow)
import { NextResponse } from "next/server";
import sitemap from "@/app/sitemap";

const INDEXNOW_KEY = "khujedekho8f4a2b9c1d7e3f5a";
const HOST = "khujedekho.xyz";

export async function GET() {
  try {
    const entries = sitemap();
    const urlList = entries.map((e) => e.url).slice(0, 500);

    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
      urlList,
    };

    const res = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    return NextResponse.json({
      success: res.ok || res.status === 202,
      status: res.status,
      submittedCount: urlList.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "IndexNow submission failed",
      },
      { status: 500 }
    );
  }
}
