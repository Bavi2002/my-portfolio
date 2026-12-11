"use client";

import { useEffect, useState } from "react";

export interface ProductAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface SaaSProduct {
  id: string;
  num: string;
  name: string;
  tagline: string;
  tag: string;
  category: string;
  statusBadge: string;
  simpleDescription: string;
  whatItDoes: string;
  keyBenefit: string;
  stack: string[];
  actions: ProductAction[];
  theme: "light" | "dark";
}

const saasProducts: SaaSProduct[] = [
  {
    id: "autouml",
    num: "01",
    name: "AutoUML",
    tagline: "AI UML & Cloud Architecture Diagram Generator",
    tag: "SaaS Platform",
    category: "AI Architecture",
    statusBadge: "Live SaaS",
    simpleDescription:
      "Describe a system in plain English or upload an SRS (PDF/DOCX) to generate Class, ER, Cloud Architecture, Sequence, Use Case, and Activity diagrams in ~2 seconds via DeepSeek-R1 with Gemini & Groq failover.",
    whatItDoes:
      "Imports PlantUML, saves portable .autouml files, auto-generates getters/setters, and exports Vector SVG, SQL DDL, PNG & PDF.",
    keyBenefit:
      "Replaces hours of manual diagramming with instant AI modeling, SQL schema export, and BYOK or Pro access.",
    stack: ["Next.js", "TypeScript", "DeepSeek-R1", "Gemini / Groq", "SVG & SQL DDL"],
    actions: [
      { label: "Open AutoUML App", href: "https://app.autouml.com/", variant: "primary" },
      { label: "Product Site", href: "https://www.autouml.com/", variant: "secondary" },
    ],
    theme: "light",
  },
  {
    id: "baglo",
    num: "02",
    name: "Baglo",
    tagline: "Zero-Commission Storefront & Ops SaaS for Social Sellers",
    tag: "SaaS Platform",
    category: "Social Commerce",
    statusBadge: "Live in Production",
    simpleDescription:
      "Turns Instagram, Facebook Marketplace, WhatsApp, and TikTok DMs into a clean /@brand storefront with bank-slip duplicate detection, Payment Links, COD, 24h stock holds, and courier tools.",
    whatItDoes:
      "Powers no-signup 30s buyer checkouts, area/worldwide shipping tables, Buyer CRM, 4×6 packing slips, and net profit tracking.",
    keyBenefit:
      "0% sales commission while eliminating manual DM order chaos, double-sold inventory, and slip verification errors.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    actions: [
      { label: "Open Live Platform", href: "https://baglo-five.vercel.app/", variant: "primary" },
      { label: "Interactive Demo", href: "https://baglo-five.vercel.app/demo", variant: "secondary" },
    ],
    theme: "dark",
  },
  {
    id: "tablesos",
    num: "03",
    name: "TableSOS",
    tagline: "Online QR Ordering & Modern Restaurant POS System",
    tag: "SaaS Platform",
    category: "Hospitality & POS",
    statusBadge: "Live · tablesos.com",
    simpleDescription:
      "A modern restaurant commerce platform combining instant table-side QR menu ordering with a unified cloud POS system for real-time kitchen, table, and billing operations.",
    whatItDoes:
      "Lets diners scan table QR codes to order immediately while staff manage live kitchen tickets, POS billing, and table workflows.",
    keyBenefit:
      "Speeds up table turnover, cuts order mistakes, and replaces legacy POS setups with one streamlined workflow.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Cloud POS"],
    actions: [
      { label: "Open TableSOS", href: "https://tablesos.com", variant: "primary" },
    ],
    theme: "light",
  },
  {
    id: "contextbridge",
    num: "04",
    name: "ContextBridge",
    tagline: "Cross-Model AI Context Handoff Extension & Workspace",
    tag: "Chrome Extension",
    category: "MV3 + Web App",
    statusBadge: "Live Extension + App",
    simpleDescription:
      "Move live engineering threads between ChatGPT, Claude, Gemini, and Grok without losing user constraints, accepted architecture decisions, latest code, or uploaded file checklists.",
    whatItDoes:
      "Captures live DOM threads, separates settled rules from rejected paths (~85% smaller prompts), tracks files, and auto-pastes in one click.",
    keyBenefit:
      "Compresses 42k-token sessions into ~7.8k high-signal handoffs with zero training on user transcripts.",
    stack: ["TypeScript", "Chrome MV3", "Next.js", "DOM Extraction", "PostgreSQL"],
    actions: [
      { label: "Open Workspace", href: "https://context-bridge-blue.vercel.app/", variant: "primary" },
      { label: "Download extension", href: "https://chromewebstore.google.com/detail/eommepjlmfikcglmimhbllkohlhphndj?utm_source=item-share-cb", variant: "secondary" },
    ],
    theme: "dark",
  },
  {
    id: "viyasa",
    num: "05",
    name: "Viyasa",
    tagline: "Strictly Offline On-Device AI Writing Assistant",
    tag: "Android App",
    category: "On-Device AI",
    statusBadge: "APK Release Live",
    simpleDescription:
      "Powered by Google LiteRT-LM (Gemma 3 270M-IT & Qwen3 0.6B Q4 + custom .litertlm sideloading), Viyasa runs quantized LLMs directly on-device with zero cloud calls and zero fees.",
    whatItDoes:
      "Integrates with Android 14/15 ACTION_PROCESS_TEXT for <2s in-place rewrites plus a floating dock for tone Rewrite, 9-language Translate, Summarize, and Continue Writing.",
    keyBenefit:
      "Delivers ~1.5s local inference with live latency reporting and CPU/RAM/OpenCL hardware inspection completely offline.",
    stack: ["Kotlin", "Jetpack Compose", "Google LiteRT-LM", "MVVM", "Material 3"],
    actions: [
      {
        label: "Download Viyasa.apk",
        href: "https://github.com/Bavi2002/Viyasa/releases/latest/download/Viyasa.apk",
        variant: "primary",
      },
      {
        label: "GitHub Releases",
        href: "https://github.com/Bavi2002/Viyasa/releases/latest",
        variant: "secondary",
      },
    ],
    theme: "light",
  },
  {
    id: "moodnag",
    num: "06",
    name: "MoodNag",
    tagline: "Mood-Aware Offline Task Manager & Habit Coach",
    tag: "Android App",
    category: "Productivity",
    statusBadge: "APK Release Live",
    simpleDescription:
      "A privacy-first Android task manager whose personas react emotionally to task urgency—keeping you on schedule with escalating reminders, 7-day habit streaks, and a resizable home widget.",
    whatItDoes:
      "Supports Timed, Daily repeating, Generic, and Goal tasks with 15m/1h/overdue alerts, themes, and a resizable home screen widget.",
    keyBenefit:
      "Builds consistent daily completion streaks with 100% on-device storage and zero cloud dependencies.",
    stack: ["Kotlin", "Android SDK", "Home Widgets", "Notifications", "Offline Storage"],
    actions: [
      {
        label: "Download MoodNag.apk",
        href: "https://github.com/Bavi2002/MoodNag/releases/latest/download/MoodNag.apk",
        variant: "primary",
      },
      {
        label: "GitHub Releases",
        href: "https://github.com/Bavi2002/MoodNag/releases/latest",
        variant: "secondary",
      },
    ],
    theme: "dark",
  },
];

