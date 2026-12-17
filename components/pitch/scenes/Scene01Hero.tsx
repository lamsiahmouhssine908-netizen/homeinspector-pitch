"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Cpu, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  BlueSelectionHighlight,
  CAMERA_SPRINGS,
  DepthBackdropGlyph,
  FocusBrackets,
  KineticLetterWave,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  OrbitMicroIcon,
  WordmarkWipe,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene01HeroProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

export default function Scene01Hero({ stop, effectiveTheme }: Scene01HeroProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const isPromiseFocus = stop.stopIndex >= 1;

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-14 py-11 transition-colors duration-500 ${
        isDark
          ? "border-white/12 bg-[#0F141B] text-white"
          : "border-[#CCD0D4]/75 bg-[#F4F4F4] text-[#465568]"
      }`}
    >
      {/* Subtle architectural corner glow & hairline frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #465568 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-6 rounded-[20px] border ${
          isDark ? "border-white/[0.06]" : "border-[#465568]/[0.08]"
        }`}
      />

      {/* 1. Top Swiss Metadata Header (Shared hi-morph-phase pill) */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.span
            layoutId="hi-morph-phase"
            transition={MORPH_LAYOUT_SPRING}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
              isDark
                ? "border-white/20 bg-white/10 text-white"
                : "border-[#CCD0D4] bg-white text-[#465568] shadow-xs"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            SparkX Hackathon
          </motion.span>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium ${
              isDark ? "text-white/65" : "text-[#636F7F]"
            }`}
          >
            <MapPin className="h-4 w-4" />
            FS Ben M&apos;Sick
          </span>
        </div>

        <div
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium ${
            isDark
              ? "border-white/15 bg-white/[0.06] text-white/80"
              : "border-[#CCD0D4] bg-white/85 text-[#465568]"
          }`}
        >
          <Calendar className="h-3.5 w-3.5 opacity-75" />
          <span>17.11.2026</span>
        </div>
      </div>

      {/* 2. Center Brand Morph Hub (hi-morph-orb from Totem -> Brand Squircle + hi-morph-logo) */}
      <div className="relative z-10 mx-auto flex max-w-[920px] flex-col items-center text-center">
        {/* Shared Morphing Brand Squircle (video_2 ChatGPT / video_4 Bolt emblem pop) */}
        <div className="relative mb-6">
          <OrbitMicroIcon active position="top-left" delay={0.34}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CCD0D4] bg-white text-[#10B981] shadow-md dark:border-white/20 dark:bg-[#171E28]">
              <Sparkles className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </OrbitMicroIcon>
          <OrbitMicroIcon active position="bottom-right" delay={0.42}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CCD0D4] bg-white text-[#465568] shadow-md dark:border-white/20 dark:bg-[#171E28] dark:text-white">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </OrbitMicroIcon>

          <MorphIconOrb
            layoutId="hi-morph-orb"
            active={!isPromiseFocus}
            pulse={!isPromiseFocus}
            className="h-20 w-20 rounded-[24px] border border-white/25 bg-[#465568] shadow-[0_22px_54px_rgba(70,85,104,0.34)]"
          >
            <HomeInspectorLogo variant="mark" tone="light" className="h-10 w-auto" priority />
          </MorphIconOrb>
        </div>

        {/* Official High-Res HomeInspector Wordmark Lockup */}
        <motion.div layoutId="hi-morph-logo" transition={MORPH_LAYOUT_SPRING}>
          <WordmarkWipe delay={0.18}>
            <div className="py-1.5">
              <h1 className="sr-only">HomeInspector</h1>
              <HomeInspectorLogo
                variant="wordmark"
                tone={isDark ? "light" : "dark"}
                className="h-[64px] w-auto drop-shadow-[0_10px_28px_rgba(70,85,104,0.12)]"
                priority
              />
            </div>
          </WordmarkWipe>
        </motion.div>

        {/* Animated architectural divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.62, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`my-6 h-[2px] w-24 rounded-full ${
            isDark ? "bg-white/25" : "bg-[#465568]/25"
          }`}
        />

        {/* Exact PDF tagline + video_1 Strava Blue Selection Highlight on "avant de signer" */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.34 }}
          className="max-w-[780px] text-[28px] font-medium leading-[1.38] tracking-[-0.02em]"
        >
          Le laboratoire virtuel de poche pour évaluer un logement{" "}
          <BlueSelectionHighlight
            active
            delay={0.54}
            className="font-bold text-[#1D4ED8] dark:text-[#93C5FD]"
          >
            avant de signer
          </BlueSelectionHighlight>
        </motion.p>

        {/* Horizon Maroc 2030 signature badge with FocusBrackets & Letter Wave */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.48 }}
          className="mt-7"
        >
          <FocusBrackets
            active={isPromiseFocus}
            accentClass={isDark ? "border-[#10B981]" : "border-[#465568]"}
          >
            <motion.span
              layoutId="hi-morph-slate"
              transition={MORPH_LAYOUT_SPRING}
              className={`inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] ${
                isDark
                  ? "bg-white text-[#0F141B]"
                  : "bg-[#465568] text-white shadow-[0_14px_32px_rgba(70,85,104,0.26)]"
              }`}
            >
              <KineticLetterWave
                text="Horizon Maroc 2030"
                active={isPromiseFocus}
                flashColor="#34D399"
                settleColor={isDark ? "#0F141B" : "#FFFFFF"}
              />
            </motion.span>
          </FocusBrackets>
        </motion.div>
      </div>

      {/* Sculptural oversized background icon (Bolt depth layering) */}
      <DepthBackdropGlyph active={isPromiseFocus} className="!-bottom-10 !-right-6">
        <ShieldCheck className="h-56 w-56 text-[#465568] dark:text-white" strokeWidth={1.1} />
      </DepthBackdropGlyph>

      {/* 3. Bottom Morphing Icon Pillars (hi-icon-1 / 2 / 3 fly directly into Slide 2!) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: isPromiseFocus ? 0.52 : 1, y: 0 }}
        transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.54 }}
        className="relative z-10 flex items-center justify-between border-t border-current/10 pt-4 text-xs"
      >
        <div className="flex items-center gap-5 font-semibold">
          <div className="inline-flex items-center gap-2.5">
            <MorphIconOrb
              layoutId="hi-icon-1"
              className="h-9 w-9 rounded-xl bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]"
            >
              <Sparkles className="h-4 w-4" strokeWidth={2.2} />
            </MorphIconOrb>
            <span>7 Critères Objectifs &amp; IA</span>
          </div>
          <div className="inline-flex items-center gap-2.5">
            <MorphIconOrb
              layoutId="hi-icon-2"
              className="h-9 w-9 rounded-xl bg-[#465568]/12 text-[#465568] dark:bg-white/12 dark:text-white"
            >
              <Cpu className="h-4 w-4" strokeWidth={2.2} />
            </MorphIconOrb>
            <span>Smartphone B2C + Boîtier IoT BLE B2B</span>
          </div>
          <div className="inline-flex items-center gap-2.5">
            <MorphIconOrb
              layoutId="hi-icon-3"
              className="h-9 w-9 rounded-xl bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]"
            >
              <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
            </MorphIconOrb>
            <span>Badge « Logement Vérifié »</span>
          </div>
        </div>

        <span className="font-mono text-[11px] opacity-55">01 / 13</span>
      </motion.div>
    </div>
  );
}
