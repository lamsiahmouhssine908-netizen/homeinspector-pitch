"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CloudSun,
  Cpu,
  CreditCard,
  Megaphone,
  Sparkles,
  Truck,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
  FocusBrackets,
  HighlightSweep,
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  OrbitMicroIcon,
  RackFocusCard,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene10PartenairesProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

const PARTNERS = [
  {
    id: "part-data",
    pos: "top",
    title: "Fournisseurs de données",
    desc: "Météo, qualité de l'air, cartes.",
    tag: "APIs Temps Réel",
    Icon: CloudSun,
    iconTone: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
    style: { left: 392, top: 14, width: 416, height: 116 },
    line: { x1: 600, y1: 172, x2: 600, y2: 130 },
  },
  {
    id: "part-cmi",
    pos: "right",
    title: "Paiement & Livraison",
    desc: "Paiement CMI, sociétés de livraison.",
    tag: "CMI & Logistique",
    Icon: CreditCard,
    iconTone: "bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]",
    style: { left: 786, top: 201, width: 356, height: 130 },
    line: { x1: 694, y1: 266, x2: 786, y2: 266 },
  },
  {
    id: "part-promo",
    pos: "bottom",
    title: "Promotion",
    desc: "Créateurs de contenu, associations étudiantes.",
    tag: "Communauté & Campus",
    Icon: Megaphone,
    iconTone: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
    style: { left: 374, top: 402, width: 452, height: 116 },
    line: { x1: 600, y1: 360, x2: 600, y2: 402 },
  },
  {
    id: "part-elec",
    pos: "left",
    title: "Électronique & 3D",
    desc: "Capteurs, coques boîtier IoT.",
    tag: "Hardware & Impression 3D",
    Icon: Cpu,
    iconTone: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
    style: { left: 58, top: 201, width: 356, height: 130 },
    line: { x1: 506, y1: 266, x2: 414, y2: 266 },
  },
] as const;

