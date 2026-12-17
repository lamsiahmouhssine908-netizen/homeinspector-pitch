"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Cpu,
  Droplets,
  Leaf,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Volume2,
  Wifi,
  Wind,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
  CountUpMetric,
  DepthBackdropGlyph,
  FocusBrackets,
  HighlightSweep,
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  OrbitMicroIcon,
  RackFocusCard,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene02SolutionProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

const CRITERIA_ITEMS = [
  {
    id: "crit-ensoleillement",
    label: "Ensoleillement",
    desc: "Orientation naturelle",
    metric: "Sud · 6,5h/j",
    Icon: Sun,
    iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-300",
  },
  {
    id: "crit-acoustique",
    label: "Acoustique",
    desc: "Test sonore murs",
    metric: "42 dB · OMS",
    Icon: Volume2,
    iconBg: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  },
  {
    id: "crit-humidite",
    label: "Humidité",
    desc: "Détection IA photo",
    metric: "Vision IA 360°",
    Icon: Droplets,
    iconBg: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  },
  {
    id: "crit-commodites",
    label: "Commodités",
    desc: "Pharmacies et parcs",
    metric: "< 300 m à pied",
    Icon: MapPin,
    iconBg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  },
  {
    id: "crit-vent",
    label: "Vent",
    desc: "Flux d'air",
    metric: "11 km/h · Aéré",
    Icon: Wind,
    iconBg: "bg-teal-500/15 text-teal-700 dark:text-teal-300",
  },
  {
    id: "crit-reseau",
    label: "Réseau",
    desc: "Couverture réelle",
    metric: "4G / 5G Indoor",
    Icon: Wifi,
    iconBg: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
  },
  {
    id: "crit-air",
    label: "Air",
    desc: "Indice environnemental",
    metric: "IQA Validé",
    Icon: Leaf,
    iconBg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  },
] as const;

