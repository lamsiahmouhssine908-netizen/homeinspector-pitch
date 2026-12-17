"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, type Transition } from "framer-motion";
import type { CameraSpringPreset, PitchTheme } from "./types";

/**
 * Palette officielle extraite de HouseInspector doc 2.pdf + Mode Sombre architectural
 */
export const PITCH_PALETTE = {
  primary: "#465568",
  primaryDeep: "#374454",
  lightBg: "#F4F4F4",
  surface: "#FFFFFF",
  surfaceSubtle: "#F9FAFC",
  border: "#CCD0D4",
  darkBg: "#0F141B",
  darkSurface: "#171E28",
  darkBorder: "rgba(203, 213, 225, 0.16)",
  mutedLight: "#636F7F",
  mutedDark: "#9CA3AD",
  good: "#10B981",
  warn: "#F59E0B",
  bad: "#EF4444",
} as const;

export const THEME_BG: Record<PitchTheme, string> = {
  light: PITCH_PALETTE.lightBg,
  dark: PITCH_PALETTE.darkBg,
  slate: PITCH_PALETTE.primary,
};

/**
 * Spring physics calibrated on the 4 reference videos (Strava, ChatGPT, HusniXD, Bolt)
 */
export const CAMERA_SPRINGS: Record<CameraSpringPreset, Transition> = {
  cinematic: { type: "spring", stiffness: 122, damping: 21, mass: 1.04 },
  whip: { type: "spring", stiffness: 270, damping: 26, mass: 0.72 },
  rackFocus: { type: "spring", stiffness: 192, damping: 23, mass: 0.84 },
  tactilePop: { type: "spring", stiffness: 360, damping: 23, mass: 0.68 },
  fanOut: { type: "spring", stiffness: 162, damping: 19, mass: 0.92 },
  dollySlow: { type: "spring", stiffness: 88, damping: 20, mass: 1.18 },
};

/** Heavy weighted spring for large card & container morphs across slides */
export const MORPH_LAYOUT_SPRING: Transition = {
  type: "spring",
  stiffness: 185,
  damping: 24,
  mass: 1.05,
};

/** Elastic weighty spring specifically for icon-to-icon slide morphing (hi-icon-1 / 2 / 3) */
export const MORPH_ICON_SPRING: Transition = {
  type: "spring",
  stiffness: 205,
  damping: 22,
  mass: 0.96,
};

/**
 * Signature 1 (video_1 Strava / video_4 Bolt): Word-by-word elastic KineticTitle
 * with blur-to-sharp settle & crisp accent color on hero keywords.
 */
