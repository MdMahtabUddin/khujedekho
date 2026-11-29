"use client";

import React, { useState, useEffect } from "react";
import {
  Cloud,
  Server,
  ArrowLeftRight,
  Activity,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Copy,
  Check,
  Clock,
  ShieldCheck,
  Save,
} from "lucide-react";
import { SectionSettings } from "@/lib/sectionSettingsTypes";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

interface CloudFailoverControlProps {
  localSettings: SectionSettings;
  telemetry: any;
  onSaveCloudSettings: (patch: Partial<SectionSettings>) => Promise<void>;
  saving: boolean;
}

const NGINX_FAILOVER_CONFIG = `upstream khujedekho_origins {
    # Primary Server (e.g. Vercel / Main Origin)
    server khujedekho.vercel.app:443 max_fails=2 fail_timeout=10s;

    # Secondary / Failover Server (Auto-activates when Primary is down)
    server khujedekho-backup.pages.dev:443 backup;
}

server {
    listen 80;
    listen 443 ssl http2;
    server_name khujedekho.xyz www.khujedekho.xyz;

    location / {
        proxy_pass https://khujedekho_origins;
        proxy_ssl_server_name on;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # Auto-switch to Secondary on error, timeout, or 502/503/504
        proxy_next_upstream error timeout invalid_header http_500 http_502 http_503 http_504;
        proxy_connect_timeout 4s;
        proxy_read_timeout 15s;
    }
}`;

