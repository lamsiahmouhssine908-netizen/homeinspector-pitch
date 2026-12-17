"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  GraduationCap,
  HeartPulse,
  Home,
  ShieldCheck,
  Sparkles,
  Users,
  Wind,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
  DepthBackdropGlyph,
  FocusBrackets,
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  OrbitMicroIcon,
  RackFocusCard,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene04SegmentsProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

const SEGMENTS = [
  {
    id: "seg-b2c",
    badge: "01 · GRAND PUBLIC",
    title: "B2C — Particuliers",
    description: "Locataires et acheteurs : étudiants, jeunes actifs, familles.",
    tags: ["Étudiants", "Jeunes actifs", "Familles"],
    Icon: Users,
    SecondaryIcon: GraduationCap,
    signature: false,
    accentIconBg: "bg-[#465568]/10 text-[#465568] dark:bg-white/12 dark:text-white",
    fanInitial: { x: 265, y: 14, rotateY: -22, rotateZ: -6, scale: 0.86, opacity: 0.25 },
    metric: "1er essai gratuit",
  },
  {
    id: "seg-sante",
    badge: "02 · PRIORITÉ OMS",
    title: "Profils Santé",
    description: "Personnes sensibles : asthme et allergies.",
    tags: ["Asthme", "Allergies", "Seuils OMS"],
    Icon: HeartPulse,
    SecondaryIcon: Wind,
    signature: false,
    accentIconBg: "bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]",
    fanInitial: { x: 0, y: 20, rotateY: 0, rotateZ: 0, scale: 0.92, opacity: 0.35 },
    metric: "Tolérance zéro humidité",
  },
  {
    id: "seg-b2b",
    badge: "03 · MARCHÉ PRO",
    title: "B2B — Professionnels",
    description: "Agences immobilières et promoteurs immobiliers.",
    tags: ["Agences immo", "Promoteurs"],
    Icon: Building2,
    SecondaryIcon: ShieldCheck,
    signature: true,
    accentIconBg: "bg-white/16 text-white",
    fanInitial: { x: -265, y: 14, rotateY: 22, rotateZ: 6, scale: 0.86, opacity: 0.25 },
    metric: "Badge « Logement Vérifié »",
  },
] as const;

