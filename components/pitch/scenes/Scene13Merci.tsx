"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Cpu, MapPin, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
  FocusBrackets,
  KineticLetterWave,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  WordmarkWipe,
} from "../motion";
import type { CameraStop } from "../types";

interface Scene13MerciProps {
  stop: CameraStop;
  onRestart?: () => void;
}

const CASCADE_PILLS = [
  { label: "7 Critères OMS", x: -250, rot: -6, delay: 0.02 },
  { label: "Home Score 84/100", x: 220, rot: 5, delay: 0.07 },
  { label: "Badge « Logement Vérifié »", x: -75, rot: -4, delay: 0.12 },
  { label: "Boîtier IoT BLE · 490 DH", x: 115, rot: 7, delay: 0.17 },
  { label: "Modèle Hybride B2C & B2B", x: -165, rot: -5, delay: 0.22 },
] as const;

export default function Scene13Merci({ stop, onRestart }: Scene13MerciProps) {
  const isAerialOutro = stop.focusTargetId === "merci-fsbm-outro";
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [outroVideoReady, setOutroVideoReady] = useState(false);
  const [outroVideoFailed, setOutroVideoFailed] = useState(false);

  useEffect(() => {
    if (!isAerialOutro || outroVideoFailed) return;
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  }, [isAerialOutro, outroVideoFailed]);

  return (
    <motion.div
      layoutId="hi-morph-slate"
      transition={MORPH_LAYOUT_SPRING}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/18 bg-[#465568] text-white shadow-[0_32px_90px_rgba(15,20,27,0.55)]"
    >
      {/* A. Optional Stop 13.1: FSBM-V6 Aerial Dolly-Out Backdrop */}
      <AnimatePresence>
        {isAerialOutro && (
          <motion.div
            key="outro-fsbm-backdrop"
            initial={{ opacity: 0, scale: 1.18 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-10 overflow-hidden bg-[#0F141B]"
          >
            {!outroVideoFailed && (
              <video
                ref={videoRef}
                src="/pitch/fsbm/fsbm-drone-outro.mp4"
                playsInline
                muted
                autoPlay
                loop
                preload="auto"
                onCanPlay={() => setOutroVideoReady(true)}
                onError={() => {
                  setOutroVideoFailed(true);
                  setOutroVideoReady(false);
                }}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  outroVideoReady ? "opacity-100" : "opacity-0"
                }`}
              />
            )}

            {(!outroVideoReady || outroVideoFailed) && (
              // eslint-disable-next-line @next/next/no-img-element
              <motion.img
                src="/pitch/fsbm/01-boulevard.jpg"
                alt="Vue aérienne FSBM-V6"
                initial={{ scale: 1.24, y: 24 }}
                animate={{ scale: 1.04, y: -10 }}
                transition={{ duration: 7.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full object-cover will-change-transform"
              />
            )}

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F141B]/88 via-[#465568]/52 to-[#0F141B]/72"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* B. Gravity Cascade Exit (video_2 ChatGPT) */}
      {!isAerialOutro && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
        >
          {CASCADE_PILLS.map((pill) => (
            <motion.div
              key={pill.label}
              initial={{ x: pill.x, y: -24, rotate: 0, opacity: 0.95, scale: 1 }}
              animate={{ x: pill.x * 1.15, y: 440, rotate: pill.rot * 2.4, opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.82, delay: pill.delay, ease: [0.55, 0.05, 0.9, 0.3] }}
              className="absolute rounded-full border border-white/25 bg-white px-5 py-2 text-xs font-bold text-[#465568] shadow-2xl"
            >
              {pill.label}
            </motion.div>
          ))}
        </div>
      )}

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse 65% 58% at 50% 48%, rgba(255,255,255,0.12) 0%, transparent 72%)",
        }}
      />

      {/* Bolt (video_4 00:04) curved emerald horizon arc rising softly behind Merci */}
      {!isAerialOutro && (
        <motion.svg
          aria-hidden
          viewBox="0 0 1280 220"
          preserveAspectRatio="none"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 0.16 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[190px] w-full"
        >
          <path d="M0,185 Q640,-45 1280,185 L1280,220 L0,220 Z" fill="#10B981" />
        </motion.svg>
      )}

      {/* C. Top Bar */}
      <div className="relative z-20 flex items-center justify-between px-14 pt-11">
        <div className="flex items-center gap-3">
          <motion.span
            layoutId="hi-morph-phase"
            transition={MORPH_LAYOUT_SPRING}
            className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#34D399]" />
            SparkX Hackathon
          </motion.span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80">
            <MapPin className="h-4 w-4" />
            FS Ben M&apos;Sick
          </span>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-xs text-white/85 backdrop-blur-md">
          <Calendar className="h-3.5 w-3.5 opacity-80" />
          <span>17.11.2026</span>
        </div>
      </div>

      {/* D. Center Hero — Morphing Brand Squircle + Kinetic Merci */}
      <div className="relative z-20 mx-auto flex max-w-[920px] flex-col items-center px-10 text-center">
        <div className="mb-5 flex items-center gap-4">
          <MorphIconOrb
            layoutId="hi-morph-orb"
            active
            pulse={!isAerialOutro}
            className="h-16 w-16 rounded-[20px] border border-white/30 bg-white/14 shadow-xl"
          >
            <HomeInspectorLogo variant="mark" tone="light" className="h-8 w-auto" priority />
          </MorphIconOrb>
          <motion.div layoutId="hi-morph-logo" transition={MORPH_LAYOUT_SPRING}>
            <HomeInspectorLogo
              variant="wordmark"
              tone="light"
              className="h-9 w-auto drop-shadow-[0_10px_28px_rgba(15,20,27,0.35)]"
              priority
            />
          </motion.div>
        </div>

        <h1 className="text-[148px] font-bold leading-[0.94] tracking-[-0.05em] text-white drop-shadow-[0_18px_48px_rgba(15,20,27,0.32)]">
          <WordmarkWipe delay={0.32}>
            <KineticLetterWave
              text="Merci"
              active
              flashColor="#34D399"
              settleColor="#FFFFFF"
              delay={0.36}
            />
          </WordmarkWipe>
        </h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="my-7 h-[2px] w-28 rounded-full bg-white/35"
        />

        {/* 3 Morph Icons converge here from Slide 12 pricing cards! */}
        <div className="mb-5 flex items-center justify-center gap-3.5">
          <MorphIconOrb
            layoutId="hi-icon-1"
            className="h-11 w-11 rounded-2xl border border-white/25 bg-white/12 text-[#34D399] backdrop-blur-md"
          >
            <Sparkles className="h-5 w-5" strokeWidth={2.1} />
          </MorphIconOrb>
          <MorphIconOrb
            layoutId="hi-icon-2"
            className="h-11 w-11 rounded-2xl border border-white/25 bg-white/12 text-white backdrop-blur-md"
          >
            <Cpu className="h-5 w-5" strokeWidth={2.1} />
          </MorphIconOrb>
          <MorphIconOrb
            layoutId="hi-icon-3"
            className="h-11 w-11 rounded-2xl border border-white/25 bg-white/12 text-[#34D399] backdrop-blur-md"
          >
            <ShieldCheck className="h-5 w-5" strokeWidth={2.1} />
          </MorphIconOrb>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.64 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <FocusBrackets active={isAerialOutro} accentClass="border-[#34D399]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-5 py-2 text-sm font-semibold tracking-wide text-white backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-[#34D399]" />
              Questions &amp; Démo Live · Horizon Maroc 2030
            </span>
          </FocusBrackets>
        </motion.div>
      </div>

      {/* E. Bottom Bar */}
      <div className="relative z-20 flex items-center justify-between border-t border-white/15 px-14 py-6 text-xs text-white/75">
        <span>
          {isAerialOutro
            ? "Vue aérienne FSBM-V6 · Faculté des Sciences Ben M'Sick — Casablanca"
            : "Appuyez sur → pour le Dolly-Out aérien final sur FSBM-V6"}
        </span>

        <div className="flex items-center gap-4">
          {onRestart && (
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/22"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Revenir au début
            </button>
          )}
          <span className="font-mono text-[11px] opacity-70">13 / 13</span>
        </div>
      </div>
    </motion.div>
  );
}