export default function CloudFailoverControl({
  localSettings,
  telemetry,
  onSaveCloudSettings,
  saving,
}: CloudFailoverControlProps) {
  const [primaryProvider, setPrimaryProvider] = useState<"vercel" | "cloudflare" | "nginx">(
    localSettings.cloudPrimaryProvider || "vercel"
  );
  const [secondaryProvider, setSecondaryProvider] = useState<"cloudflare" | "vercel" | "nginx">(
    localSettings.cloudSecondaryProvider || "cloudflare"
  );
  const [primaryUrl, setPrimaryUrl] = useState(localSettings.cloudPrimaryUrl || "https://khujedekho.xyz");
  const [secondaryUrl, setSecondaryUrl] = useState(
    localSettings.cloudSecondaryUrl || "https://khujedekho.vercel.app"
  );
  const [autoFailover, setAutoFailover] = useState(localSettings.cloudAutoFailover ?? true);
  const [trafficSplit, setTrafficSplit] = useState(localSettings.cloudTrafficSplitPercent ?? 100);
  const [failoverActive, setFailoverActive] = useState(localSettings.cloudFailoverActive ?? false);

  const [probing, setProbing] = useState(false);
  const [probeResult, setProbeResult] = useState<any>(null);
  const [copiedNginx, setCopiedNginx] = useState(false);

  useEffect(() => {
    setPrimaryProvider(localSettings.cloudPrimaryProvider || "vercel");
    setSecondaryProvider(localSettings.cloudSecondaryProvider || "cloudflare");
    setPrimaryUrl(localSettings.cloudPrimaryUrl || "https://khujedekho.xyz");
    setSecondaryUrl(localSettings.cloudSecondaryUrl || "https://khujedekho.vercel.app");
    setAutoFailover(localSettings.cloudAutoFailover ?? true);
    setTrafficSplit(localSettings.cloudTrafficSplitPercent ?? 100);
    setFailoverActive(localSettings.cloudFailoverActive ?? false);
  }, [localSettings]);

  const handleSwapProviders = () => {
    const prevPrimary = primaryProvider;
    const prevPrimaryUrl = primaryUrl;
    setPrimaryProvider(secondaryProvider);
    setSecondaryProvider(prevPrimary);
    setPrimaryUrl(secondaryUrl);
    setSecondaryUrl(prevPrimaryUrl);
  };

  const handleSave = async () => {
    await onSaveCloudSettings({
      cloudPrimaryProvider: primaryProvider,
      cloudSecondaryProvider: secondaryProvider,
      cloudPrimaryUrl: primaryUrl.trim() || "https://khujedekho.xyz",
      cloudSecondaryUrl: secondaryUrl.trim() || "https://khujedekho.vercel.app",
      cloudAutoFailover: autoFailover,
      cloudTrafficSplitPercent: trafficSplit,
      cloudFailoverActive: failoverActive,
    });
  };

  const handleRunHealthProbe = async () => {
    setProbing(true);
    try {
      const res = await fetch("/api/cron/health-failover", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setProbeResult(data);
        if (typeof data.failoverActive === "boolean") {
          setFailoverActive(data.failoverActive);
        }
      }
    } catch {
      // ignore
    } finally {
      setProbing(false);
    }
  };

  const handleCopyNginx = () => {
    navigator.clipboard.writeText(NGINX_FAILOVER_CONFIG);
    setCopiedNginx(true);
    setTimeout(() => setCopiedNginx(false), 2000);
  };

  const dailyTraffic: Array<{ dateKey?: string; dateBn?: string; unique?: number; hits?: number }> =
    telemetry?.visitorAnalytics?.dailyTraffic || [];
  const maxHits = Math.max(1, ...dailyTraffic.map((d) => d.hits || 0));

  const providerLabel = (p: string) =>
    p === "vercel" ? "Vercel Edge" : p === "cloudflare" ? "Cloudflare" : "Nginx VPS";

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Cloud className="h-5 w-5 text-sky-500" />
            ক্লাউড রাউটিং, ফেইলওভার ও ট্রাফিক মনিটর (Vercel / Cloudflare / Nginx)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Primary ও Secondary প্রোভাইডার নির্ধারণ, অটো-ফেইলওভার ক্রন জব এবং দৈনিক ট্রাফিক বিশ্লেষণ করুন।
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-black flex items-center gap-1.5 ${
              failoverActive
                ? "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                : "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${failoverActive ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`}
            />
            {failoverActive ? "SECONDARY FAILOVER ACTIVE" : "PRIMARY ACTIVE"}
          </span>
        </div>
      </div>

      {/* Primary & Secondary Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
        {/* Primary Card */}
        <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border-2 border-emerald-500/40 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Server className="h-4 w-4" />
              Primary Origin (মূল সার্ভার)
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              {toBnDigit(trafficSplit)}% ট্রাফিক
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["vercel", "cloudflare", "nginx"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPrimaryProvider(p)}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  primaryProvider === p
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                    : "bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50"
                }`}
              >
                {providerLabel(p)}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-[11px] font-bold text-zinc-500 mb-1">Primary Origin URL</label>
            <input
              type="url"
              value={primaryUrl}
              onChange={(e) => setPrimaryUrl(e.target.value)}
              placeholder="https://khujedekho.xyz"
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-mono text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Swap Button */}
        <div className="lg:col-span-1 flex items-center justify-center">
          <button
            type="button"
            onClick={handleSwapProviders}
            title="Primary এবং Secondary অদলবদল করুন"
            className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-600 hover:text-white text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>
        </div>

        {/* Secondary Card */}
        <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              Secondary Origin (ব্যাকআপ / ফেইলওভার)
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400">
              {toBnDigit(100 - trafficSplit)}% / Standby
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["cloudflare", "vercel", "nginx"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setSecondaryProvider(p)}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  secondaryProvider === p
                    ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                    : "bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-sky-500/50"
                }`}
              >
                {providerLabel(p)}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-[11px] font-bold text-zinc-500 mb-1">Secondary Origin URL</label>
            <input
              type="url"
              value={secondaryUrl}
              onChange={(e) => setSecondaryUrl(e.target.value)}
              placeholder="https://khujedekho.vercel.app"
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-mono text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>
      </div>

      {/* Failover Controls & Live Health Probe */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Controls */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 space-y-4">
          <h3 className="text-sm font-black text-zinc-900 dark:text-white">ফেইলওভার ও ট্রাফিক কন্ট্রোল</h3>

          <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
            <div>
              <p className="text-xs font-bold text-zinc-900 dark:text-white">অটো-ফেইলওভার (Auto Failover)</p>
              <p className="text-[11px] text-zinc-500">Primary ডাউন হলে ক্রন জব স্বয়ংক্রিয়ভাবে Secondary চালু করবে</p>
            </div>
            <button
              type="button"
              onClick={() => setAutoFailover(!autoFailover)}
              className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer transition-colors ${
                autoFailover ? "bg-emerald-600 text-white" : "bg-zinc-300 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200"
              }`}
            >
              {autoFailover ? "চালু (ON)" : "বন্ধ (OFF)"}
            </button>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
            <div>
              <p className="text-xs font-bold text-zinc-900 dark:text-white">ম্যানুয়াল Secondary মোড</p>
              <p className="text-[11px] text-zinc-500">চাইলে ম্যানুয়ালি Secondary Origin-এ সুইচ করে রাখতে পারেন</p>
            </div>
            <button
              type="button"
              onClick={() => setFailoverActive(!failoverActive)}
              className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer transition-colors ${
                failoverActive ? "bg-amber-600 text-white" : "bg-zinc-300 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200"
              }`}
            >
              {failoverActive ? "Secondary চলছে" : "Primary চলছে"}
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <span className="text-zinc-700 dark:text-zinc-300">Primary vs Secondary ট্রাফিক স্প্লিট</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {toBnDigit(trafficSplit)}% / {toBnDigit(100 - trafficSplit)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={10}
              value={trafficSplit}
              onChange={(e) => setTrafficSplit(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all cursor-pointer disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "সংরক্ষণ হচ্ছে..." : "ক্লাউড রাউটিং সেটিংস সেভ করুন"}
          </button>
        </div>

        {/* Live Health & Cron Probe */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-500" />
              লাইভ হেলথ ও ক্রন জব মনিটর
            </h3>
            <button
              type="button"
              onClick={handleRunHealthProbe}
              disabled={probing}
              className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${probing ? "animate-spin" : ""}`} />
              {probing ? "চেক হচ্ছে..." : "এখনই চেক করুন"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold text-zinc-500">Primary ({providerLabel(primaryProvider)})</span>
                {probeResult?.primary ? (
                  probeResult.primary.ok ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-rose-500" />
                  )
                ) : null}
              </div>
              <p className="text-xs font-mono font-bold text-zinc-900 dark:text-white truncate">{primaryUrl}</p>
              <p className="text-[11px] text-zinc-500 mt-1 font-mono">
                {probeResult?.primary
                  ? `HTTP ${probeResult.primary.status} • ${probeResult.primary.latencyMs}ms`
                  : localSettings.cloudLastHealthStatus || "Ready"}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold text-zinc-500">Secondary ({providerLabel(secondaryProvider)})</span>
                {probeResult?.secondary ? (
                  probeResult.secondary.ok ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-rose-500" />
                  )
                ) : null}
              </div>
              <p className="text-xs font-mono font-bold text-zinc-900 dark:text-white truncate">{secondaryUrl}</p>
              <p className="text-[11px] text-zinc-500 mt-1 font-mono">
                {probeResult?.secondary
                  ? `HTTP ${probeResult.secondary.status} • ${probeResult.secondary.latencyMs}ms`
                  : "Standby"}
              </p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900/50 text-xs space-y-1">
            <p className="font-bold text-sky-900 dark:text-sky-200 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              ক্রন জব এন্ডপয়েন্ট (Vercel Cron + ফ্রি cron-job.org):
            </p>
            <code className="block font-mono text-[11px] text-sky-700 dark:text-sky-300 break-all">
              GET https://khujedekho.xyz/api/cron/health-failover
            </code>
            <p className="text-[11px] text-sky-700/80 dark:text-sky-300/80">
              Vercel Free প্ল্যানে প্রতিদিন ১ বার (vercel.json) এবং ফ্রি cron-job.org দিয়ে প্রতি ১–৫ মিনিটে অটো-ফেইলওভার চালানো যায়।
            </p>
          </div>
        </div>
      </div>

      {/* Daily Traffic Monitoring */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              কবে কেমন ট্রাফিক যাচ্ছে (দৈনিক ভিজিটর ও হিট মনিটরিং)
            </h3>
            <p className="text-[11px] text-zinc-500">
              সর্বশেষ ৭ দিনের ইউনিক ডিভাইস ও মোট পেজ-ভিউ রেকর্ড
            </p>
          </div>
          {(telemetry?.visitorAnalytics?.peakVisitorDay || telemetry?.visitorAnalytics?.highestVisitorDay) && (
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
              সর্বোচ্চ:{" "}
              {(telemetry.visitorAnalytics.peakVisitorDay || telemetry.visitorAnalytics.highestVisitorDay).dateBn} (
              {toBnDigit(
                (telemetry.visitorAnalytics.peakVisitorDay || telemetry.visitorAnalytics.highestVisitorDay).uniqueCount ??
                  (telemetry.visitorAnalytics.peakVisitorDay || telemetry.visitorAnalytics.highestVisitorDay).unique ??
                  0
              )}{" "}
              জন)
            </span>
          )}
        </div>

        {dailyTraffic.length === 0 ? (
          <p className="text-xs text-zinc-500 py-6 text-center">
            এখনও দৈনিক ট্রাফিক ডেটা জমা হয়নি। সাইটে ভিজিটর এলে এখানে প্রতিদিনের গ্রাফ ও তালিকা দেখাবে।
          </p>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
              {dailyTraffic.slice(-7).map((day, idx) => {
                const hits = day.hits || 0;
                const pct = Math.max(10, Math.round((hits / maxHits) * 100));
                return (
                  <div
                    key={day.dateKey || idx}
                    className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between gap-2"
                  >
                    <div className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300 truncate">
                      {day.dateBn || day.dateKey}
                    </div>
                    <div className="h-16 flex items-end">
                      <div
                        className="w-full rounded-t-lg bg-emerald-500/80 transition-all"
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                    <div className="text-[11px] font-mono">
                      <div className="font-black text-zinc-900 dark:text-white">
                        {toBnDigit(day.unique || 0)} ভিজিটর
                      </div>
                      <div className="text-zinc-500">{toBnDigit(hits)} হিট</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Nginx Failover Config */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-black text-zinc-900 dark:text-white">
              Nginx Upstream Failover কনফিগারেশন (Primary ডাউন হলে অটো Secondary চালু)
            </h3>
            <p className="text-[11px] text-zinc-500">
              নিজস্ব Linux VPS-এ Nginx চালালে নিচের কনফিগ `/etc/nginx/sites-available/khujedekho.conf`-এ ব্যবহার করুন
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyNginx}
            className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            {copiedNginx ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedNginx ? "কপি হয়েছে" : "কপি করুন"}
          </button>
        </div>
        <pre className="p-3.5 rounded-xl bg-zinc-950 text-emerald-300 text-[11px] font-mono overflow-x-auto leading-relaxed border border-zinc-800">
          {NGINX_FAILOVER_CONFIG}
        </pre>
      </div>
    </div>
  );
}