function getRelativeOffset(index: number, active: number, total: number): number {
  let diff = (index - active) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function SaaSProducts() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const total = saasProducts.length;

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="saas"
      className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 bg-paper relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header: Label + Same-level Heading & Right Description */}
        <div className="flex items-center gap-4 mb-8 sm:mb-10">
          <span className="section-label">Platforms &amp; Apps</span>
          <div className="flex-1 max-w-xs h-px bg-ink/10" />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <h2 className="font-sans font-bold text-ink text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight">
            Built &amp; Building<span className="text-lime">.</span>
          </h2>

          <p className="font-body text-sm sm:text-base text-ink/75 max-w-md leading-relaxed lg:text-right">
            Real-world products I have designed, engineered, and shipped end-to-end across web platforms, browser tools, and standalone applications.
          </p>
        </div>

        {/* 3D Straight Stacked Horizontal Deck (Zero Opacity/Glassiness, Scaled Depth) */}
        <div
          className="relative w-full h-[610px] sm:h-[575px] md:h-[565px] lg:h-[565px] mb-4 sm:mb-6 touch-pan-y"
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (dx < -40) goNext();
            else if (dx > 40) goPrev();
            setTouchStartX(null);
          }}
        >
          {/* Desktop / Tablet Side Cycle Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous product"
            className="hidden md:grid place-items-center absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white border border-ink/20 text-ink hover:bg-ink hover:text-paper transition-all duration-200 shadow-lg cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next product"
            className="hidden md:grid place-items-center absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-ink border border-ink text-paper hover:bg-lime hover:text-ink transition-all duration-200 shadow-lg cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Stacked Cards */}
          {saasProducts.map((p, idx) => {
            const offset = getRelativeOffset(idx, activeIndex, total);
            const absOffset = Math.abs(offset);
            const maxVisible = isMobile ? 1 : 2;
            const isCenter = offset === 0;
            const isInDeck = absOffset <= maxVisible;
            const isDark = p.theme === "dark";

            const translatePct = !isInDeck ? 0 : isMobile ? offset * 12 : offset * 34;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : absOffset === 2 ? 0.72 : 0.65;
            const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : absOffset === 2 ? 10 : 0;

            return (
              <div
                key={p.id}
                onClick={() => {
                  if (!isCenter && isInDeck) setActiveIndex(idx);
                }}
                style={{
                  transform: `translate3d(calc(-50% + ${translatePct}%), 0, 0) scale(${scale})`,
                  zIndex,
                  pointerEvents: isInDeck ? "auto" : "none",
                }}
                className={`absolute top-0 left-1/2 w-[90%] sm:w-[78%] md:w-[68%] lg:w-[640px] h-full will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  !isCenter && isInDeck ? "cursor-pointer" : ""
                }`}
              >
                <article
                  className={`h-full rounded-3xl border p-5 sm:p-7 lg:p-8 flex flex-col justify-between overflow-hidden transition-colors duration-300 ${
                    isCenter
                      ? "shadow-[0_28px_70px_rgba(12,12,12,0.18)]"
                      : "shadow-lg"
                  } ${
                    isDark
                      ? isCenter
                        ? "bg-[#141414] text-white border-white/20"
                        : "bg-[#1C1C1C] text-zinc-400 border-white/10"
                      : isCenter
                      ? "bg-white text-ink border-ink/20"
                      : "bg-[#F3F1EA] text-zinc-500 border-ink/10"
                  }`}
                >
                  <div
                    className={`h-full flex flex-col justify-between transition-all duration-300 ${
                      isCenter ? "" : "pointer-events-none select-none"
                    }`}
                  >
                    <div>
                      {/* Top Row: Number, Inside Tag, Category, Status */}
                      <div
                        className={`flex items-center justify-between gap-2 pb-3.5 sm:pb-4 mb-4 sm:mb-5 border-b ${
                          isDark ? "border-white/15" : "border-ink/10"
                        }`}
                      >
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`font-mono text-xs font-bold ${
                              isDark
                                ? isCenter
                                  ? "text-lime"
                                  : "text-lime/60"
                                : isCenter
                                ? "text-ink/65"
                                : "text-ink/40"
                            }`}
                          >
                            #{p.num}
                          </span>

                          <span
                            className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold ${
                              isDark
                                ? isCenter
                                  ? "bg-lime text-ink"
                                  : "bg-white/10 text-zinc-300"
                                : isCenter
                                ? "bg-ink text-lime"
                                : "bg-ink/10 text-ink/60"
                            }`}
                          >
                            {p.tag}
                          </span>

                          <span
                            className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-medium ${
                              isDark
                                ? isCenter
                                  ? "bg-white/10 text-zinc-200"
                                  : "bg-white/5 text-zinc-400"
                                : isCenter
                                ? "bg-warm text-ink/80"
                                : "bg-warm/60 text-ink/55"
                            }`}
                          >
                            {p.category}
                          </span>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold flex-shrink-0 ${
                            isDark
                              ? isCenter
                                ? "text-emerald-300"
                                : "text-emerald-300/60"
                              : isCenter
                              ? "text-emerald-700"
                              : "text-emerald-700/60"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isCenter ? "animate-pulse" : ""
                            } ${
                              isDark ? "bg-emerald-400" : "bg-emerald-600"
                            }`}
                          />
                          {p.statusBadge}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <div className="mb-2.5 sm:mb-3">
                        <h3
                          className={`font-sans font-extrabold text-2xl sm:text-3xl tracking-tight ${
                            isDark
                              ? isCenter
                                ? "text-white"
                                : "text-zinc-300"
                              : isCenter
                              ? "text-ink"
                              : "text-zinc-600"
                          }`}
                          style={{ letterSpacing: "-0.03em" }}
                        >
                          {p.name}
                        </h3>
                        <p
                          className={`font-body text-sm sm:text-base font-medium mt-0.5 ${
                            isDark
                              ? isCenter
                                ? "text-lime"
                                : "text-lime/55"
                              : isCenter
                              ? "text-zinc-600"
                              : "text-zinc-400"
                          }`}
                        >
                          {p.tagline}
                        </p>
                      </div>

                      {/* Crisp Readable Description */}
                      <p
                        className={`font-body text-xs sm:text-[15px] leading-relaxed mb-3.5 sm:mb-4 ${
                          isDark
                            ? isCenter
                              ? "text-zinc-200"
                              : "text-zinc-400"
                            : isCenter
                            ? "text-zinc-700"
                            : "text-zinc-500"
                        }`}
                      >
                        {p.simpleDescription}
                      </p>

                      {/* Highlights Box */}
                      <div
                        className={`rounded-2xl p-3 sm:p-4 border space-y-1.5 font-body text-xs sm:text-sm leading-relaxed ${
                          isDark
                            ? isCenter
                              ? "bg-[#1C1C1C] border-white/10 text-zinc-200"
                              : "bg-[#232323] border-white/5 text-zinc-400"
                            : isCenter
                            ? "bg-paper border-ink/10 text-zinc-700"
                            : "bg-[#EAE7DE] border-ink/5 text-zinc-500"
                        }`}
                      >
                        <p>
                          <strong
                            className={
                              isDark
                                ? isCenter
                                  ? "text-white"
                                  : "text-zinc-300"
                                : isCenter
                                ? "text-ink"
                                : "text-zinc-600"
                            }
                          >
                            Key capability:
                          </strong>{" "}
                          {p.whatItDoes}
                        </p>
                        <p className="hidden sm:block">
                          <strong
                            className={
                              isDark
                                ? isCenter
                                  ? "text-white"
                                  : "text-zinc-300"
                                : isCenter
                                ? "text-ink"
                                : "text-zinc-600"
                            }
                          >
                            Impact:
                          </strong>{" "}
                          {p.keyBenefit}
                        </p>
                      </div>
                    </div>

                    {/* Stack & Action Buttons */}
                    <div className="pt-3 sm:pt-4">
                      <div className="flex flex-wrap gap-1.5 mb-3.5 sm:mb-4">
                        {p.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`font-mono text-[10px] sm:text-[11px] font-medium px-2.5 py-1 rounded-md border ${
                              isDark
                                ? isCenter
                                  ? "bg-white/10 text-zinc-100 border-white/15"
                                  : "bg-white/5 text-zinc-400 border-white/10"
                                : isCenter
                                ? "bg-warm/60 text-ink/85 border-ink/10"
                                : "bg-warm/40 text-ink/50 border-ink/8"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                        {p.actions.map((action) => {
                          const isPrimary = action.variant === "primary";
                          const isDownload = action.label.toLowerCase().includes("download");
                          const icon = isDownload ? (
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                              <polyline points="7 10 12 15 17 10" />
                              <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                          ) : (
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                              <path d="M7 17L17 7M7 7h10v10" />
                            </svg>
                          );

                          if (isPrimary) {
                            return (
                              <a
                                key={action.label}
                                href={action.href}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className={`font-body text-xs sm:text-sm font-semibold rounded-full inline-flex items-center gap-2 transition duration-200 ${
                                  isDark
                                    ? isCenter
                                      ? "bg-lime text-ink hover:bg-white"
                                      : "bg-white/15 text-zinc-300"
                                    : isCenter
                                    ? "bg-ink text-paper hover:bg-lime hover:text-ink"
                                    : "bg-ink/15 text-ink/60"
                                }`}
                                style={{ padding: "9px 18px" }}
                              >
                                <span>{action.label}</span>
                                {icon}
                              </a>
                            );
                          }

                          return (
                            <a
                              key={action.label}
                              href={action.href}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`font-body text-xs sm:text-sm font-medium rounded-full inline-flex items-center gap-1.5 border transition duration-200 ${
                                isDark
                                  ? isCenter
                                    ? "border-white/25 text-zinc-100 hover:bg-white/10"
                                    : "border-white/10 text-zinc-400"
                                  : isCenter
                                  ? "border-ink/20 text-ink hover:bg-warm/60"
                                  : "border-ink/10 text-ink/50"
                              }`}
                              style={{ padding: "8px 16px" }}
                            >
                              <span>{action.label}</span>
                              {icon}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Bottom Controls: Mobile Arrows + Dots */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous product"
            className="md:hidden w-10 h-10 rounded-full bg-white border border-ink/20 text-ink hover:bg-ink hover:text-paper transition grid place-items-center shadow-sm cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {saasProducts.map((p, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${p.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? "w-8 bg-ink" : "w-2 bg-ink/25 hover:bg-ink/50"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next product"
            className="md:hidden w-10 h-10 rounded-full bg-ink border border-ink text-paper hover:bg-lime hover:text-ink transition grid place-items-center shadow-sm cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
