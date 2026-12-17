"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Cpu,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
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

interface Scene05ValeurProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

const VALUE_TIERS = [
  {
    id: "val-b2c",
    eyebrow: "B2C · 100% SMARTPHONE",
    title: "Labo virtuel de poche",
    desc: "7 critères objectifs, Home Score, alertes Profil Santé.",
    chip: "Gratuit au 1er essai",
    Icon: Smartphone,
    accent: "bg-[#465568]/10 text-[#465568] dark:bg-white/12 dark:text-white",
    darkCard: false,
  },
  {
    id: "val-b2b-std",
    eyebrow: "B2B · NIVEAU STANDARD",
    title: "Pré-diagnostics rapides sur App",
    desc: "Évaluation rapide interne, sans badge.",
    chip: "Sans matériel",
    Icon: Zap,
    accent: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
    darkCard: false,
  },
  {
    id: "val-b2b-iot",
    eyebrow: "B2B · NIVEAU CERTIFIÉ (IOT)",
    title: "Mesures physiques certifiées",
    desc: "Badge « Logement Vérifié » pour rassurer et conclure vite.",
    chip: "Boîtier IoT BLE",
    Icon: Cpu,
    accent: "bg-[#10B981]/20 text-[#34D399]",
    darkCard: true,
  },
] as const;

