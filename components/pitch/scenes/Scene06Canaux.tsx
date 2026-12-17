"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  Globe,
  Megaphone,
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
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  OrbitMicroIcon,
  RackFocusCard,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene06CanauxProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

const CAPSULE_TAGS = [
  { id: "cap-app", label: "App iOS & Android", target: "ch-digital", highlight: false },
  { id: "cap-social", label: "TikTok · IG · FB · LinkedIn", target: "ch-digital", highlight: true },
  { id: "cap-b2b", label: "Démos Terrain B2B", target: "ch-prospection", highlight: false },
  { id: "cap-portals", label: "Portails Immobiliers", target: "ch-portails", highlight: false },
] as const;

function SocialBadge({
  name,
  highlight = false,
  svg,
}: {
  name: string;
  highlight?: boolean;
  svg: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
        highlight
          ? "border-[#465568] bg-[#465568] text-white shadow-sm"
          : "border-[#E4E7EC] bg-[#F9FAFC] text-[#465568] dark:border-white/12 dark:bg-white/[0.06] dark:text-white/85"
      }`}
    >
      <span className="flex h-3.5 w-3.5 items-center justify-center">{svg}</span>
      <span>{name}</span>
    </span>
  );
}

export default function Scene06Canaux({ stop, effectiveTheme }: Scene06CanauxProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isOverview = !target || target === "ch-overview" || target === "ch-expand";

  const isDigital = target === "ch-digital";
  const isProspection = target === "ch-prospection";
  const isPortails = target === "ch-portails";

  const cardSurface = isDark
    ? "border-white/12 bg-[#171E28] text-white shadow-[0_18px_46px_rgba(0,0,0,0.45)]"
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
            Phase 1 · Marché &amp; Valeur
          </motion.span>
          <h2 className="mt-2.5 text-[34px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle
              text="3. Canaux de Distribution"
              accentWords={["Distribution"]}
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

      {/* Signature video_3: Stretching Capsule Bar with shared hi-morph-orb */}
      <div className="relative z-10 mx-auto my-2 flex w-full justify-center">
        <motion.div
          initial={{ scaleX: 0.22, opacity: 0.4 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ ...CAMERA_SPRINGS.whip, delay: 0.06 }}
          className={`flex items-center gap-2 rounded-full border p-1.5 shadow-[0_12px_32px_rgba(70,85,104,0.12)] ${
            isDark
              ? "border-white/18 bg-[#171E28]"
              : "border-[#CCD0D4] bg-white"
          }`}
        >
          <MorphIconOrb
            layoutId="hi-morph-orb"
            active={isOverview}
            className="h-9 w-9 rounded-full bg-[#465568] text-white shadow-sm"
          >
            <Megaphone className="h-4 w-4" strokeWidth={2.1} />
          </MorphIconOrb>
          <span className="hidden items-center gap-1 border-r border-current/15 pr-3 pl-1 font-mono text-xs font-semibold opacity-75 sm:inline-flex">
            <span>HomeInspector</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              className="inline-block h-3.5 w-[2px] rounded-full bg-[#10B981]"
            />
          </span>
          {CAPSULE_TAGS.map((cap, idx) => {
            const active = target === cap.target;
            return (
              <motion.span
                key={cap.id}
                initial={{ opacity: 0, x: -12, scale: 0.85 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ ...CAMERA_SPRINGS.tactilePop, delay: 0.2 + idx * 0.075 }}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#465568] text-white shadow-sm"
                    : cap.highlight && isOverview
                      ? "bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]"
                      : isDark
                        ? "bg-white/[0.06] text-white/80"
                        : "bg-[#F4F4F4] text-[#465568]"
                }`}
              >
                {cap.label}
              </motion.span>
            );
          })}
        </motion.div>
      </div>

      {/* Main 3 Pillar Cards (generous h-16 w-16 icons) */}
      <div className="relative z-10 grid h-[360px] grid-cols-3 gap-6">
        {/* PILLAR 1: Digital B2C */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.24 }}
          className="h-full"
        >
          <RackFocusCard
            state={isOverview ? "neutral" : isDigital ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[24px] border p-6 transition-all ${cardSurface} ${
              isDigital ? "border-[#465568] ring-2 ring-[#465568]/25 dark:border-[#10B981]/70" : ""
            }`}
          >
            <OrbitMicroIcon active={isDigital} position="top-right" delay={0.12}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg">
                <Sparkles className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>

            <div>
              <div className="flex items-center justify-between">
                <DepthBackdropGlyph active={isDigital}>
                  <Smartphone className="h-36 w-36 text-[#465568] dark:text-white" strokeWidth={1.1} />
                </DepthBackdropGlyph>
                <MorphIconOrb
                  layoutId="hi-icon-1"
                  active={isDigital}
                  className="relative z-10 h-16 w-16 rounded-2xl bg-[#465568]/10 text-[#465568] dark:bg-white/12 dark:text-white"
                >
                  <Smartphone className="h-8 w-8" strokeWidth={1.9} />
                </MorphIconOrb>
                <span className="rounded-full bg-[#465568]/10 px-2.5 py-1 font-mono text-[10px] font-bold text-[#465568] dark:bg-white/10 dark:text-white/80">
                  01 · B2C
                </span>
              </div>

              <h3 className="mt-4 text-[23px] font-bold tracking-[-0.025em]">
                <HighlightSweep active={isDigital} delay={0.08} color="rgba(70,85,104,0.12)">
                  Digital B2C
                </HighlightSweep>
              </h3>

              <div className="mt-2.5 space-y-1.5 text-[14px] leading-snug opacity-80">
                <p>App mobile iOS &amp; Android.</p>
                <p>
                  TikTok, Instagram, Facebook &amp;{" "}
                  <FocusBrackets active={isDigital} compact accentClass="border-[#10B981]">
                    <span className="font-bold text-[#465568] dark:text-white">LinkedIn</span>
                  </FocusBrackets>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-current/10 pt-3.5">
              <SocialBadge
                name="TikTok"
                svg={
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.01-2.76V9.4a6.34 6.34 0 1 0 5.46 6.27V8.76a8.24 8.24 0 0 0 4.77 1.52V6.84a4.82 4.82 0 0 1-1-.15z" />
                  </svg>
                }
              />
              <SocialBadge
                name="Instagram"
                svg={
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2.1">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                }
              />
              <SocialBadge
                name="Facebook"
                svg={
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14-2.71 0-4.64 1.66-4.64 4.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                }
              />
              <SocialBadge
                name="LinkedIn"
                highlight={isDigital}
                svg={
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                    <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 19.5h-3.37v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96v5.7H9.67V8.5h3.24v1.5h.05c.45-.85 1.55-1.75 3.19-1.75 3.41 0 4.04 2.24 4.04 5.16v6.09z" />
                  </svg>
                }
              />
            </div>
          </RackFocusCard>
        </motion.div>

        {/* PILLAR 2: Prospection B2B */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.32 }}
          className="h-full"
        >
          <RackFocusCard
            state={isOverview ? "neutral" : isProspection ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[24px] border p-6 transition-all ${cardSurface} ${
              isProspection ? "border-[#465568] ring-2 ring-[#465568]/25 dark:border-[#10B981]/70" : ""
            }`}
          >
            <OrbitMicroIcon active={isProspection} position="top-right" delay={0.12}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-600 text-white shadow-lg">
                <Building2 className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>

            <div>
              <div className="flex items-center justify-between">
                <DepthBackdropGlyph active={isProspection}>
                  <Briefcase className="h-36 w-36 text-[#465568] dark:text-white" strokeWidth={1.1} />
                </DepthBackdropGlyph>
                <MorphIconOrb
                  layoutId="hi-icon-2"
                  active={isProspection}
                  className="relative z-10 h-16 w-16 rounded-2xl bg-sky-500/15 text-sky-700 dark:text-sky-300"
                >
                  <Briefcase className="h-8 w-8" strokeWidth={1.9} />
                </MorphIconOrb>
                <span className="rounded-full bg-[#465568]/10 px-2.5 py-1 font-mono text-[10px] font-bold text-[#465568] dark:bg-white/10 dark:text-white/80">
                  02 · B2B
                </span>
              </div>

              <h3 className="mt-4 text-[23px] font-bold tracking-[-0.025em]">
                <HighlightSweep active={isProspection} delay={0.08} color="rgba(14,165,233,0.16)">
                  Prospection B2B
                </HighlightSweep>
              </h3>

              <div className="mt-2.5 space-y-1.5 text-[14px] leading-snug opacity-80">
                <p>Approche directe agences.</p>
                <p>Démos terrain promoteurs.</p>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-current/10 pt-3.5">
              <FocusBrackets active={isProspection} compact accentClass="border-[#465568]">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <Building2 className="h-3.5 w-3.5 text-[#10B981]" />
                  Agences &amp; Promoteurs Pilotes
                </span>
              </FocusBrackets>
            </div>
          </RackFocusCard>
        </motion.div>

        {/* PILLAR 3: Portails Immobiliers (Shared hi-morph-slate) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.4 }}
          className="h-full"
        >
          <RackFocusCard
            layoutId="hi-morph-slate"
            state={isOverview ? "neutral" : isPortails ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[24px] border p-6 transition-all ${
              isPortails
                ? "border-white/30 bg-[#465568] text-white shadow-[0_24px_56px_rgba(70,85,104,0.38)] ring-2 ring-[#34D399]/75"
                : `${cardSurface}`
            }`}
          >
            <OrbitMicroIcon active={isPortails} position="top-right" delay={0.12}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg">
                <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>

            <div>
              <div className="flex items-center justify-between">
                <DepthBackdropGlyph active={isPortails}>
                  <Globe className={`h-36 w-36 ${isPortails ? "text-white" : "text-[#465568] dark:text-white"}`} strokeWidth={1.1} />
                </DepthBackdropGlyph>
                <MorphIconOrb
                  layoutId="hi-icon-3"
                  active={isPortails}
                  pulse={isPortails}
                  className={`relative z-10 h-16 w-16 rounded-2xl ${
                    isPortails
                      ? "bg-white/18 text-white"
                      : "bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]"
                  }`}
                >
                  <Globe className="h-8 w-8" strokeWidth={1.9} />
                </MorphIconOrb>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold ${
                    isPortails
                      ? "bg-white/16 text-white"
                      : "bg-[#465568]/10 text-[#465568] dark:bg-white/10 dark:text-white/80"
                  }`}
                >
                  03 · ÉCOSYSTÈME
                </span>
              </div>

              <h3 className="mt-4 text-[23px] font-bold tracking-[-0.025em]">
                <HighlightSweep
                  active={isPortails}
                  delay={0.08}
                  color={isPortails ? "rgba(52,211,153,0.22)" : "rgba(16,185,129,0.16)"}
                >
                  Portails Immobiliers
                </HighlightSweep>
              </h3>

              <div className={`mt-2.5 space-y-1.5 text-[14px] leading-snug ${isPortails ? "text-white/86" : "opacity-80"}`}>
                <p>Intégration annonces partenaires.</p>
                <p>Visibilité Badge « Logement Vérifié ».</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-current/15 pt-3.5">
              <FocusBrackets active={isPortails} compact accentClass="border-[#34D399]">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <ShieldCheck className={`h-3.5 w-3.5 ${isPortails ? "text-[#34D399]" : "text-[#10B981]"}`} />
                  Badge « Logement Vérifié »
                </span>
              </FocusBrackets>
              <Sparkles className={`h-4 w-4 ${isPortails ? "text-[#34D399]" : "opacity-40"}`} />
            </div>
          </RackFocusCard>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-current/10 pt-3.5 text-xs opacity-60">
        <span>Effet réseau : la visibilité du Badge sur les portails accélère la demande B2B</span>
        <span className="font-mono text-[11px]">06 / 13</span>
      </div>
    </div>
  );
}