export default function Scene04Segments({ stop, effectiveTheme }: Scene04SegmentsProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isOverview = !target || target === "seg-overview" || target === "seg-fanout";

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-12 py-10 transition-colors duration-500 ${
        isDark
          ? "border-white/12 bg-[#0F141B] text-white"
          : "border-[#CCD0D4]/75 bg-[#F4F4F4] text-[#465568]"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #465568 0%, transparent 70%)" }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <motion.span
              layoutId="hi-morph-phase"
              transition={MORPH_LAYOUT_SPRING}
              className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
                isDark
                  ? "border-white/18 bg-white/10 text-white/85"
                  : "border-[#CCD0D4] bg-white text-[#636F7F]"
              }`}
            >
              Phase 1 · Marché &amp; Valeur
            </motion.span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium opacity-70">
              <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
              3 segments complémentaires
            </span>
          </div>
          <h2 className="mt-3 text-[36px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle
              text="1. Segments de Clients"
              accentWords={["Clients"]}
              accentClass="text-[#10B981]"
            />
          </h2>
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

      {/* Main 3D Card Fan-Out Row */}
      <div
        className="relative z-10 grid h-[394px] w-full grid-cols-3 gap-6"
        style={{ perspective: "1400px" }}
      >
        {SEGMENTS.map((seg, idx) => {
          const Icon = seg.Icon;
          const SecondaryIcon = seg.SecondaryIcon;
          const isActive = target === seg.id;
          const state = isOverview ? "neutral" : isActive ? "active" : "dimmed";

          return (
            <motion.div
              key={seg.id}
              initial={seg.fanInitial}
              animate={{ x: 0, y: 0, rotateY: 0, rotateZ: 0, scale: 1, opacity: 1 }}
              transition={{ ...CAMERA_SPRINGS.fanOut, delay: 0.08 + idx * 0.075 }}
              style={{ transformStyle: "preserve-3d" }}
              className="h-full"
            >
              <RackFocusCard
                layoutId={seg.signature ? "hi-morph-slate" : undefined}
                state={state}
                className={`relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border p-7 transition-colors ${
                  seg.signature
                    ? `border-white/20 bg-[#465568] text-white shadow-[0_22px_54px_rgba(70,85,104,0.34)] ${
                        isActive ? "ring-2 ring-[#34D399]/75" : ""
                      }`
                    : isDark
                      ? `border-white/12 bg-[#171E28] text-white shadow-[0_18px_46px_rgba(0,0,0,0.45)] ${
                          isActive ? "border-[#10B981]/70 ring-2 ring-[#10B981]/35" : ""
                        }`
                      : `border-[#CCD0D4] bg-white text-[#465568] shadow-[0_16px_40px_rgba(70,85,104,0.08)] ${
                          isActive ? "border-[#465568] ring-2 ring-[#465568]/25" : ""
                        }`
                }`}
              >
                <OrbitMicroIcon active={isActive} position="top-right" delay={0.12}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#10B981] text-white shadow-lg">
                    <SecondaryIcon className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                </OrbitMicroIcon>

                {/* Top Icon Row (generous h-16 w-16) */}
                <div className="flex items-start justify-between">
                  <DepthBackdropGlyph active={isActive}>
                    <Icon className={`h-40 w-40 ${seg.signature ? "text-white" : "text-[#465568] dark:text-white"}`} strokeWidth={1.1} />
                  </DepthBackdropGlyph>
                  <div className="relative z-10">
                    <MorphIconOrb
                      layoutId={`hi-icon-${idx + 1}`}
                      active={isActive}
                      pulse={isActive && (seg.signature || seg.id === "seg-sante")}
                      className={`h-16 w-16 rounded-2xl ${seg.accentIconBg}`}
                    >
                      <Icon className="h-8 w-8" strokeWidth={1.9} />
                    </MorphIconOrb>

                    <span
                      className={`absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full border shadow-sm ${
                        seg.signature
                          ? "border-[#465568] bg-white text-[#465568]"
                          : "border-white bg-[#10B981] text-white dark:border-[#171E28]"
                      }`}
                    >
                      <SecondaryIcon className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </span>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      seg.signature
                        ? "bg-white/14 text-white/85"
                        : isDark
                          ? "bg-white/10 text-white/65"
                          : "bg-[#F4F4F4] text-[#636F7F]"
                    }`}
                  >
                    {seg.badge}
                  </span>
                </div>

                {/* Title, Copy & Underline Bar */}
                <div className="my-auto pt-4">
                  <h3 className="text-[24px] font-bold leading-tight tracking-[-0.025em]">
                    <FocusBrackets
                      active={isActive}
                      compact
                      accentClass={seg.signature ? "border-[#34D399]" : "border-[#465568] dark:border-[#10B981]"}
                    >
                      {seg.title}
                    </FocusBrackets>
                  </h3>

                  <p
                    className={`mt-3 text-[15px] leading-relaxed ${
                      seg.signature ? "text-white/86" : "opacity-75"
                    }`}
                  >
                    {seg.description}
                  </p>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.55, delay: 0.25 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "left center" }}
                    className={`mt-5 h-[3.5px] w-14 rounded-full ${
                      seg.signature
                        ? "bg-white"
                        : seg.id === "seg-sante"
                          ? "bg-[#10B981]"
                          : isDark
                            ? "bg-white/45"
                            : "bg-[#465568]"
                    }`}
                  />
                </div>

                {/* Bottom Tags & Metric Pill */}
                <div className="flex flex-col gap-3 border-t border-current/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {seg.tags.map((t) => (
                      <span
                        key={t}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          seg.signature
                            ? "bg-white/14 text-white/90"
                            : isDark
                              ? "bg-white/[0.07] text-white/75"
                              : "border border-[#E4E7EC] bg-[#F9FAFC] text-[#5D6A7B]"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`flex items-center justify-between text-[11px] font-semibold ${
                      seg.signature ? "text-[#34D399]" : "text-[#059669] dark:text-[#34D399]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Home className="h-3.5 w-3.5" />
                      {seg.metric}
                    </span>
                    <span className="font-mono text-[10px] opacity-60">0{idx + 1}/03</span>
                  </div>
                </div>
              </RackFocusCard>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-current/10 pt-4 text-xs opacity-60">
        <span>Modèle hybride : acquisition grand public → conversion professionnelle</span>
        <span className="font-mono text-[11px]">04 / 13</span>
      </div>
    </div>
  );
}
