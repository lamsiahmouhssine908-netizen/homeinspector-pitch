"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  Cpu,
  Megaphone,
  Sparkles,
  TrendingUp,
  Truck,
  Wallet,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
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

interface Scene11CoutsProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

const COST_POSTS = [
  {
    id: "cost-hardware",
    num: "01",
    tag: "FABRICATION",
    title: "Hardware IoT",
    desc: "Composants, assemblage (~230–400 DH/u).",
    chip: "Capteurs + Coque 3D",
    Icon: Cpu,
    iconTone: "bg-[#465568]/12 text-[#465568] dark:bg-white/12 dark:text-white",
    highlight: "rgba(70,85,104,0.14)",
  },
  {
    id: "cost-tech",
    num: "02",
    tag: "PLATEFORME",
    title: "Tech & Infrastructure",
    desc: "Développement, Cloud, maintenance, APIs.",
    chip: "Mobile + IA + Cloud",
    Icon: Cloud,
    iconTone: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
    highlight: "rgba(14,165,233,0.15)",
  },
  {
    id: "cost-croissance",
    num: "03",
    tag: "ACQUISITION",
    title: "Croissance",
    desc: "Publicité digitale B2C, prospection B2B.",
    chip: "Social + Terrain",
    Icon: Megaphone,
    iconTone: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
    highlight: "rgba(245,158,11,0.16)",
  },
  {
    id: "cost-operations",
    num: "04",
    tag: "LOGISTIQUE",
    title: "Opérations",
    desc: "Livraison boîtiers, support client, SAV.",
    chip: "Suivi & Qualité",
    Icon: Truck,
    iconTone: "bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]",
    highlight: "rgba(16,185,129,0.16)",
  },
] as const;