export default function Scene02Solution({ stop, effectiveTheme }: Scene02SolutionProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isOverview = !target || target === "sol-overview";
  const isScoreFocus = target === "sol-score";
  const isHealthFocus = target === "sol-health";
  const isConclusionFocus = target === "sol-conclusion";
  const isAnyCriterionFocus = Boolean(target && target.startsWith("crit-"));

  // Upgraded 128x128 gauge (r=54 -> 100px clean inner clearance so 84/100 NEVER overlaps the stroke!)
  const scoreRadius = 54;
  const scoreCirc = 2 * Math.PI * scoreRadius;
  const scoreOffset = scoreCirc * (1 - 0.84);

  const cardSurface = isDark
    ? "border-white/14 bg-[#171E28]/92 text-white shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
    : "border-[#CCD0D4] bg-white text-[#465568] shadow-[0_14px_34px_rgba(70,85,104,0.08)]";

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-10 py-8 transition-colors duration-500 ${
        isDark
          ? "border-white/12 bg-[#0F141B] text-white"
          : "border-[#CCD0D4]/75 bg-[#F4F4F4] text-[#465568]"
      }`}
    >
      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-[34px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle text="Notre solution." accentWords={["solution"]} accentClass="text-[#10B981]" />
          </h2>
          <motion.span
            layoutId="hi-morph-phase"
            transition={MORPH_LAYOUT_SPRING}
            className={`rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] ${
              isDark
                ? "border-white/15 bg-white/8 text-white/75"
                : "border-[#CCD0D4] bg-white text-[#636F7F]"
            }`}
          >
            SparkX Hackathon
          </motion.span>
        </div>

        <motion.div layoutId="hi-morph-logo" transition={MORPH_LAYOUT_SPRING}>
          <HomeInspectorLogo
            variant="lockup"
            tone={isDark ? "light" : "dark"}
            className="h-6 w-auto"
            priority
          />
        </motion.div>
      </div>

      {/* Main 12-Column Architectural Dashboard */}
      <div className="relative z-10 mt-5 grid flex-1 grid-cols-12 gap-6">
        {/* LEFT COLUMN (5 cols): Diagnostic Home Score + Profil Santé + Conclusion B2C/B2B */}
        <div className="col-span-5 flex flex-col justify-between gap-3.5">
          {/* Card 1: Score + Health */}
          <div className="flex flex-col gap-3">
            {/* Score Hero Card (Shared hi-morph-slate surface!) */}
            <RackFocusCard
              layoutId="hi-morph-slate"
              state={isOverview ? "neutral" : isScoreFocus ? "active" : "dimmed"}
              className={`relative overflow-visible rounded-[24px] border p-5 transition-all ${
                isScoreFocus
                  ? "border-white/40 bg-[#465568] text-white shadow-[0_26px_64px_rgba(70,85,104,0.42)] ring-2 ring-[#34D399]/60"
                  : "border-[#465568]/20 bg-[#465568] text-white shadow-[0_18px_40px_rgba(70,85,104,0.22)]"
              }`}
            >
              <OrbitMicroIcon active={isScoreFocus} position="top-right" delay={0.12}>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#10B981] text-white shadow-lg">
                  <Sparkles className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </OrbitMicroIcon>

              <DepthBackdropGlyph active={isScoreFocus} className="!-bottom-6 !-right-4">
                <ShieldCheck className="h-36 w-36 text-white" strokeWidth={1.1} />
              </DepthBackdropGlyph>
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/80">
                  DIAGNOSTIC HOME SCORE
                </span>
                <MorphIconOrb
                  layoutId="hi-morph-orb"
                  active={isScoreFocus}
                  className="h-9 w-9 rounded-xl bg-white/14"
                >
                  <HomeInspectorLogo variant="mark" tone="light" className="h-4 w-auto" priority />
                </MorphIconOrb>
              </div>

              <div className="mt-3 flex items-center gap-5">
                {/* Clean 128x128 Circular Animated Gauge — generous breathing room around 84/100 */}
                <div className="relative flex h-[126px] w-[126px] shrink-0 items-center justify-center">
                  <svg className="h-[126px] w-[126px] -rotate-90" viewBox="0 0 128 128">
                    <circle
                      cx="64"
                      cy="64"
                      r={scoreRadius}
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="8"
                    />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r={scoreRadius}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={scoreCirc}
                      initial={{ strokeDashoffset: scoreCirc }}
                      animate={{ strokeDashoffset: scoreOffset }}
                      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center leading-none">
                    <span className="font-mono text-[36px] font-bold tracking-[-0.04em] text-white">
                      <CountUpMetric
                        key={isScoreFocus ? "score-recount" : "score-init"}
                        value={84}
                        active
                        durationMs={780}
                      />
                    </span>
                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-white/65">
                      / 100
                    </span>
                  </div>
                </div>

                {/* Right summary inside dark slate card */}
                <div className="space-y-2.5">
                  <FocusBrackets active={isScoreFocus} compact accentClass="border-[#34D399]">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/22 px-3 py-1 text-[11px] font-semibold text-[#34D399]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      Logement Recommandé
                    </div>
                  </FocusBrackets>
                  <p className="text-xs leading-relaxed text-white/82">
                    Synthèse objective calculée en 60s sur 7 critères mesurés selon les seuils OMS.
                  </p>
                </div>
              </div>
            </RackFocusCard>

            {/* Profil Santé : Asthme Card */}
            <RackFocusCard
              state={isOverview ? "neutral" : isHealthFocus ? "active" : "dimmed"}
              className={`relative overflow-visible rounded-[20px] border px-5 py-4 ${cardSurface} ${
                isHealthFocus
                  ? "ring-2 ring-[#10B981]/65 shadow-[0_22px_52px_rgba(16,185,129,0.24)]"
                  : ""
              }`}
            >
              <OrbitMicroIcon active={isHealthFocus} position="top-left" delay={0.1}>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10B981] text-white shadow-md">
                  <Check className="h-4 w-4" strokeWidth={2.8} />
                </span>
              </OrbitMicroIcon>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <MorphIconOrb
                    layoutId="hi-icon-1"
                    active={isHealthFocus}
                    pulse={isHealthFocus}
                    className="h-12 w-12 rounded-2xl bg-[#10B981]/16 text-[#059669] dark:text-[#10B981]"
                  >
                    <Leaf className="h-6 w-6" strokeWidth={2.1} />
                  </MorphIconOrb>
                  <div>
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] opacity-60">
                      Compatibilité Santé
                    </div>
                    <div className="mt-0.5 text-[15px] font-bold tracking-tight">
                      <HighlightSweep
                        active={isHealthFocus}
                        delay={0.1}
                        color="rgba(16,185,129,0.18)"
                      >
                        Profil Santé : Asthme
                      </HighlightSweep>
                    </div>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#10B981]/16 px-3 py-1.5 text-[11px] font-semibold text-[#059669] dark:text-[#34D399]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                  Qualité air validée
                </span>
              </div>
            </RackFocusCard>
          </div>

          {/* Card 2: Conclusion Block — Upgraded icon proportions (h-10 w-10) */}
          <RackFocusCard
            state={isOverview ? "neutral" : isConclusionFocus ? "active" : "dimmed"}
            className={`relative flex flex-col gap-3 rounded-[22px] border p-4 ${cardSurface} ${
              isConclusionFocus
                ? "ring-2 ring-[#465568]/50 dark:ring-white/35 shadow-[0_24px_60px_rgba(70,85,104,0.24)]"
                : ""
            }`}
          >
            <motion.div
              animate={isConclusionFocus ? { scale: [0.96, 1.03, 1] } : { scale: 1 }}
              transition={CAMERA_SPRINGS.tactilePop}
              className={`flex items-center justify-between rounded-2xl px-4 py-3 ${
                isDark ? "bg-white/10 text-white" : "bg-[#465568] text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <MorphIconOrb
                  layoutId="hi-icon-3"
                  active={isConclusionFocus}
                  className="h-10 w-10 rounded-full bg-white text-[#465568] shadow-sm"
                >
                  <ShieldCheck className="h-5 w-5 text-[#10B981]" strokeWidth={2.2} />
                </MorphIconOrb>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
                    Certification Terrain
                  </div>
                  <div className="text-sm font-bold tracking-tight">
                    Badge : Logement Vérifié
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-[#10B981] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                IoT + IA
              </span>
            </motion.div>

            <div className="grid grid-cols-2 gap-2.5">
              <div
                className={`flex items-start gap-2.5 rounded-2xl border p-3 ${
                  isDark
                    ? "border-white/10 bg-white/[0.04]"
                    : "border-[#CCD0D4]/80 bg-[#F9FAFC]"
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#465568]/12 text-[#465568] dark:bg-white/12 dark:text-white">
                  <Smartphone className="h-5 w-5" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">B2C Smartphone seul</div>
                  <p className="mt-1 text-[11px] leading-snug opacity-75">
                    Capteurs, APIs, Computer Vision.
                  </p>
                </div>
              </div>

              <div
                className={`flex items-start gap-2.5 rounded-2xl border p-3 ${
                  isDark
                    ? "border-white/10 bg-white/[0.04]"
                    : "border-[#CCD0D4]/80 bg-[#F9FAFC]"
                }`}
              >
                <MorphIconOrb
                  layoutId="hi-icon-2"
                  active={isConclusionFocus}
                  className="h-10 w-10 rounded-xl bg-[#465568]/12 text-[#465568] dark:bg-white/12 dark:text-white"
                >
                  <Cpu className="h-5 w-5" strokeWidth={2} />
                </MorphIconOrb>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">B2B Hybride 2 niveaux</div>
                  <p className="mt-1 text-[11px] leading-snug opacity-75">
                    App Standard ou Boîtier IoT BLE.
                  </p>
                </div>
              </div>
            </div>
          </RackFocusCard>
        </div>

        {/* RIGHT COLUMN (7 cols): 7 CRITÈRES ANALYSÉS with generous h-10 w-10 icons */}
        <div
          className={`col-span-7 flex flex-col justify-between rounded-[24px] border p-5 ${cardSurface}`}
        >
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">
              7 CRITÈRES ANALYSÉS
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                isAnyCriterionFocus
                  ? "bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]"
                  : "bg-[#465568]/10 text-[#465568] dark:bg-white/10 dark:text-white/75"
              }`}
            >
              {isAnyCriterionFocus
                ? `FOCUS ${CRITERIA_ITEMS.findIndex((c) => c.id === target) + 1} / 7`
                : "7 / 7 VALIDÉS"}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-2">
            {CRITERIA_ITEMS.map((item, idx) => {
              const Icon = item.Icon;
              const isActive = target === item.id;
              const state: "neutral" | "active" | "dimmed" = isOverview
                ? "neutral"
                : isActive
                  ? "active"
                  : "dimmed";

              return (
                <RackFocusCard
                  key={item.id}
                  state={state}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-2 transition-colors ${
                    isActive
                      ? isDark
                        ? "border-white/50 bg-[#222C3B] shadow-[0_14px_34px_rgba(0,0,0,0.5)] ring-1 ring-[#10B981]/55"
                        : "border-[#465568] bg-[#F9FAFC] shadow-[0_14px_32px_rgba(70,85,104,0.18)] ring-1 ring-[#465568]/22"
                      : isDark
                        ? "border-white/[0.07] bg-white/[0.03]"
                        : "border-[#E4E7EC] bg-[#F9FAFC]/70"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? "bg-[#10B981] text-white shadow-sm"
                          : "bg-[#465568]/12 text-[#465568] dark:bg-white/12 dark:text-white/80"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                    </span>

                    <motion.span
                      animate={
                        isActive
                          ? { scale: 1.16, rotate: [0, -8, 4, 0] }
                          : { scale: 1, rotate: 0 }
                      }
                      transition={CAMERA_SPRINGS.tactilePop}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2.1} />
                    </motion.span>

                    <div className="flex items-baseline gap-2">
                      <span className="text-[15px] font-bold tracking-tight">
                        {item.label}
                      </span>
                      <span className="text-xs opacity-70">— {item.desc}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <FocusBrackets
                      active={isActive}
                      compact
                      accentClass={isDark ? "border-[#10B981]" : "border-[#465568]"}
                    >
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                          isActive
                            ? isDark
                              ? "bg-[#10B981]/22 text-[#34D399]"
                              : "bg-[#465568] text-white"
                            : isDark
                              ? "bg-white/[0.07] text-white/75"
                              : "border border-[#E4E7EC] bg-white text-[#636F7F]"
                        }`}
                      >
                        {item.metric}
                      </span>
                    </FocusBrackets>
                    <span className="w-5 text-right font-mono text-[10px] opacity-40">
                      0{idx + 1}
                    </span>
                  </div>
                </RackFocusCard>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
