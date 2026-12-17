"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Check,
  Cpu,
  Database,
  FileCheck2,
  Laptop,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  BlueSelectionHighlight,
  CAMERA_SPRINGS,
  CountUpMetric,
  DepthBackdropGlyph,
  PunchWord,
  FocusBrackets,
  HighlightSweep,
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  OrbitMicroIcon,
  RackFocusCard,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene12RevenusProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

export default function Scene12Revenus({ stop, effectiveTheme }: Scene12RevenusProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isOverview = !target || target === "rev-fanout" || target === "rev-overview";

  const isB2C = target === "rev-b2c";
  const isStd = target === "rev-b2b-std";
  const isIoT = target === "rev-b2b-iot";
  const isEvol = target === "rev-evolution";

  const cardSurface = isDark
    ? "border-white/12 bg-[#171E28]/95 text-white shadow-[0_18px_46px_rgba(0,0,0,0.48)]"
    : "border-[#CCD0D4] bg-white text-[#465568] shadow-[0_14px_34px_rgba(70,85,104,0.08)]";

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-12 py-8 transition-colors duration-500 ${
        isDark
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
              isDark
                ? "border-white/18 bg-white/10 text-white/85"
                : "border-[#CCD0D4] bg-white text-[#636F7F]"
            }`}
          >
            Phase 3 · Finance
          </motion.span>
          <h2 className="mt-2 text-[34px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle
              text="9. Flux de Revenus"
              accentWords={["Revenus"]}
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

      {/* 3D Card Fan-Out Pricing Tier Row (upgraded h-14 w-14 icons matching big pricing numbers) */}
      <div
        className="relative z-10 grid h-[384px] w-full grid-cols-3 gap-6"
        style={{ perspective: "1400px" }}
      >
        {/* OFFER 1: B2C PAY-PER-USE (19 DH) */}
        <motion.div
          initial={{ x: 250, y: 16, rotateY: -20, rotateZ: -5, scale: 0.88, opacity: 0.25 }}
          animate={{ x: 0, y: 0, rotateY: 0, rotateZ: 0, scale: 1, opacity: 1 }}
          transition={{ ...CAMERA_SPRINGS.fanOut, delay: 0.08 }}
          className="h-full"
        >
          <RackFocusCard
            state={isOverview ? "neutral" : isB2C ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border p-6 transition-all ${cardSurface} ${
              isB2C ? "border-[#465568] ring-2 ring-[#465568]/30 shadow-[0_24px_56px_rgba(70,85,104,0.2)]" : ""
            }`}
          >
            <OrbitMicroIcon active={isB2C} position="top-left" delay={0.1}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg">
                <Check className="h-4 w-4" strokeWidth={2.8} />
              </span>
            </OrbitMicroIcon>

            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#465568]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#465568] dark:bg-white/12 dark:text-white/85">
                  B2C Pay-per-use
                </span>
                <DepthBackdropGlyph active={isB2C}>
                  <Smartphone className="h-36 w-36 text-[#465568] dark:text-white" strokeWidth={1.1} />
                </DepthBackdropGlyph>
                <MorphIconOrb
                  layoutId="hi-icon-1"
                  active={isB2C}
                  className="relative z-10 h-14 w-14 rounded-2xl bg-[#465568]/10 text-[#465568] dark:bg-white/12 dark:text-white"
                >
                  <Smartphone className="h-7 w-7" strokeWidth={1.9} />
                </MorphIconOrb>
              </div>

              <div className="mt-4">
                <FocusBrackets active={isB2C} compact accentClass="border-[#10B981]">
                  <PunchWord active={isB2C} className="font-mono text-[46px] font-bold leading-none tracking-[-0.04em]">
                    <CountUpMetric
                      key={isB2C ? "rev19-focus" : "rev19-init"}
                      value={19}
                      active
                      durationMs={620}
                    />
                    <span className="ml-1.5 text-xl font-bold opacity-70">DH</span>
                  </PunchWord>
                </FocusBrackets>
                <div className="mt-1.5 text-xs font-medium opacity-65">par diagnostic à l&apos;acte</div>
              </div>

              <div className="mt-4 space-y-2.5 border-t border-current/10 pt-4 text-[13.5px]">
                <div className="flex items-center gap-2.5 font-semibold text-[#059669] dark:text-[#34D399]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#10B981]/18">
                    <Check className="h-3 w-3" strokeWidth={2.8} />
                  </span>
                  <span>
                    1er diagnostic :{" "}
                    <HighlightSweep active={isB2C} delay={0.1} color="rgba(16,185,129,0.2)">
                      Gratuit
                    </HighlightSweep>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 font-medium opacity-85">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-current/10">
                    <Check className="h-3 w-3" strokeWidth={2.6} />
                  </span>
                  <span>
                    Pack 3 visites : <strong className="font-mono">49 DH</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-current/10 bg-current/[0.04] px-3.5 py-2 text-center text-[11px] font-semibold opacity-75">
              Acquisition massive &amp; sans friction
            </div>
          </RackFocusCard>
        </motion.div>

        {/* OFFER 2: B2B STANDARD (APP) — 149 DH / mois */}
        <motion.div
          initial={{ x: 0, y: 22, rotateY: 0, rotateZ: 0, scale: 0.92, opacity: 0.35 }}
          animate={{ x: 0, y: 0, rotateY: 0, rotateZ: 0, scale: 1, opacity: 1 }}
          transition={{ ...CAMERA_SPRINGS.fanOut, delay: 0.16 }}
          className="h-full"
        >
          <RackFocusCard
            state={isOverview ? "neutral" : isStd ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border p-6 transition-all ${cardSurface} ${
              isStd ? "border-[#465568] ring-2 ring-[#465568]/30 shadow-[0_24px_56px_rgba(70,85,104,0.2)]" : ""
            }`}
          >
            <OrbitMicroIcon active={isStd} position="top-left" delay={0.1}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-600 text-white shadow-lg">
                <Sparkles className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>

            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-sky-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
                  B2B Standard (App)
                </span>
                <DepthBackdropGlyph active={isStd}>
                  <Laptop className="h-36 w-36 text-sky-600 dark:text-sky-300" strokeWidth={1.1} />
                </DepthBackdropGlyph>
                <MorphIconOrb
                  layoutId="hi-icon-2"
                  active={isStd}
                  className="relative z-10 h-14 w-14 rounded-2xl bg-sky-500/15 text-sky-700 dark:text-sky-300"
                >
                  <Laptop className="h-7 w-7" strokeWidth={1.9} />
                </MorphIconOrb>
              </div>

              <div className="mt-4">
                <FocusBrackets active={isStd} compact accentClass="border-[#10B981]">
                  <span className="font-mono text-[46px] font-bold leading-none tracking-[-0.04em]">
                    <CountUpMetric
                      key={isStd ? "rev149-focus" : "rev149-init"}
                      value={149}
                      active
                      durationMs={680}
                    />
                    <span className="ml-1.5 text-xl font-bold opacity-70">DH</span>
                  </span>
                </FocusBrackets>
                <div className="mt-1.5 text-xs font-medium opacity-65">par mois · sans badge</div>
              </div>

              <div className="mt-4 space-y-2.5 border-t border-current/10 pt-4 text-[13.5px]">
                <div className="flex items-center gap-2.5 font-semibold">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-500/18 text-sky-700 dark:text-sky-300">
                    <Check className="h-3 w-3" strokeWidth={2.8} />
                  </span>
                  <span>Pré-diagnostics rapides App</span>
                </div>
                <div className="flex items-center gap-2.5 font-medium opacity-80">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-current/10">
                    <Check className="h-3 w-3" strokeWidth={2.6} />
                  </span>
                  <span>Accès SaaS immédiat en ligne</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-current/10 bg-current/[0.04] px-3.5 py-2 text-center text-[11px] font-semibold opacity-75">
              MRR récurrent 100% logiciel
            </div>
          </RackFocusCard>
        </motion.div>

        {/* OFFER 3: B2B CERTIFIÉ (Shared hi-morph-slate + hi-morph-orb!) */}
        <motion.div
          initial={{ x: -250, y: 16, rotateY: 20, rotateZ: 5, scale: 0.88, opacity: 0.25 }}
          animate={{ x: 0, y: 0, rotateY: 0, rotateZ: 0, scale: 1, opacity: 1 }}
          transition={{ ...CAMERA_SPRINGS.fanOut, delay: 0.24 }}
          className="h-full"
        >
          <RackFocusCard
            layoutId="hi-morph-slate"
            state={isOverview ? "neutral" : isIoT ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border border-white/25 bg-[#465568] p-6 text-white shadow-[0_22px_56px_rgba(70,85,104,0.36)] transition-all ${
              isIoT ? "ring-2 ring-[#34D399]/80 shadow-[0_30px_76px_rgba(70,85,104,0.5)]" : ""
            }`}
          >
            <OrbitMicroIcon active={isIoT} position="top-left" delay={0.1}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#10B981] text-white shadow-lg">
                <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>

            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/22 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#34D399]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  B2B Certifié · IoT
                </span>
                <DepthBackdropGlyph active={isIoT}>
                  <Cpu className="h-36 w-36 text-white" strokeWidth={1.1} />
                </DepthBackdropGlyph>
                <MorphIconOrb
                  layoutId="hi-icon-3"
                  active={isIoT}
                  pulse={isIoT}
                  className="relative z-10 h-14 w-14 rounded-2xl bg-white/16 text-[#34D399]"
                >
                  <Cpu className="h-7 w-7" strokeWidth={1.9} />
                </MorphIconOrb>
              </div>

              <div className="mt-4">
                <FocusBrackets active={isIoT} compact accentClass="border-[#34D399]">
                  <PunchWord active={isIoT} className="font-mono text-[40px] font-bold leading-none tracking-[-0.04em] text-white">
                    <CountUpMetric
                      key={isIoT ? "rev299-focus" : "rev299-init"}
                      value={299}
                      active
                      durationMs={680}
                    />
                    <span className="mx-0.5 text-white/55">–</span>
                    <CountUpMetric
                      key={isIoT ? "rev799-focus" : "rev799-init"}
                      value={799}
                      active
                      durationMs={820}
                    />
                    <span className="ml-1 text-base font-bold text-white/75">DH/m</span>
                  </PunchWord>
                </FocusBrackets>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-0.5 font-mono text-xs font-bold text-[#34D399]">
                  + Boîtier IoT 490 DH
                </div>
              </div>

              <div className="mt-3.5 space-y-2 border-t border-white/15 pt-3.5 text-[13px]">
                <div className="flex items-center justify-between rounded-xl bg-white/[0.08] px-3 py-2">
                  <span className="inline-flex items-center gap-2 font-medium text-white/90">
                    <Building2 className="h-3.5 w-3.5 text-[#34D399]" />
                    Agences
                  </span>
                  <span className="font-mono font-bold text-white">299 DH/m</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/[0.08] px-3 py-2">
                  <span className="inline-flex items-center gap-2 font-medium text-white/90">
                    <Sparkles className="h-3.5 w-3.5 text-[#34D399]" />
                    Promoteurs
                  </span>
                  <span className="font-mono font-bold text-white">799 DH/m</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-black/20 px-3.5 py-2 text-center text-[11px] font-semibold text-[#34D399]">
              Badge « Logement Vérifié » + SAV inclus
            </div>
          </RackFocusCard>
        </motion.div>
      </div>

      {/* Bottom Evolution Banner with video_1 Strava Blue Selection Box + Lollipop Pins */}
      <div className="relative z-10 mx-auto mt-3 flex h-[92px] w-full max-w-[920px] items-center justify-center">
        <RackFocusCard
          state={isOverview ? "neutral" : isEvol ? "active" : "dimmed"}
          className="relative w-full"
        >
          <motion.div
            aria-hidden
            animate={{
              opacity: isEvol ? 1 : 0,
              scale: isEvol ? 1 : 0.94,
            }}
            transition={CAMERA_SPRINGS.whip}
            className="pointer-events-none absolute -inset-2.5 z-30 rounded-2xl border-2 border-[#3B82F6] bg-[#3B82F6]/[0.07] shadow-[0_0_0_4px_rgba(59,130,246,0.16)]"
          >
            <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-[3px] border-2 border-[#3B82F6] bg-white" />
            <span className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-[3px] border-2 border-[#3B82F6] bg-white" />
            <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 rounded-[3px] border-2 border-[#3B82F6] bg-white" />
            <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 rounded-[3px] border-2 border-[#3B82F6] bg-white" />

            <span className="absolute -top-3.5 right-4 rounded-md bg-[#2563EB] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
              Scale · Data Insights
            </span>
          </motion.div>

          <div
            className={`relative z-10 flex items-center justify-between gap-5 rounded-[20px] border px-6 py-3.5 transition-all ${
              isEvol
                ? isDark
                  ? "border-[#3B82F6]/60 bg-[#172133] text-white"
                  : "border-[#3B82F6]/50 bg-white text-[#2B3645] shadow-lg"
                : cardSurface
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB]/14 text-[#2563EB] dark:text-[#60A5FA]">
                <Database className="h-6 w-6" strokeWidth={2} />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#60A5FA]">
                  Évolution (Revenus additionnels)
                </div>
                <p className="mt-0.5 text-[15px] font-bold tracking-tight">
                  Rapports certifiés à la demande &amp;{" "}
                  <BlueSelectionHighlight
                    active={isEvol}
                    delay={0.14}
                    className="text-[#1D4ED8] dark:text-[#93C5FD]"
                  >
                    Data Insights par quartier
                  </BlueSelectionHighlight>
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2563EB]/12 px-3.5 py-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#93C5FD]">
              <FileCheck2 className="h-4 w-4" />
              Monétisation Data
            </span>
          </div>
        </RackFocusCard>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-current/10 pt-2.5 text-xs opacity-60">
        <span>Modèle multi-couches : B2C volume + SaaS B2B récurrent + Data immobilière</span>
        <span className="font-mono text-[11px]">12 / 13</span>
      </div>
    </div>
  );
}
