import { NextResponse } from "next/server";
import { getSectionSettingsAsync, updateSectionSettingsAsync } from "@/lib/sectionSettings";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface ProbeResult {
  url: string;
  ok: boolean;
  status: number;
  latencyMs: number;
  error?: string;
}

async function probeOrigin(baseUrl: string): Promise<ProbeResult> {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const target = `${cleanBase}/robots.txt`;
  const start = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);

  try {
    const res = await fetch(target, {
      method: "GET",
      cache: "no-store",
      signal: controller.signal,
    });
    return {
      url: cleanBase,
      ok: res.ok,
      status: res.status,
      latencyMs: Date.now() - start,
    };
  } catch (err) {
    return {
      url: cleanBase,
      ok: false,
      status: 0,
      latencyMs: Date.now() - start,
      error: err instanceof Error ? err.message : "Timeout or unreachable",
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(req: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers.get("authorization");
  if (cronSecret && authHeader && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const settings = await getSectionSettingsAsync();
  const primaryUrl = settings.cloudPrimaryUrl || "https://khujedekho.xyz";
  const secondaryUrl = settings.cloudSecondaryUrl || "https://khujedekho.vercel.app";

  const [primary, secondary] = await Promise.all([
    probeOrigin(primaryUrl),
    probeOrigin(secondaryUrl),
  ]);

  let nextFailoverActive = settings.cloudFailoverActive || false;
  let nextStatus = "HEALTHY";

  if (!primary.ok && secondary.ok) {
    nextStatus = settings.cloudAutoFailover ? "FAILOVER_TO_SECONDARY" : "PRIMARY_DOWN";
    if (settings.cloudAutoFailover) {
      nextFailoverActive = true;
    }
  } else if (!primary.ok && !secondary.ok) {
    nextStatus = "BOTH_UNREACHABLE";
  } else if (primary.ok) {
    nextStatus = "HEALTHY";
    if (settings.cloudAutoFailover) {
      nextFailoverActive = false;
    }
  }

  const checkedAt = new Date().toISOString();
  await updateSectionSettingsAsync({
    cloudFailoverActive: nextFailoverActive,
    cloudLastHealthStatus: nextStatus,
    cloudLastCheckedAt: checkedAt,
  });

  return NextResponse.json({
    success: true,
    checkedAt,
    status: nextStatus,
    failoverActive: nextFailoverActive,
    primaryProvider: settings.cloudPrimaryProvider,
    secondaryProvider: settings.cloudSecondaryProvider,
    primary,
    secondary,
  });
}