export function KineticTitle({
  text,
  delay = 0.06,
  stagger = 0.055,
  accentWords = [],
  accentClass = "text-[#10B981]",
  className = "",
}: {
  text: string;
  delay?: number;
  stagger?: number;
  accentWords?: string[];
  accentClass?: string;
  className?: string;
}) {
  const words = useMemo(() => text.split(" "), [text]);
  const accentSet = useMemo(
    () => new Set(accentWords.map((w) => w.toLowerCase())),
    [accentWords]
  );

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,:;!?«»()]/g, "").toLowerCase();
        const isAccent = accentSet.has(clean);
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-[2px] align-bottom">
            <motion.span
              initial={{ y: "108%", opacity: 0, filter: "blur(6px)", scale: 0.92 }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)", scale: 1 }}
              transition={{
                duration: 0.58,
                delay: delay + idx * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block will-change-transform ${isAccent ? accentClass : ""}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/**
 * Signature 2 (video_2 ChatGPT 00:07): Per-letter kinetic wave with color flash
 * ("Create" / numerals / hero words).
 */
export function KineticLetterWave({
  text,
  active = true,
  flashColor = "#10B981",
  settleColor,
  delay = 0.04,
  className = "",
}: {
  text: string;
  active?: boolean;
  flashColor?: string;
  settleColor?: string;
  delay?: number;
  className?: string;
}) {
  const chars = useMemo(() => Array.from(text), [text]);

  return (
    <span aria-label={text} className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      {chars.map((ch, idx) => (
        <motion.span
          key={`${idx}-${ch}-${active ? "on" : "off"}`}
          aria-hidden
          initial={active ? { y: 14, scale: 0.7, opacity: 0, color: flashColor } : false}
          animate={{
            y: 0,
            scale: 1,
            opacity: 1,
            ...(settleColor ? { color: [flashColor, settleColor] } : {}),
          }}
          transition={{
            y: { type: "spring", stiffness: 460, damping: 20, delay: delay + idx * 0.028 },
            scale: { type: "spring", stiffness: 460, damping: 20, delay: delay + idx * 0.028 },
            opacity: { duration: 0.16, delay: delay + idx * 0.028 },
            color: { duration: 0.44, delay: delay + idx * 0.028, ease: [0.22, 1, 0.36, 1] },
          }}
          className="inline-block will-change-transform"
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Signature 3 (video_4 Bolt 00:16-00:20): Elastic scale-punch for key numbers & verdicts
 */
export function PunchWord({
  children,
  active = true,
  delay = 0.06,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.span
      key={active ? "punch-on" : "punch-off"}
      initial={active ? { scale: 0.84, y: 8, opacity: 0.4 } : false}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 18, delay }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.span>
  );
}

/**
 * Signature 4 (video_4 Bolt 00:02 & video_1 Strava 00:10):
 * Oversized sculptural background icon inside cards so background iconography is ALWAYS
 * larger and deeper than foreground typography — never dwarfed by text.
 */
export function DepthBackdropGlyph({
  children,
  active = false,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
    >
      <motion.div
        animate={{
          scale: active ? 1.12 : 1,
          rotate: active ? -8 : -14,
          opacity: active ? 0.13 : 0.065,
        }}
        transition={CAMERA_SPRINGS.cinematic}
        className={`absolute -bottom-7 -right-7 select-none will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Signature 5 (video_1 Strava 00:10): Highlighter Sweep behind key phrases
 */
export function HighlightSweep({
  children,
  active = true,
  delay = 0.16,
  color = "rgba(70, 85, 104, 0.16)",
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  delay?: number;
  color?: string;
  className?: string;
}) {
  return (
    <span className={`relative inline-block px-1.5 ${className}`}>
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: 0.56, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ backgroundColor: color, transformOrigin: "left center" }}
        className="pointer-events-none absolute inset-x-0 bottom-0.5 top-0.5 -z-10 rounded-md"
      />
      {children}
    </span>
  );
}

/**
 * Signature 6 (video_3 HusniXD 00:01): Kinetic Brackets [ ... ] snapping around key metrics/terms.
 */
export function FocusBrackets({
  children,
  active = true,
  compact = false,
  accentClass = "border-[#465568]",
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  compact?: boolean;
  accentClass?: string;
  className?: string;
}) {
  const padClass = compact ? "px-1.5 py-0" : "px-3 py-1";
  const armWidth = compact ? "w-1.5" : "w-2";

  return (
    <span className={`relative inline-flex items-center ${padClass} ${className}`}>
      <motion.span
        aria-hidden
        animate={{
          opacity: active ? 1 : 0,
          x: active ? 0 : -10,
          scaleY: active ? 1 : 0.65,
        }}
        transition={CAMERA_SPRINGS.whip}
        className={`pointer-events-none absolute bottom-0 left-0 top-0 ${armWidth} rounded-l-sm border-b-2 border-l-2 border-t-2 ${accentClass}`}
      />
      {children}
      <motion.span
        aria-hidden
        animate={{
          opacity: active ? 1 : 0,
          x: active ? 0 : 10,
          scaleY: active ? 1 : 0.65,
        }}
        transition={CAMERA_SPRINGS.whip}
        className={`pointer-events-none absolute bottom-0 right-0 top-0 ${armWidth} rounded-r-sm border-b-2 border-r-2 border-t-2 ${accentClass}`}
      />
    </span>
  );
}

/**
 * Signature 7 (video_1 Strava 00:12): Authentic Blue Text Selection Box with vertical pins
 */
export function BlueSelectionHighlight({
  children,
  active = true,
  delay = 0.14,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`relative inline-block px-1.5 ${className}`}>
      <motion.span
        aria-hidden
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: active ? 1 : 0, opacity: active ? 1 : 0 }}
        transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left center" }}
        className="pointer-events-none absolute -inset-y-0.5 inset-x-0 -z-10 rounded-sm bg-[#3B82F6]/22"
      />
      <motion.span
        aria-hidden
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: active ? 1 : 0, scaleY: active ? 1 : 0 }}
        transition={{ duration: 0.28, delay }}
        className="pointer-events-none absolute -bottom-1 -left-0.5 -top-1.5 w-[2px] bg-[#2563EB]"
      >
        <span className="absolute -left-[3.5px] -top-1 h-2.5 w-2.5 rounded-full bg-[#2563EB] shadow-sm" />
      </motion.span>
      <motion.span
        aria-hidden
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: active ? 1 : 0, scaleY: active ? 1 : 0 }}
        transition={{ duration: 0.28, delay: delay + 0.34 }}
        className="pointer-events-none absolute -bottom-1.5 -right-0.5 -top-1 w-[2px] bg-[#2563EB]"
      >
        <span className="absolute -bottom-1 -left-[3.5px] h-2.5 w-2.5 rounded-full bg-[#2563EB] shadow-sm" />
      </motion.span>
      {children}
    </span>
  );
}

/**
 * Signature 8 (video_2 ChatGPT 00:07): Opposing diagonal micro-icons popping around focused cards
 */
export function OrbitMicroIcon({
  children,
  active,
  position,
  delay = 0.14,
  className = "",
}: {
  children: React.ReactNode;
  active: boolean;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  delay?: number;
  className?: string;
}) {
  const posClasses =
    position === "top-left"
      ? "-left-3 -top-3"
      : position === "top-right"
        ? "-right-3 -top-3"
        : position === "bottom-left"
          ? "-bottom-3 -left-3"
          : "-bottom-3 -right-3";

  const rotStart = position.includes("left") ? -24 : 24;

  return (
    <motion.div
      aria-hidden
      initial={false}
      animate={
        active
          ? { scale: 1, opacity: 1, rotate: 0, y: 0 }
          : { scale: 0, opacity: 0, rotate: rotStart, y: 6 }
      }
      transition={{ ...CAMERA_SPRINGS.tactilePop, delay: active ? delay : 0 }}
      className={`pointer-events-none absolute z-30 ${posClasses} ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Signature 9 (video_1 Strava 00:17): Rack-Focus wrapper — active item crisp & lifted, peers softly defocused
 */
export function RackFocusCard({
  children,
  state,
  layoutId,
  className = "",
}: {
  children: React.ReactNode;
  state: "neutral" | "active" | "dimmed";
  layoutId?: string;
  className?: string;
}) {
  const animateProps =
    state === "active"
      ? { scale: 1.032, opacity: 1, filter: "blur(0px)" }
      : state === "dimmed"
        ? { scale: 0.972, opacity: 0.4, filter: "blur(2.4px)" }
        : { scale: 1, opacity: 1, filter: "blur(0px)" };

  return (
    <motion.div
      layoutId={layoutId}
      layout={layoutId ? "position" : undefined}
      animate={animateProps}
      transition={{
        ...CAMERA_SPRINGS.rackFocus,
        layout: MORPH_LAYOUT_SPRING,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Signature 10 (video_2 ChatGPT 00:05 + video_4 Bolt 00:10):
 * Shared-Element Morphing Icon Orb that physically detaches and transforms into
 * the next slide's icon (supports hi-morph-orb, hi-icon-1, hi-icon-2, hi-icon-3).
 */
export function MorphIconOrb({
  children,
  layoutId = "hi-morph-orb",
  active = false,
  pulse = false,
  className = "",
}: {
  children: React.ReactNode;
  layoutId?: string;
  active?: boolean;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      layoutId={layoutId}
      layout
      animate={active ? { scale: 1.12, rotate: [0, -7, 4, 0] } : { scale: 1, rotate: 0 }}
      transition={{
        layout: MORPH_ICON_SPRING,
        scale: CAMERA_SPRINGS.tactilePop,
        rotate: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      }}
      className={`relative flex shrink-0 items-center justify-center transform-gpu will-change-transform ${className}`}
    >
      {pulse && (
        <motion.span
          aria-hidden
          initial={{ scale: 0.9, opacity: 0.72 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.45, repeat: Infinity, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-[#10B981]"
        />
      )}
      {children}
    </motion.div>
  );
}

/**
 * Signature 11 (video_3 HusniXD 00:11): Vertical Mask Wipe for big titles & wordmarks
 */
export function WordmarkWipe({
  children,
  delay = 0.08,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <motion.span
        className="inline-block will-change-transform"
        initial={{ y: "108%", opacity: 0.15 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.64, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Animated numeric counter for Home Score (84/100) and Finance metrics (230-400 DH, 490 DH...)
 */
export function CountUpMetric({
  value,
  active = true,
  durationMs = 700,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  active?: boolean;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(active ? value : 0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, active, durationMs]);

  return (
    <span className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
