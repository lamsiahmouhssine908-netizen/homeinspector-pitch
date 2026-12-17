"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clapperboard, Compass, MapPin, RotateCcw } from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
  FocusBrackets,
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
} from "../motion";
import type { CameraStop } from "../types";

interface Scene00IntroFSBMProps {
  stop: CameraStop;
  onRequestNext?: () => void;
}

const FALLBACK_SHOTS = [
  {
    id: "fsbm-boulevard",
    src: "/pitch/fsbm/01-boulevard.jpg",
    title: "Faculté des Sciences Ben M'Sick",
    tag: "01 · SURVOL BOULEVARD",
    coords: "33.5621° N · 7.5412° W",
    initial: { scale: 1.04, x: -16, y: 10 },
    animate: { scale: 1.14, x: 8, y: -8 },
  },
  {
    id: "fsbm-esplanade",
    src: "/pitch/fsbm/09-esplanade.jpg",
    title: "Esplanade & Cœur du Campus",
    tag: "02 · PLONGÉE 3D ESPLANADE",
    coords: "ALT 5.8 M · AXE SUD → NORD",
    initial: { scale: 1.08, x: 18, y: -8 },
    animate: { scale: 1.2, x: -14, y: 6 },
  },
  {
    id: "fsbm-totem",
    src: "/pitch/fsbm/08-orientation.jpg",
    title: "Totem FSBM · Match-Cut #465568",
    tag: "03 · ZOOM-THROUGH MATCH-CUT",
    coords: "ZOOM 28MM → 56MM · #465568",
    initial: { scale: 1.06, x: -12, y: 6 },
    animate: { scale: 1.26, x: -58, y: 42 },
  },
] as const;

export default function Scene00IntroFSBM({ stop, onRequestNext }: Scene00IntroFSBMProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  const shotIndex = Math.max(0, Math.min(FALLBACK_SHOTS.length - 1, stop.stopIndex));
  const activeShot = FALLBACK_SHOTS[shotIndex];
  const isMatchCutStop = stop.stopIndex >= 2;

  useEffect(() => {
    const v = videoRef.current;
    if (!v || videoFailed) return;
    v.play().catch(() => {});
  }, [videoFailed]);

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    setVideoEnded(false);
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-white/15 bg-[#0F141B] text-white shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
      {/* A. Native Blender Cycles Drone MP4 (auto-active if present in public/pitch/fsbm/) */}
      {!videoFailed && (
        <video
          ref={videoRef}
          src="/pitch/fsbm/fsbm-drone.mp4"
          playsInline
          muted
          autoPlay
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          onEnded={() => {
            setVideoEnded(true);
            if (isMatchCutStop && onRequestNext) {
              window.setTimeout(() => onRequestNext(), 260);
            }
          }}
          onError={() => {
            setVideoFailed(true);
            setVideoReady(false);
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* B. Cinematic 2.5D FSBM-V6 Cycles Fallback */}
      {(!videoReady || videoFailed) && (
        <div className="absolute inset-0 overflow-hidden bg-[#0F141B]">
          <AnimatePresence mode="sync">
            <motion.div
              key={activeShot.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <motion.img
                src={activeShot.src}
                alt={activeShot.title}
                initial={activeShot.initial}
                animate={activeShot.animate}
                transition={{ duration: 6.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full object-cover will-change-transform"
              />
            </motion.div>
          </AnimatePresence>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F141B]/85 via-[#0F141B]/18 to-[#0F141B]/55"
          />
          <motion.div
            aria-hidden
            animate={{
              opacity: isMatchCutStop ? 0.56 : 0.14,
              scale: isMatchCutStop ? 1.15 : 1,
            }}
            transition={CAMERA_SPRINGS.cinematic}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 60% 34%, rgba(70, 85, 104, 0.78) 0%, rgba(15, 20, 27, 0.15) 56%, rgba(15, 20, 27, 0.68) 100%)",
            }}
          />
        </div>
      )}

      <motion.div
        aria-hidden
        animate={{ opacity: isMatchCutStop ? 0.38 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 bg-[#465568] mix-blend-multiply"
      />

      {/* Architectural Drone Telemetry HUD */}
      <div className="relative z-20 flex h-full flex-col justify-between p-11">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.span
              layoutId="hi-morph-phase"
              transition={MORPH_LAYOUT_SPRING}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0F141B]/58 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-xl"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#10B981]" />
              {videoReady ? "BLENDER CYCLES · DRONE 3D" : activeShot.tag}
            </motion.span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0F141B]/45 px-3 py-1.5 font-mono text-[11px] text-white/75 backdrop-blur-xl">
              <Compass className="h-3.5 w-3.5 text-white/60" />
              {activeShot.coords}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {videoReady && videoEnded && (
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F141B]/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xl transition hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Rejouer
              </button>
            )}
            <motion.div
              layoutId="hi-morph-logo"
              transition={MORPH_LAYOUT_SPRING}
              className="rounded-full border border-white/20 bg-[#0F141B]/55 px-4 py-2 backdrop-blur-xl"
            >
              <HomeInspectorLogo variant="lockup" tone="light" className="h-5 w-auto" priority />
            </motion.div>
          </div>
        </div>

        {/* Center Match-Cut Portal Card (contains hi-morph-orb that flies straight into Slide 1!) */}
        <div className="pointer-events-none flex items-center justify-center">
          <motion.div
            animate={{
              opacity: isMatchCutStop ? 1 : 0,
              scale: isMatchCutStop ? 1 : 0.72,
            }}
            transition={CAMERA_SPRINGS.whip}
            className="flex flex-col items-center gap-3.5 rounded-[28px] border border-white/30 bg-[#465568]/88 px-9 py-6 text-center shadow-[0_28px_72px_rgba(15,20,27,0.62)] backdrop-blur-xl"
          >
            <MorphIconOrb
              layoutId="hi-morph-orb"
              active={isMatchCutStop}
              pulse={isMatchCutStop}
              className="h-16 w-16 rounded-2xl border border-white/30 bg-white/15 shadow-lg"
            >
              <HomeInspectorLogo variant="mark" tone="light" className="h-8 w-auto" priority />
            </MorphIconOrb>
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/80">
              FSBM · BEN M&apos;SICK → MATCH-CUT
            </span>
            <HomeInspectorLogo variant="wordmark" tone="light" className="h-7 w-auto" priority />
            <span className="font-mono text-[11px] text-[#34D399]">
              Appuyez sur → pour lancer la présentation
            </span>
          </motion.div>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-white/80">
              <MapPin className="h-4 w-4 text-[#10B981]" />
              <span>SparkX Hackathon · Faculté des Sciences Ben M&apos;Sick · 17.11.2026</span>
            </div>
            <h2 className="text-[30px] font-semibold tracking-tight text-white drop-shadow-sm">
              <FocusBrackets active={isMatchCutStop} accentClass="border-white/90">
                <KineticTitle
                  key={activeShot.id}
                  text={videoReady ? "Casablanca · FS Ben M'Sick" : activeShot.title}
                  delay={0.04}
                />
              </FocusBrackets>
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0F141B]/58 px-4 py-2.5 backdrop-blur-xl">
            <Clapperboard className="h-4 w-4 text-white/70" />
            {FALLBACK_SHOTS.map((s, idx) => (
              <div
                key={s.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === shotIndex
                    ? "w-7 bg-white"
                    : idx < shotIndex
                      ? "w-2.5 bg-[#10B981]"
                      : "w-2.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
