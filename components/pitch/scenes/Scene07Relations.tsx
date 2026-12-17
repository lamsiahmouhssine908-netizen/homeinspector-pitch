"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Laptop,
  ShieldCheck,
  Smartphone,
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

interface Scene07RelationsProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

const RELATION_STEPS = [
  {
    id: "rel-01",
    num: "01",
    title: "B2C · Self-Service",
    desc: "1er essai gratuit. Alertes santé.",
    pill: "Autonomie mobile",
    Icon: Smartphone,
    darkCard: false,
  },
  {
    id: "rel-02",
    num: "02",
    title: "B2B · Standard",
    desc: "Accès immédiat en ligne.",
    pill: "SaaS en 2 minutes",
    Icon: Laptop,
    darkCard: false,
  },
  {
    id: "rel-03",
    num: "03",
    title: "B2B · Certifié IoT",
    desc: "Onboarding, formation IoT, SAV.",
    pill: "Accompagnement dédié",
    Icon: Cpu,
    darkCard: true,
  },
] as const;

export default function Scene07Relations({ stop, effectiveTheme }: Scene07RelationsProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isOverview = !target || target === "rel-intro" || target === "rel-journey";
  const activeIdx = RELATION_STEPS.findIndex((s) => s.id === target);

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-12 py-10 transition-colors duration-500 ${
        isDark
          ? "border-white/12 bg-[#0F141B] text-white"
          : "border-[#CCD0D4]/75 bg-[#F4F4F4] text-[#465568]"
      }`}
    >
      {/* Bolt (video_4 00:04) sculptural curved horizon arc along bottom edge */}
      <motion.svg
        aria-hidden
        viewBox="0 0 1280 220"
        preserveAspectRatio="none"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: isDark ? 0.14 : 0.11 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[180px] w-full"
      >
        <path d="M0,180 Q640,-40 1280,180 L1280,220 L0,220 Z" fill="#10B981" />
      </motion.svg>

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
            Phase 1 · Marché &amp; Valeur
          </motion.span>
          <h2 className="mt-2.5 text-[36px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle
              text="4. Relations Clients"
              accentWords={["Clients"]}
              accentClass="text-[#10B981]"
            />
          </h2>

          <p className="mt-3 text-[18px] font-medium tracking-[-0.01em] opacity-90">
            Acquisition sans risque :{" "}
            <HighlightSweep
              active
              delay={0.28}
              color={isDark ? "rgba(16,185,129,0.24)" : "rgba(16,185,129,0.18)"}
              className="font-bold text-[#059669] dark:text-[#34D399]"
            >
              1er diagnostic gratuit
            </HighlightSweep>{" "}
            dès la première visite.
          </p>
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

      {/* Tactile Stacked Pills Stepper (video_2 ChatGPT) */}
      <div className="relative z-10 flex items-center justify-center gap-2.5">
        {RELATION_STEPS.map((st, idx) => {
          const isCurrent = activeIdx === idx;
          const isDone = activeIdx !== -1 && idx < activeIdx;
          return (
            <motion.div
              key={`pill-${st.id}`}
              animate={{
                y: isCurrent ? -4 : 0,
                scale: isCurrent ? 1.09 : 0.96,
              }}
              transition={CAMERA_SPRINGS.tactilePop}
              className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold shadow-sm transition-colors ${
                isCurrent
                  ? "border-[#465568] bg-[#465568] text-white ring-2 ring-[#10B981]/45"
                  : isDone
                    ? "border-[#10B981]/50 bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]"
                    : isDark
                      ? "border-white/15 bg-white/[0.06] text-white/65"
                      : "border-[#CCD0D4] bg-white text-[#636F7F]"
              }`}
            >
              <span className="font-mono text-[11px] font-bold">{st.num}</span>
              <span>{st.title.split(" · ")[1]}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Connected 3-Step Horizontal Flow: 356 - 58 - 356 - 58 - 356 = 1184px */}
      <div className="relative z-10 flex h-[298px] w-full items-center justify-between">
        {RELATION_STEPS.map((st, idx) => {
          const Icon = st.Icon;
          const isActive = target === st.id;
          const state = isOverview ? "neutral" : isActive ? "active" : "dimmed";
          const arrowLit = activeIdx > idx || target === "rel-journey";

          return (
            <React.Fragment key={st.id}>
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ ...CAMERA_SPRINGS.fanOut, delay: 0.14 + idx * 0.1 }}
                className="h-full w-[356px] shrink-0"
              >
                <RackFocusCard
                  layoutId={st.darkCard ? "hi-morph-slate" : undefined}
                  state={state}
                  className={`relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border p-7 transition-all ${
                    st.darkCard
                      ? `border-white/20 bg-[#465568] text-white shadow-[0_22px_54px_rgba(70,85,104,0.34)] ${
                          isActive ? "ring-2 ring-[#34D399]/75" : ""
                        }`
                      : isDark
                        ? `border-white/12 bg-[#171E28] text-white shadow-[0_18px_44px_rgba(0,0,0,0.45)] ${
                            isActive ? "border-[#10B981]/70 ring-2 ring-[#10B981]/35" : ""
                          }`
                        : `border-[#CCD0D4] bg-white text-[#465568] shadow-[0_16px_38px_rgba(70,85,104,0.08)] ${
                            isActive ? "border-[#465568] ring-2 ring-[#465568]/25" : ""
                          }`
                  }`}
                >
                  <OrbitMicroIcon active={isActive} position="top-left" delay={0.12}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg">
                      <Sparkles className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </OrbitMicroIcon>

                  {/* Top Numeral (KineticLetterWave) + Upgraded h-16 w-16 Icon */}
                  <div className="flex items-start justify-between">
                    <KineticLetterWave
                      text={st.num}
                      active={isActive}
                      flashColor={st.darkCard ? "#34D399" : "#10B981"}
                      settleColor={st.darkCard ? "#FFFFFF" : isDark ? "#FFFFFF" : "#465568"}
                      className="font-mono text-[52px] font-bold leading-none tracking-[-0.04em]"
                    />

                    <DepthBackdropGlyph active={isActive}>
                      <Icon className={`h-36 w-36 ${st.darkCard ? "text-white" : "text-[#465568] dark:text-white"}`} strokeWidth={1.1} />
                    </DepthBackdropGlyph>
                    <MorphIconOrb
                      layoutId={`hi-icon-${idx + 1}`}
                      active={isActive}
                      pulse={isActive && st.darkCard}
                      className={`relative z-10 h-16 w-16 rounded-2xl ${
                        st.darkCard
                          ? "bg-white/16 text-[#34D399]"
                          : "bg-[#465568]/10 text-[#465568] dark:bg-white/12 dark:text-white"
                      }`}
                    >
                      <Icon className="h-8 w-8" strokeWidth={1.9} />
                    </MorphIconOrb>
                  </div>

                  {/* Title & Desc */}
                  <div>
                    <h3 className="text-[22px] font-bold tracking-[-0.025em]">
                      <FocusBrackets
                        active={isActive}
                        compact
                        accentClass={st.darkCard ? "border-[#34D399]" : "border-[#10B981]"}
                      >
                        {st.title}
                      </FocusBrackets>
                    </h3>
                    <p
                      className={`mt-2 text-[15px] leading-snug ${
                        st.darkCard ? "text-white/86" : "opacity-75"
                      }`}
                    >
                      {st.desc}
                    </p>
                  </div>

                  {/* Footer micro badge */}
                  <div className="flex items-center justify-between border-t border-current/12 pt-3.5 text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      {st.id === "rel-01" && <HeartHandshake className="h-4 w-4 text-[#10B981]" />}
                      {st.id === "rel-02" && <Sparkles className="h-4 w-4 text-[#10B981]" />}
                      {st.id === "rel-03" && (
                        <>
                          <GraduationCap className="h-4 w-4 text-[#34D399]" />
                          <ShieldCheck className="h-4 w-4 text-[#34D399]" />
                        </>
                      )}
                      <span className={st.darkCard ? "text-[#34D399]" : "text-[#059669] dark:text-[#34D399]"}>
                        {st.pill}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] opacity-55">
                      ÉTAPE {st.num}
                    </span>
                  </div>
                </RackFocusCard>
              </motion.div>

              {idx < RELATION_STEPS.length - 1 && (
                <div className="flex w-[58px] shrink-0 items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{
                      scale: arrowLit ? 1.18 : 1,
                      x: arrowLit ? [0, 5, 0] : 0,
                      opacity: 1,
                    }}
                    transition={
                      arrowLit
                        ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                        : { ...CAMERA_SPRINGS.tactilePop, delay: 0.25 + idx * 0.1 }
                    }
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                      arrowLit
                        ? "border-[#10B981] bg-[#10B981] text-white shadow-[0_8px_22px_rgba(16,185,129,0.38)]"
                        : isDark
                          ? "border-white/20 bg-[#171E28] text-white/60"
                          : "border-[#CCD0D4] bg-white text-[#465568]"
                    }`}
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={2.3} />
                  </motion.div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-current/10 pt-4 text-xs opacity-60">
        <span>Parcours progressif : rétention naturelle du B2C vers le SaaS + IoT Certifié</span>
        <span className="font-mono text-[11px]">07 / 13</span>
      </div>
    </div>
  );
}
