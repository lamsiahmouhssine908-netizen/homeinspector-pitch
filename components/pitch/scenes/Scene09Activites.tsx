"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Bluetooth,
  Check,
  Cpu,
  Gauge,
  HeartHandshake,
  Megaphone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
  DepthBackdropGlyph,
  FocusBrackets,
  HighlightSweep,
  KineticLetterWave,
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  OrbitMicroIcon,
  RackFocusCard,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene09ActivitesProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

const ACTIVITIES = [
  {
    id: "act-evaluer",
    num: "01",
    tag: "DIAGNOSTIC IA",
    title: "Évaluer les logements",
    desc: "7 critères objectifs, Home Score.",
    bullets: ["Capteurs smartphone", "Vision IA 360°", "Score OMS /100"],
    Icon: Gauge,
    accentBg: "bg-[#465568]/10 text-[#465568] dark:bg-white/12 dark:text-white",
    highlightColor: "rgba(70,85,104,0.12)",
    darkCard: false,
  },
  {
    id: "act-certifier",
    num: "02",
    tag: "CONFIANCE",
    title: "Vérifier & certifier",
    desc: "Attribution Badge « Logement Vérifié ».",
    bullets: ["Audit physique terrain", "Preuve QR infalsifiable", "Différenciation annonces"],
    Icon: ShieldCheck,
    accentBg: "bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]",
    highlightColor: "rgba(16,185,129,0.16)",
    darkCard: false,
  },
  {
    id: "act-iot",
    num: "03",
    tag: "HARDWARE BLE",
    title: "Boîtier IoT Bluetooth",
    desc: "Fabrication, calibration, tests qualité.",
    bullets: ["Assemblage capteurs", "Calibration laboratoire", "Contrôle qualité série"],
    Icon: Cpu,
    accentBg: "bg-white/16 text-[#34D399]",
    highlightColor: "rgba(52,211,153,0.22)",
    darkCard: true,
  },
  {
    id: "act-promouvoir",
    num: "04",
    tag: "CROISSANCE",
    title: "Promouvoir & accompagner",
    desc: "Promotion service, accompagnement clients.",
    bullets: ["Campagnes digitales B2C", "Onboarding agences", "Support & SAV continu"],
    Icon: Megaphone,
    accentBg: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
    highlightColor: "rgba(14,165,233,0.16)",
    darkCard: false,
  },
] as const;

