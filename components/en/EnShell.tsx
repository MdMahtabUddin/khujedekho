// components/en/EnShell.tsx - Premium standalone English chrome for /en/*
// (Bangla navbar/footer hidden on these routes via ChromeGate).
import React from "react";
import Link from "next/link";
import { EN_PAGES } from "@/lib/enSeo";

export type EnAccent = "amber" | "emerald" | "orange" | "sky" | "violet" | "teal";

const ACCENT: Record<EnAccent, { grad: string; chip: string; text: string; ring: string }> = {
  amber: { grad: "from-amber-500 via-amber-600 to-yellow-700", chip: "bg-amber-400/20 text-amber-100", text: "text-amber-600 dark:text-amber-400", ring: "hover:border-amber-400" },
  emerald: { grad: "from-emerald-600 via-teal-700 to-emerald-900", chip: "bg-emerald-400/20 text-emerald-100", text: "text-emerald-600 dark:text-emerald-400", ring: "hover:border-emerald-400" },
  orange: { grad: "from-orange-500 via-rose-600 to-orange-800", chip: "bg-orange-400/20 text-orange-100", text: "text-orange-600 dark:text-orange-400", ring: "hover:border-orange-400" },
  sky: { grad: "from-sky-600 via-blue-700 to-indigo-900", chip: "bg-sky-400/20 text-sky-100", text: "text-sky-600 dark:text-sky-400", ring: "hover:border-sky-400" },
  violet: { grad: "from-violet-600 via-purple-700 to-indigo-900", chip: "bg-violet-400/20 text-violet-100", text: "text-violet-600 dark:text-violet-400", ring: "hover:border-violet-400" },
  teal: { grad: "from-teal-600 via-emerald-700 to-slate-900", chip: "bg-teal-400/20 text-teal-100", text: "text-teal-600 dark:text-teal-400", ring: "hover:border-teal-400" },
};

export default function EnShell({ active, banglaHref, children }: { active: string; banglaHref: string; children: React.ReactNode }) {
  return (
    <div lang="en" className="min-h-screen bg-[#f6f7f9] text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/85 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/85">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/en" className="flex items-center gap-2.5 font-black tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-sm font-black text-white shadow-lg shadow-emerald-600/25">K</span>
            <span className="leading-tight">
              khuje<span className="text-emerald-600">dekho</span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500">Bangladesh in English</span>
            </span>
          </Link>
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="English pages">
            {EN_PAGES.map((p) => (
              <Link key={p.href} href={p.href} className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition ${active === p.href ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}>{p.label}</Link>
            ))}
          </nav>
          <Link href={banglaHref} hrefLang="bn-BD" className="ml-auto rounded-full border border-zinc-300 px-3.5 py-1.5 text-sm font-bold transition hover:border-emerald-500 hover:text-emerald-700 lg:ml-2 dark:border-zinc-700">বাংলা</Link>
        </div>
        <nav className="flex gap-1.5 overflow-x-auto px-4 pb-3 lg:hidden" aria-label="English pages">
          {EN_PAGES.map((p) => (
            <Link key={p.href} href={p.href} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold ${active === p.href ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"}`}>{p.label}</Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-4 pt-6 sm:px-6 sm:pt-10">{children}</main>

      <EnExplore active={active} />

      <footer className="mt-14 bg-zinc-950 text-zinc-400">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <p className="text-lg font-black text-white">khuje<span className="text-emerald-400">dekho</span></p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed">Bangladesh, explained in English — gold and currency rates, prayer times, travel and visa guidance, from the same verified sources as our Bangla platform.</p>
            </div>
            <nav aria-label="English guides">
              <p className="text-xs font-black uppercase tracking-widest text-zinc-500">English guides</p>
              <ul className="mt-3 space-y-2 text-sm font-semibold">
                {EN_PAGES.map((p) => (<li key={p.href}><Link href={p.href} className="hover:text-white">{p.label}</Link></li>))}
              </ul>
            </nav>
            <nav aria-label="Bangla platform">
              <p className="text-xs font-black uppercase tracking-widest text-zinc-500">Full platform (বাংলা)</p>
              <ul className="mt-3 space-y-2 text-sm font-semibold">
                <li><Link href="/" hrefLang="bn-BD" className="hover:text-white">KhujeDekho home</Link></li>
                <li><Link href="/transit" hrefLang="bn-BD" className="hover:text-white">Transit — metro, bus, train, flights</Link></li>
                <li><Link href="/gov_services" hrefLang="bn-BD" className="hover:text-white">Government services</Link></li>
                <li><Link href="/emergency-helpline" hrefLang="bn-BD" className="hover:text-white">Emergency helplines</Link></li>
              </ul>
            </nav>
          </div>
          <p className="mt-10 border-t border-zinc-800 pt-5 text-xs leading-relaxed text-zinc-500">
            Rates and times are labelled with their freshness and source. Always verify before a purchase, exchange, journey or visa application. © KhujeDekho · khujedekho.xyz
          </p>
        </div>
      </footer>
    </div>
  );
}

export function EnHero({ accent, eyebrow, title, intro, chips }: { accent: EnAccent; eyebrow: string; title: string; intro: React.ReactNode; chips?: string[] }) {
  const a = ACCENT[accent];
  return (
    <section className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${a.grad} px-6 py-10 text-white shadow-2xl sm:px-10 sm:py-14`}>
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-black/20 blur-3xl" />
      <div className="relative max-w-3xl">
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/80">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">{title}</h1>
        <div className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg [&_a]:font-bold [&_a]:text-white [&_a]:underline [&_a]:decoration-white/50 [&_a]:underline-offset-4">{intro}</div>
        {chips && chips.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {chips.map((c) => (<li key={c} className={`rounded-full px-3 py-1.5 text-xs font-bold backdrop-blur ${a.chip}`}>{c}</li>))}
          </ul>
        )}
      </div>
    </section>
  );
}

function EnExplore({ active }: { active: string }) {
  const others = EN_PAGES.filter((p) => p.href !== active);
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-label="More English guides">
      <h2 className="mt-14 text-2xl font-black tracking-tight sm:text-3xl">Explore Bangladesh in English</h2>
      <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">Everything an international visitor, expatriate or curious reader needs — updated from the same sources as our Bangla platform.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((p) => (
          <Link key={p.href} href={p.href} className={`group rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900 ${ACCENT[p.accent].ring}`}>
            <p className={`text-[11px] font-black uppercase tracking-[0.18em] ${ACCENT[p.accent].text}`}>{p.eyebrow}</p>
            <p className="mt-2 text-xl font-black tracking-tight">{p.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{p.blurb}</p>
            <p className={`mt-4 text-sm font-black ${ACCENT[p.accent].text}`}>Open guide →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function EnFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Frequently asked questions</h2>
      <div className="mt-5 space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-[1.5rem] border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <summary className="cursor-pointer list-none font-bold marker:hidden">{f.q}<span className="float-right text-zinc-400 transition group-open:rotate-45">+</span></summary>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