export default function Scene11Couts({ stop, effectiveTheme }: Scene11CoutsProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isOverview = !target || target === "cost-flip" || target === "cost-overview";
  const isUnitFocus = target === "cost-unit";

  const cardSurface = isDark
    ? "border-white/12 bg-[#171E28]/95 text-white shadow-[0_18px_46px_rgba(0,0,0,0.48)]"
    : "border-[#CCD0D4] bg-white text-[#465568] shadow-[0_14px_34px_rgba(70,85,104,0.08)]";

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-12 py-9 transition-colors duration-500 ${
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
          <h2 className="mt-2.5 text-[34px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle
              text="8. Structure de Coûts"
              accentWords={["Coûts"]}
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

      {/* Main 12-Col Layout */}
      <div className="relative z-10 grid h-[472px] grid-cols-12 gap-6">
        {/* LEFT 5 COLS: Hero Unit Economics Card (Shared hi-morph-slate + bold h-14 hi-morph-orb!) */}
        <div className="col-span-5 h-full">
          <RackFocusCard
            layoutId="hi-morph-slate"
            state={isOverview ? "neutral" : isUnitFocus ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border border-white/20 bg-[#465568] p-7 text-white shadow-[0_22px_56px_rgba(70,85,104,0.34)] transition-all ${
              isUnitFocus ? "ring-2 ring-[#34D399]/80 shadow-[0_30px_76px_rgba(70,85,104,0.48)]" : ""
            }`}
          >
            <OrbitMicroIcon active={isUnitFocus} position="top-right" delay={0.12}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#10B981] text-white shadow-xl">
                <TrendingUp className="h-5 w-5" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>

            {/* Strava (video_1 00:10) nested concentric frame inside Unit Economics card */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-3.5 rounded-[20px] border border-white/12 bg-white/[0.03]"
            />
            <DepthBackdropGlyph active={isUnitFocus} className="!-bottom-6 !-right-4">
              <Wallet className="h-44 w-44 text-white" strokeWidth={1.0} />
            </DepthBackdropGlyph>
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <MorphIconOrb
                  layoutId="hi-morph-orb"
                  active={isUnitFocus}
                  pulse={isUnitFocus}
                  className="h-14 w-14 rounded-2xl bg-white/16 text-[#34D399]"
                >
                  <Wallet className="h-7 w-7" strokeWidth={2} />
                </MorphIconOrb>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#34D399]">
                    Coût Unitaire Boîtier IoT
                  </span>
                  <span className="font-mono text-[11px] text-white/65">UNIT ECONOMICS</span>
                </div>
              </div>
            </div>

            {/* Big Animated Counter 230–400 DH/unité */}
            <div className="relative z-10 my-auto py-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">
                Coût de revient estimé
              </div>

              <div className="mt-2 flex items-baseline gap-2">
                <FocusBrackets active={isUnitFocus} compact accentClass="border-[#34D399]">
                  <PunchWord active={isUnitFocus} className="font-mono text-[50px] font-bold leading-none tracking-[-0.04em] text-white">
                    <CountUpMetric
                      key={isUnitFocus ? "c230-focus" : "c230-init"}
                      value={230}
                      active
                      durationMs={680}
                    />
                    <span className="mx-1 text-white/55">–</span>
                    <CountUpMetric
                      key={isUnitFocus ? "c400-focus" : "c400-init"}
                      value={400}
                      active
                      durationMs={820}
                    />
                  </PunchWord>
                </FocusBrackets>
              </div>
              <div className="mt-2 font-mono text-base font-semibold text-[#34D399]">
                DH / unité
              </div>

              {/* Margin comparison bar vs 490 DH */}
              <div className="mt-5 rounded-2xl border border-white/15 bg-black/20 p-4">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-white/80">Prix de vente Boîtier IoT</span>
                  <span className="font-mono text-base font-bold text-white">
                    <CountUpMetric
                      key={isUnitFocus ? "p490-focus" : "p490-init"}
                      value={490}
                      active
                      durationMs={860}
                      suffix=" DH"
                    />
                  </span>
                </div>

                <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-white/14">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: "68%", transformOrigin: "left center" }}
                    className="h-full bg-white/75"
                  />
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: "32%", transformOrigin: "left center" }}
                    className="h-full bg-[#10B981]"
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[11px]">
                  <span className="text-white/65">Coût (~230–400 DH)</span>
                  <span className="font-semibold text-[#34D399]">Marge +90 à +260 DH</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 border-t border-white/15 pt-4 text-sm font-medium text-white/90">
              <HighlightSweep
                active={isUnitFocus || isOverview}
                delay={0.2}
                color="rgba(52,211,153,0.24)"
                className="font-bold text-white"
              >
                Marge immédiate
              </HighlightSweep>{" "}
              face au prix boîtier <span className="font-mono font-bold text-[#34D399]">490 DH</span>.
            </div>
          </RackFocusCard>
        </div>

        {/* RIGHT 7 COLS: 2x2 Grid with Upgraded h-14 w-14 Icons */}
        <div className="col-span-7 grid h-full grid-cols-2 grid-rows-2 gap-[18px]">
          {COST_POSTS.map((post, idx) => {
            const Icon = post.Icon;
            const isActive = target === post.id;
            const state = isOverview ? "neutral" : isActive ? "active" : "dimmed";

            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.1 + idx * 0.07 }}
                className="h-full"
              >
                <RackFocusCard
                  state={state}
                  className={`relative flex h-full flex-col justify-between overflow-visible rounded-[22px] border p-5 transition-all ${cardSurface} ${
                    isActive
                      ? isDark
                        ? "border-[#34D399] ring-2 ring-[#10B981]/45"
                        : "border-[#465568] ring-2 ring-[#465568]/30 shadow-[0_22px_50px_rgba(70,85,104,0.18)]"
                      : ""
                  }`}
                >
                  <OrbitMicroIcon active={isActive} position="top-right" delay={0.1}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg">
                      <Sparkles className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </OrbitMicroIcon>

                  <div>
                    <div className="flex items-start justify-between">
                      <DepthBackdropGlyph active={isActive} className="!-bottom-5 !-right-4">
                        <Icon className="h-28 w-28 text-[#465568] dark:text-white" strokeWidth={1.1} />
                      </DepthBackdropGlyph>
                      {idx === 0 || idx === 1 || idx === 3 ? (
                        <MorphIconOrb
                          layoutId={idx === 0 ? "hi-icon-1" : idx === 1 ? "hi-icon-2" : "hi-icon-3"}
                          active={isActive}
                          className={`relative z-10 h-14 w-14 rounded-2xl ${post.iconTone}`}
                        >
                          <Icon className="h-7 w-7" strokeWidth={2} />
                        </MorphIconOrb>
                      ) : (
                        <motion.div
                          animate={
                            isActive
                              ? { scale: 1.14, rotate: [0, -7, 4, 0] }
                              : { scale: 1, rotate: 0 }
                          }
                          transition={CAMERA_SPRINGS.tactilePop}
                          className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl ${post.iconTone}`}
                        >
                          <Icon className="h-7 w-7" strokeWidth={2} />
                        </motion.div>
                      )}

                      <span className="rounded-full bg-current/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-bold opacity-65">
                        {post.num} · {post.tag}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[20px] font-bold tracking-[-0.02em]">
                      <HighlightSweep active={isActive} delay={0.08} color={post.highlight}>
                        {post.title}
                      </HighlightSweep>
                    </h3>

                    <p className="mt-1.5 text-[13.5px] leading-snug opacity-80">
                      {post.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-current/10 pt-3 text-[11px] font-semibold">
                    <FocusBrackets
                      active={isActive}
                      compact
                      accentClass={isDark ? "border-[#34D399]" : "border-[#465568]"}
                    >
                      <span className="inline-flex items-center gap-1.5 opacity-80">
                        <TrendingUp className="h-3.5 w-3.5 text-[#10B981]" />
                        {post.chip}
                      </span>
                    </FocusBrackets>
                    <Sparkles className="h-3.5 w-3.5 opacity-35" />
                  </div>
                </RackFocusCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-current/10 pt-3.5 text-xs opacity-60">
        <span>Structure légère : le hardware s&apos;autofinance dès la première vente B2B</span>
        <span className="font-mono text-[11px]">11 / 13</span>
      </div>
    </div>
  );
}