export default function Scene09Activites({ stop, effectiveTheme }: Scene09ActivitesProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isOverview = !target || target === "act-overview" || target === "act-synthesis";
  const activeIdx = ACTIVITIES.findIndex((a) => a.id === target);

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-10 py-10 transition-colors duration-500 ${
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
            Phase 2 · Opérations
          </motion.span>
          <h2 className="mt-2.5 text-[36px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle
              text="6. Activités Clés"
              accentWords={["Activités"]}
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

      {/* Horizontal Tracking Progress Rail */}
      <div className="relative z-10 my-2 flex items-center justify-between px-8">
        <div
          aria-hidden
          className={`absolute left-12 right-12 top-1/2 h-[2px] -translate-y-1/2 rounded-full ${
            isDark ? "bg-white/12" : "bg-[#CCD0D4]"
          }`}
        />
        <motion.div
          aria-hidden
          animate={{
            width:
              activeIdx === -1
                ? "100%"
                : `${(activeIdx / (ACTIVITIES.length - 1)) * 100}%`,
          }}
          transition={CAMERA_SPRINGS.cinematic}
          className="absolute left-12 top-1/2 h-[2px] max-w-[calc(100%-6rem)] -translate-y-1/2 rounded-full bg-[#10B981]"
        />
        {ACTIVITIES.map((act, idx) => {
          const isCurrent = activeIdx === idx;
          const isPassed = activeIdx === -1 || idx <= activeIdx;
          return (
            <div key={`rail-${act.id}`} className="relative z-10 flex items-center gap-2">
              <motion.span
                animate={{ scale: isCurrent ? 1.24 : 1 }}
                transition={CAMERA_SPRINGS.tactilePop}
                className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] font-bold transition-colors ${
                  isCurrent
                    ? "border-[#10B981] bg-[#10B981] text-white shadow-[0_6px_18px_rgba(16,185,129,0.4)]"
                    : isPassed
                      ? "border-[#465568] bg-[#465568] text-white"
                      : isDark
                        ? "border-white/20 bg-[#171E28] text-white/60"
                        : "border-[#CCD0D4] bg-white text-[#636F7F]"
                }`}
              >
                {act.num}
              </motion.span>
            </div>
          );
        })}
      </div>

      {/* 4-Column Horizontal Camera Tracking Strip */}
      <div className="relative z-10 grid h-[410px] w-full grid-cols-4 gap-5">
        {ACTIVITIES.map((act, idx) => {
          const Icon = act.Icon;
          const isActive = target === act.id;
          const state = isOverview ? "neutral" : isActive ? "active" : "dimmed";

          return (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.08 + idx * 0.07 }}
              className="h-full"
            >
              <RackFocusCard
                layoutId={act.darkCard ? "hi-morph-slate" : undefined}
                state={state}
                className={`relative flex h-full flex-col justify-between overflow-visible rounded-[24px] border p-5 transition-all ${
                  act.darkCard
                    ? `border-white/20 bg-[#465568] text-white shadow-[0_20px_48px_rgba(70,85,104,0.34)] ${
                        isActive ? "ring-2 ring-[#34D399]/75" : ""
                      }`
                    : isDark
                      ? `border-white/12 bg-[#171E28] text-white shadow-[0_18px_42px_rgba(0,0,0,0.45)] ${
                          isActive ? "border-[#10B981]/75 ring-2 ring-[#10B981]/35" : ""
                        }`
                      : `border-[#CCD0D4] bg-white text-[#465568] shadow-[0_14px_34px_rgba(70,85,104,0.08)] ${
                          isActive ? "border-[#465568] ring-2 ring-[#465568]/25" : ""
                        }`
                }`}
              >
                <OrbitMicroIcon active={isActive} position="top-right" delay={0.1}>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg">
                    <Check className="h-4 w-4" strokeWidth={2.8} />
                  </span>
                </OrbitMicroIcon>

                <div>
                  <div className="flex items-start justify-between">
                    <DepthBackdropGlyph active={isActive}>
                      <Icon className={`h-32 w-32 ${act.darkCard ? "text-white" : "text-[#465568] dark:text-white"}`} strokeWidth={1.1} />
                    </DepthBackdropGlyph>
                    {idx < 3 ? (
                      <MorphIconOrb
                        layoutId={`hi-icon-${idx + 1}`}
                        active={isActive}
                        pulse={isActive && act.darkCard}
                        className={`relative z-10 h-16 w-16 rounded-2xl ${act.accentBg}`}
                      >
                        <Icon className="h-8 w-8" strokeWidth={1.9} />
                      </MorphIconOrb>
                    ) : (
                      <motion.div
                        animate={
                          isActive
                            ? { scale: 1.14, rotate: [0, -7, 4, 0] }
                            : { scale: 1, rotate: 0 }
                        }
                        transition={CAMERA_SPRINGS.tactilePop}
                        className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl ${act.accentBg}`}
                      >
                        <Icon className="h-8 w-8" strokeWidth={1.9} />
                      </motion.div>
                    )}

                    <KineticLetterWave
                      text={act.num}
                      active={isActive}
                      flashColor={act.darkCard ? "#34D399" : "#10B981"}
                      settleColor={act.darkCard ? "rgba(255,255,255,0.45)" : isDark ? "rgba(255,255,255,0.3)" : "rgba(70,85,104,0.28)"}
                      className="font-mono text-[28px] font-bold leading-none"
                    />
                  </div>

                  <div
                    className={`mt-4 text-[10px] font-bold uppercase tracking-[0.18em] ${
                      act.darkCard ? "text-[#34D399]" : "opacity-60"
                    }`}
                  >
                    {act.tag}
                  </div>

                  <h3 className="mt-1.5 text-[19px] font-bold leading-tight tracking-[-0.025em]">
                    <HighlightSweep active={isActive} delay={0.08} color={act.highlightColor}>
                      {act.title}
                    </HighlightSweep>
                  </h3>

                  <p
                    className={`mt-2 text-[13px] leading-snug ${
                      act.darkCard ? "text-white/86" : "opacity-80"
                    }`}
                  >
                    {act.desc}
                  </p>
                </div>

                <div className="space-y-2 border-t border-current/12 pt-3.5">
                  {act.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-2 text-[11.5px] font-medium">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                          isActive
                            ? "bg-[#10B981] text-white"
                            : act.darkCard
                              ? "bg-white/16 text-[#34D399]"
                              : "bg-[#465568]/10 text-[#465568] dark:bg-white/12 dark:text-white/80"
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={2.8} />
                      </span>
                      <span className={act.darkCard ? "text-white/90" : "opacity-85"}>{b}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 text-[10px] font-semibold">
                  <FocusBrackets
                    active={isActive}
                    compact
                    accentClass={act.darkCard ? "border-[#34D399]" : "border-[#10B981]"}
                  >
                    <span className="inline-flex items-center gap-1 opacity-75">
                      {act.id === "act-iot" ? (
                        <Bluetooth className="h-3.5 w-3.5 text-[#34D399]" />
                      ) : act.id === "act-promouvoir" ? (
                        <HeartHandshake className="h-3.5 w-3.5 text-[#10B981]" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
                      )}
                      Flux continu
                    </span>
                  </FocusBrackets>
                  <span className="font-mono opacity-50">{act.num}/04</span>
                </div>
              </RackFocusCard>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-current/10 pt-3.5 text-xs opacity-60">
        <span>Chaîne opérationnelle intégrée : de la mesure terrain à la certification durable</span>
        <span className="font-mono text-[11px]">09 / 13</span>
      </div>
    </div>
  );
}