export default function Scene10Partenaires({ stop, effectiveTheme }: Scene10PartenairesProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isHubReveal = !target || target === "part-hub";
  const isEcosystemReturn = target === "part-ecosystem";
  const isPartnerFocused = Boolean(target && !isHubReveal && !isEcosystemReturn);

  const cardSurface = isDark
    ? "border-white/14 bg-[#171E28]/95 text-white shadow-[0_18px_46px_rgba(0,0,0,0.48)]"
    : "border-[#CCD0D4] bg-white text-[#465568] shadow-[0_14px_34px_rgba(70,85,104,0.09)]";

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-10 py-8 transition-colors duration-500 ${
        isDark
          ? "border-white/12 bg-[#0F141B] text-white"
          : "border-[#CCD0D4]/75 bg-[#F4F4F4] text-[#465568]"
      }`}
    >
      {/* Top Header */}
      <div className="relative z-10 flex h-[76px] shrink-0 items-start justify-between">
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
            Phase 2 · Opérations
          </motion.span>
          <h2 className="mt-2 text-[34px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle
              text="7. Partenaires Clés"
              accentWords={["Partenaires"]}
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

      {/* Hub & 4-Node Orbital Ecosystem Canvas */}
      <div className="relative z-10 h-[532px] w-[1200px] shrink-0">
        <svg
          viewBox="0 0 1200 532"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <circle
            cx="600"
            cy="266"
            r="174"
            fill="none"
            stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(70,85,104,0.12)"}
            strokeWidth="1.5"
            strokeDasharray="4 8"
          />

          {PARTNERS.map((p, idx) => {
            const lit = target === p.id || isEcosystemReturn;
            return (
              <g key={`spoke-${p.id}`}>
                <motion.line
                  x1={p.line.x1}
                  y1={p.line.y1}
                  x2={p.line.x2}
                  y2={p.line.y2}
                  stroke={
                    lit
                      ? "#10B981"
                      : isDark
                        ? "rgba(255,255,255,0.28)"
                        : "rgba(70,85,104,0.42)"
                  }
                  strokeWidth={lit ? 3.5 : 2.5}
                  strokeLinecap="round"
                  strokeDasharray="3 9"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.22 + idx * 0.08 }}
                />
                <motion.circle
                  r={lit ? 4.5 : 3}
                  fill={lit ? "#10B981" : "#465568"}
                  initial={{ cx: p.line.x1, cy: p.line.y1, opacity: 0 }}
                  animate={{
                    cx: [p.line.x1, p.line.x2],
                    cy: [p.line.y1, p.line.y2],
                    opacity: lit ? [0.2, 1, 0.2] : 0.45,
                  }}
                  transition={{
                    duration: lit ? 1.35 : 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </g>
            );
          })}
        </svg>

        {/* CENTER HUB — Shared hi-morph-slate + hi-morph-orb! */}
        <motion.div
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={CAMERA_SPRINGS.tactilePop}
          style={{ left: 506, top: 172, width: 188, height: 188 }}
          className="absolute z-20"
        >
          <RackFocusCard
            layoutId="hi-morph-slate"
            state={isPartnerFocused ? "dimmed" : "active"}
            className={`relative flex h-full w-full flex-col items-center justify-center rounded-[42px] border border-white/25 bg-[#465568] px-5 text-center text-white shadow-[0_26px_68px_rgba(70,85,104,0.42)] ${
              isHubReveal || isEcosystemReturn ? "ring-2 ring-[#34D399]/75" : ""
            }`}
          >
            <MorphIconOrb
              layoutId="hi-morph-orb"
              active={isHubReveal || isEcosystemReturn}
              pulse={isHubReveal || isEcosystemReturn}
              className="h-14 w-14 rounded-2xl bg-white/14"
            >
              <HomeInspectorLogo variant="mark" tone="light" className="h-7 w-auto" priority />
            </MorphIconOrb>
            <div className="mt-3">
              <HomeInspectorLogo variant="wordmark" tone="light" className="h-[17px] w-auto" priority />
            </div>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/14 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#34D399]">
              <Sparkles className="h-2.5 w-2.5" />
              Hub Central
            </span>
          </RackFocusCard>
        </motion.div>

        {/* 4 PARTNER NODES */}
        {PARTNERS.map((p, idx) => {
          const Icon = p.Icon;
          const isActive = target === p.id;
          const state = isEcosystemReturn
            ? "neutral"
            : isHubReveal
              ? "dimmed"
              : isActive
                ? "active"
                : "dimmed";

          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...CAMERA_SPRINGS.fanOut, delay: 0.2 + idx * 0.08 }}
              style={p.style}
              className="absolute z-20"
            >
              <RackFocusCard
                state={state}
                className={`relative flex h-full w-full items-center gap-4 overflow-visible rounded-[22px] border px-5 py-4 transition-all ${cardSurface} ${
                  isActive
                    ? isDark
                      ? "border-[#34D399] ring-2 ring-[#10B981]/45 shadow-[0_24px_56px_rgba(0,0,0,0.65)]"
                      : "border-[#465568] ring-2 ring-[#465568]/30 shadow-[0_24px_56px_rgba(70,85,104,0.22)]"
                    : ""
                }`}
              >
                <OrbitMicroIcon active={isActive} position="top-right" delay={0.1}>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg">
                    <Sparkles className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                </OrbitMicroIcon>

                {idx === 0 || idx === 1 || idx === 3 ? (
                  <MorphIconOrb
                    layoutId={idx === 0 ? "hi-icon-1" : idx === 1 ? "hi-icon-2" : "hi-icon-3"}
                    active={isActive}
                    className={`h-14 w-14 rounded-2xl ${p.iconTone}`}
                  >
                    <Icon className="h-7 w-7" strokeWidth={2} />
                  </MorphIconOrb>
                ) : (
                  <motion.div
                    animate={
                      isActive
                        ? { scale: 1.14, rotate: [0, -8, 4, 0] }
                        : { scale: 1, rotate: 0 }
                    }
                    transition={CAMERA_SPRINGS.tactilePop}
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${p.iconTone}`}
                  >
                    <Icon className="h-7 w-7" strokeWidth={2} />
                  </motion.div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-55">
                      {p.tag}
                    </span>
                    {p.id === "part-cmi" && (
                      <Truck className="h-4 w-4 shrink-0 text-[#10B981]" />
                    )}
                  </div>
                  <h3 className="mt-0.5 text-[17px] font-bold leading-tight tracking-[-0.02em]">
                    <FocusBrackets
                      active={isActive}
                      compact
                      accentClass={isDark ? "border-[#34D399]" : "border-[#465568]"}
                    >
                      {p.title}
                    </FocusBrackets>
                  </h3>
                  <p className="mt-1 text-[13px] leading-snug opacity-80">
                    {p.id === "part-cmi" ? (
                      <>
                        Paiement{" "}
                        <HighlightSweep
                          active={isActive}
                          delay={0.1}
                          color="rgba(16,185,129,0.2)"
                          className="font-bold"
                        >
                          CMI
                        </HighlightSweep>
                        , sociétés de livraison.
                      </>
                    ) : (
                      p.desc
                    )}
                  </p>
                </div>
              </RackFocusCard>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-current/10 pt-3 text-xs opacity-60">
        <span>Écosystème local marocain : Data, Paiement CMI, Hardware 3D &amp; Campus</span>
        <span className="font-mono text-[11px]">10 / 13</span>
      </div>
    </div>
  );
}