export default function Scene05Valeur({ stop, effectiveTheme }: Scene05ValeurProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isOverview = !target || target === "val-overview";
  const isBadgeMatchCut = target === "val-badge";

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-12 py-9 transition-colors duration-500 ${
        isBadgeMatchCut
          ? "border-white/15 bg-[#465568] text-white"
          : isDark
            ? "border-white/12 bg-[#0F141B] text-white"
            : "border-[#CCD0D4]/75 bg-[#F4F4F4] text-[#465568]"
      }`}
    >
      {/* Top Header */}
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <motion.span
            layoutId="hi-morph-phase"
            transition={MORPH_LAYOUT_SPRING}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
              isBadgeMatchCut || isDark
                ? "border-white/20 bg-white/10 text-white/85"
                : "border-[#CCD0D4] bg-white text-[#636F7F]"
            }`}
          >
            Phase 1 · Marché &amp; Valeur
          </motion.span>
          <h2 className="mt-2.5 text-[34px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle
              text="2. Proposition de valeur"
              accentWords={["valeur"]}
              accentClass={isBadgeMatchCut ? "text-[#34D399]" : "text-[#10B981]"}
            />
          </h2>
        </div>

        <motion.div layoutId="hi-morph-logo" transition={MORPH_LAYOUT_SPRING}>
          <HomeInspectorLogo
            variant="lockup"
            tone={isBadgeMatchCut || isDark ? "light" : "dark"}
            className="h-6 w-auto"
            priority
          />
        </motion.div>
      </div>

      {/* Main 12-Column Split (exact height 480px) */}
      <div className="relative z-10 grid h-[480px] grid-cols-12 gap-6">
        {/* LEFT 7 COLS: 3 Stacked Horizontal Value Tiers */}
        <div className="col-span-7 flex flex-col justify-between gap-[18px]">
          {VALUE_TIERS.map((tier, idx) => {
            const Icon = tier.Icon;
            const isActive = target === tier.id;
            const state = isOverview ? "neutral" : isActive ? "active" : "dimmed";

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.08 + idx * 0.08 }}
                className="h-[148px]"
              >
                <RackFocusCard
                  state={state}
                  className={`relative flex h-full items-center justify-between gap-5 rounded-[22px] border px-6 py-5 transition-all ${
                    tier.darkCard
                      ? `border-white/15 bg-[#465568] text-white shadow-[0_18px_40px_rgba(70,85,104,0.28)] ${
                          isActive ? "ring-2 ring-[#34D399]/75" : ""
                        }`
                      : isDark
                        ? `border-white/12 bg-[#171E28] text-white ${
                            isActive ? "border-[#10B981]/65 ring-2 ring-[#10B981]/35" : ""
                          }`
                        : `border-[#CCD0D4] bg-white text-[#465568] shadow-[0_12px_28px_rgba(70,85,104,0.07)] ${
                            isActive ? "border-[#465568] ring-2 ring-[#465568]/25" : ""
                          }`
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <DepthBackdropGlyph active={isActive} className="!-bottom-6 !-right-4">
                      <Icon className={`h-32 w-32 ${tier.darkCard ? "text-white" : "text-[#465568] dark:text-white"}`} strokeWidth={1.1} />
                    </DepthBackdropGlyph>
                    <MorphIconOrb
                      layoutId={`hi-icon-${idx + 1}`}
                      active={isActive}
                      pulse={isActive && tier.darkCard}
                      className={`relative z-10 h-16 w-16 rounded-2xl ${tier.accent}`}
                    >
                      <Icon className="h-8 w-8" strokeWidth={1.9} />
                    </MorphIconOrb>

                    <div className="space-y-1">
                      <div
                        className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                          tier.darkCard ? "text-[#34D399]" : "opacity-60"
                        }`}
                      >
                        {tier.eyebrow}
                      </div>
                      <h3 className="text-[21px] font-bold leading-tight tracking-[-0.02em]">
                        <HighlightSweep
                          active={isActive}
                          delay={0.08}
                          color={
                            tier.darkCard
                              ? "rgba(52,211,153,0.22)"
                              : "rgba(70,85,104,0.12)"
                          }
                        >
                          {tier.title}
                        </HighlightSweep>
                      </h3>
                      <p
                        className={`text-[13px] leading-snug ${
                          tier.darkCard ? "text-white/82" : "opacity-75"
                        }`}
                      >
                        {tier.desc}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <FocusBrackets
                      active={isActive}
                      compact
                      accentClass={tier.darkCard ? "border-[#34D399]" : "border-[#465568]"}
                    >
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${
                          tier.darkCard
                            ? "bg-white/14 text-white"
                            : isDark
                              ? "bg-white/10 text-white/80"
                              : "bg-[#F4F4F4] text-[#465568]"
                        }`}
                      >
                        {tier.chip}
                      </span>
                    </FocusBrackets>
                  </div>
                </RackFocusCard>
              </motion.div>
            );
          })}
        </div>

        {/* RIGHT 5 COLS: Shared Morph Signature Block — Badge « Logement Vérifié » */}
        <div className="col-span-5 h-[480px]">
          <RackFocusCard
            layoutId="hi-morph-slate"
            state={isOverview ? "neutral" : isBadgeMatchCut ? "active" : "dimmed"}
            className={`relative flex h-full flex-col items-center justify-center overflow-visible rounded-[28px] border border-white/25 bg-[#465568] px-8 py-9 text-center text-white transition-all ${
              isBadgeMatchCut
                ? "shadow-[0_32px_90px_rgba(15,20,27,0.55)] ring-2 ring-white/55"
                : "shadow-[0_22px_54px_rgba(70,85,104,0.3)]"
            }`}
          >
            <OrbitMicroIcon active={isBadgeMatchCut} position="top-left" delay={0.14}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#10B981] text-white shadow-xl">
                <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>
            <OrbitMicroIcon active={isBadgeMatchCut} position="bottom-right" delay={0.22}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white text-[#465568] shadow-xl">
                <Sparkles className="h-5 w-5" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>

            {/* Strava (video_1 00:10) nested concentric architectural glass frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-4 rounded-[22px] border border-white/14 bg-white/[0.04]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[28px]"
              style={{
                background: isBadgeMatchCut
                  ? "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.22) 0%, rgba(16,185,129,0.16) 36%, transparent 72%)"
                  : "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.14) 0%, transparent 66%)",
              }}
            />

            {/* Shared Morphing Circular Seal (hi-morph-orb flies here and becomes the giant circular seal!) */}
            <MorphIconOrb
              layoutId="hi-morph-orb"
              active={isBadgeMatchCut}
              pulse={isBadgeMatchCut}
              className="relative z-10 h-44 w-44 rounded-full"
            >
              <motion.svg
                viewBox="0 0 180 180"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 h-44 w-44"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="82"
                  fill="rgba(255,255,255,0.96)"
                  stroke="rgba(70,85,104,0.18)"
                  strokeWidth="3"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="70"
                  fill="none"
                  stroke="#465568"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                  strokeDasharray="6 7"
                />
              </motion.svg>

              <div className="relative z-10 flex flex-col items-center justify-center">
                <svg width="78" height="62" viewBox="0 0 78 62" fill="none">
                  <motion.path
                    d="M12 31 L39 10 L66 31"
                    stroke="#465568"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.path
                    d="M25 36 L35 46 L55 26"
                    stroke={isBadgeMatchCut ? "#10B981" : "#465568"}
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </div>
            </MorphIconOrb>

            {/* Badge Headline */}
            <div className="relative z-10 mt-6 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#34D399]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Preuve de Confiance
              </div>

              <h3 className="text-[24px] font-bold leading-tight tracking-[-0.025em]">
                <FocusBrackets active={isBadgeMatchCut} compact accentClass="border-[#34D399]">
                  Badge « Logement Vérifié »
                </FocusBrackets>
              </h3>

              <p className="text-sm font-medium text-white/85">
                Certification physique IoT · <span className="font-bold text-white">HomeInspector</span>
              </p>
            </div>

            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/14 px-3 py-1">
                <Check className="h-3 w-3 text-[#34D399]" strokeWidth={2.5} />
                Capteurs BLE calibrés
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/14 px-3 py-1">
                <Sparkles className="h-3 w-3 text-[#34D399]" strokeWidth={2.2} />
                QR Vérifiable
              </span>
            </div>
          </RackFocusCard>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-current/10 pt-3.5 text-xs opacity-60">
        <span>Double moteur de valeur : rapidité mobile + confiance physique certifiée</span>
        <span className="font-mono text-[11px]">05 / 13</span>
      </div>
    </div>
  );
}
