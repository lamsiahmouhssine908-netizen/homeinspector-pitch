"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SlideTransitionKind } from "./types";

/**
 * Bespoke signature slide-to-slide transitions calibrated directly from the 4 reference videos:
 * video_1 (Strava), video_2 (ChatGPT), video_3 (HusniXD), video_4 (Bolt).
 */
export function resolveSlideTransition(fromSlide: number, toSlide: number): SlideTransitionKind {
  const key = Math.max(fromSlide, toSlide);
  switch (key) {
    case 1:
      return "portalZoom";       // 0 <-> 1 : Totem #465568 Match-Cut Zoom-Through + Double Iris (Strava 00:00)
    case 2:
      return "perspectiveFlip";  // 1 <-> 2 : Heavy 3D Glass Dashboard Perspective Flip (Strava 00:06-00:08)
    case 3:
      return "bentoPullback";    // 2 <-> 3 : Aerial Bento Pull-Back into 9-Block Canvas (Strava 00:14)
    case 4:
      return "fanSplit";         // 3 <-> 4 : Icon-Burst into 3D Card Fan Split (Bolt 00:10-00:12 + HusniXD 00:07)
    case 5:
      return "whipPan";
    case 5.5:
      return "darkShutter";          // 4 <-> 5 : High-Energy Horizontal Whip-Pan (Bolt 00:16-00:18)
    case 6:
      return "ribbonBurst";      // 5 <-> 6 : Vertical Ribbon Burst + Capsule Stretch (HusniXD 00:08)
    case 7:
      return "liquidWave";       // 6 <-> 7 : Curved Liquid Wave Curtain Sweep (Bolt 00:00-00:04)
    case 8:
      return "darkShutter";      // 7 <-> 8 : Obsidian Contrast Flip Shutter (HusniXD / ChatGPT)
    case 9:
      return "lightFlash";       // 8 <-> 9 : Luminous Light Flash Whip-Pan
    case 10:
      return "orbitalHub";       // 9 <-> 10 : Orbital Collapse into HomeInspector Hub (ChatGPT 00:08)
    case 11:
      return "radialIris";       // 10 <-> 11 : Concentric Radial Iris Expand into Finance (Strava 00:10)
    case 12:
      return "pricingFlip";      // 11 <-> 12 : 3D Pricing Fan-Out Flip (HusniXD 00:07)
    case 13:
    default:
      return "gravityCascade";   // 12 <-> 13 : Gravity Cascade Drop -> Merci (ChatGPT 00:08-00:10)
  }
}

export function getSceneVariants(kind: SlideTransitionKind, dir: 1 | -1) {
  const ease = [0.22, 1, 0.36, 1] as const;

  switch (kind) {
    case "portalZoom":
      return {
        initial: {
          opacity: 0,
          scale: dir > 0 ? 0.8 : 1.22,
          filter: "blur(12px)",
        },
        animate: {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.62, ease },
        },
        exit: {
          opacity: 0,
          scale: dir > 0 ? 1.28 : 0.82,
          filter: "blur(12px)",
          transition: { duration: 0.44, ease },
        },
      };

    case "perspectiveFlip":
      return {
        initial: {
          opacity: 0,
          x: dir * 165,
          rotateY: dir * -19,
          scale: 0.9,
          filter: "blur(8px)",
        },
        animate: {
          opacity: 1,
          x: 0,
          rotateY: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { type: "spring" as const, stiffness: 142, damping: 21, mass: 1.0 },
        },
        exit: {
          opacity: 0,
          x: dir * -140,
          rotateY: dir * 16,
          scale: 0.91,
          filter: "blur(8px)",
          transition: { duration: 0.4, ease },
        },
      };

    case "bentoPullback":
      return {
        initial: {
          opacity: 0,
          scale: dir > 0 ? 1.2 : 0.86,
          rotateX: dir > 0 ? 11 : -11,
          filter: "blur(7px)",
        },
        animate: {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          filter: "blur(0px)",
          transition: { type: "spring" as const, stiffness: 132, damping: 21 },
        },
        exit: {
          opacity: 0,
          scale: dir > 0 ? 0.84 : 1.18,
          rotateX: dir > 0 ? -9 : 9,
          filter: "blur(7px)",
          transition: { duration: 0.4, ease },
        },
      };

    case "whipPan":
    case "lightFlash":
      return {
        initial: {
          opacity: 0,
          x: dir * 240,
          rotateZ: dir * 2.1,
          scale: 0.95,
          filter: "blur(10px)",
        },
        animate: {
          opacity: 1,
          x: 0,
          rotateZ: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { type: "spring" as const, stiffness: 205, damping: 24, mass: 0.84 },
        },
        exit: {
          opacity: 0,
          x: dir * -220,
          rotateZ: dir * -1.8,
          scale: 0.95,
          filter: "blur(10px)",
          transition: { duration: 0.34, ease },
        },
      };

    case "ribbonBurst":
      return {
        initial: {
          opacity: 0,
          scaleX: 0.82,
          scaleY: 1.08,
          y: dir * 32,
          filter: "blur(6px)",
        },
        animate: {
          opacity: 1,
          scaleX: 1,
          scaleY: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { type: "spring" as const, stiffness: 210, damping: 22 },
        },
        exit: {
          opacity: 0,
          scaleX: 1.14,
          scaleY: 0.92,
          filter: "blur(7px)",
          transition: { duration: 0.34, ease },
        },
      };

    case "liquidWave":
      return {
        initial: {
          opacity: 0,
          x: dir * 110,
          scale: 0.94,
        },
        animate: {
          opacity: 1,
          x: 0,
          scale: 1,
          transition: { duration: 0.56, ease },
        },
        exit: {
          opacity: 0,
          x: dir * -95,
          scale: 0.95,
          transition: { duration: 0.38, ease },
        },
      };

    case "darkShutter":
      return {
        initial: {
          opacity: 0,
          scale: 1.11,
          rotateX: -7,
          filter: "blur(9px)",
        },
        animate: {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          filter: "blur(0px)",
          transition: { duration: 0.58, ease },
        },
        exit: {
          opacity: 0,
          scale: 0.9,
          rotateX: 7,
          filter: "blur(9px)",
          transition: { duration: 0.38, ease },
        },
      };

    case "orbitalHub":
      return {
        initial: {
          opacity: 0,
          scale: 0.74,
          rotateZ: dir * -5.5,
          filter: "blur(9px)",
        },
        animate: {
          opacity: 1,
          scale: 1,
          rotateZ: 0,
          filter: "blur(0px)",
          transition: { type: "spring" as const, stiffness: 158, damping: 20 },
        },
        exit: {
          opacity: 0,
          scale: 1.18,
          rotateZ: dir * 4.2,
          filter: "blur(9px)",
          transition: { duration: 0.38, ease },
        },
      };

    case "radialIris":
      return {
        initial: {
          opacity: 0,
          scale: 1.18,
          y: dir * 52,
          filter: "blur(7px)",
        },
        animate: {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { type: "spring" as const, stiffness: 150, damping: 21 },
        },
        exit: {
          opacity: 0,
          scale: 0.86,
          y: dir * -44,
          filter: "blur(7px)",
          transition: { duration: 0.36, ease },
        },
      };

    case "pricingFlip":
    case "fanSplit":
      return {
        initial: {
          opacity: 0,
          scale: 0.86,
          rotateX: dir * -12,
          rotateY: dir * 12,
          filter: "blur(7px)",
        },
        animate: {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          filter: "blur(0px)",
          transition: { type: "spring" as const, stiffness: 155, damping: 20 },
        },
        exit: {
          opacity: 0,
          scale: 1.1,
          rotateX: dir * 10,
          rotateY: dir * -10,
          filter: "blur(7px)",
          transition: { duration: 0.36, ease },
        },
      };

    case "gravityCascade":
    default:
      return {
        initial: {
          opacity: 0,
          y: dir * -72,
          scale: 1.08,
          filter: "blur(7px)",
        },
        animate: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.6, ease },
        },
        exit: {
          opacity: 0,
          y: dir * 96,
          scale: 0.92,
          filter: "blur(7px)",
          transition: { duration: 0.42, ease: [0.55, 0.05, 0.9, 0.3] as const },
        },
      };
  }
}

/**
 * Full-bleed fleeting transition curtains (pointer-events-none, clears cleanly in ~0.6s).
 */
export function SlideTransitionOverlay({
  transitionKey,
  kind,
  direction,
}: {
  transitionKey: number;
  kind: SlideTransitionKind;
  direction: 1 | -1;
}) {
  if (transitionKey === 0) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <AnimatePresence>
        {/* 1. Bolt (video_4 00:00) Curved Liquid Wave Curtain */}
        {kind === "liquidWave" && (
          <motion.div
            key={`wave-${transitionKey}`}
            initial={{ x: direction > 0 ? "-118%" : "118%" }}
            animate={{ x: direction > 0 ? "118%" : "-118%" }}
            transition={{ duration: 0.76, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 -left-[15%] w-[130%]"
          >
            <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M120,0 C260,240 20,480 180,900 L1320,900 C1160,600 1390,280 1240,0 Z"
                fill="#465568"
                fillOpacity="0.94"
              />
              <path
                d="M185,0 C325,240 85,480 245,900 L315,900 C155,480 395,240 255,0 Z"
                fill="#10B981"
                fillOpacity="0.82"
              />
            </svg>
          </motion.div>
        )}

        {/* 2. HusniXD (video_3 00:08) Vertical Center Ribbon Burst */}
        {kind === "ribbonBurst" && (
          <motion.div
            key={`ribbon-${transitionKey}`}
            initial={{ scaleY: 0, scaleX: 0.32, opacity: 0.92 }}
            animate={{ scaleY: [0, 1.1, 1.15], scaleX: [0.32, 0.42, 3.2], opacity: [0.92, 0.9, 0] }}
            transition={{ duration: 0.64, times: [0, 0.42, 1], ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-1/2 w-[360px] -translate-x-1/2 bg-gradient-to-b from-[#465568] via-[#374454] to-[#10B981]/85"
          />
        )}

        {/* 3. Strava (video_1 00:00 / 00:10) Double Concentric Portal Iris */}
        {(kind === "portalZoom" || kind === "radialIris") && (
          <React.Fragment key={`iris-wrap-${transitionKey}`}>
            <motion.div
              initial={{ scale: 0.14, opacity: 0.85 }}
              animate={{ scale: 3.1, opacity: 0 }}
              transition={{ duration: 0.66, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[40px] border-[#465568] bg-[#465568]/25"
            />
            <motion.div
              initial={{ scale: 0.08, opacity: 0.72 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 0.62, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[14px] border-[#10B981]"
            />
          </React.Fragment>
        )}

        {/* 4. Dark / Light Contrast Flip Shutter */}
        {(kind === "darkShutter" || kind === "lightFlash") && (
          <motion.div
            key={`shutter-${transitionKey}`}
            initial={{ scaleY: 0, opacity: 0.94 }}
            animate={{ scaleY: [0, 1, 0], opacity: [0.94, 0.96, 0] }}
            transition={{ duration: 0.58, times: [0, 0.42, 1], ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: kind === "darkShutter" ? "top center" : "bottom center",
              backgroundColor: kind === "darkShutter" ? "#0F141B" : "#FFFFFF",
            }}
            className="absolute inset-0"
          />
        )}

        {/* 5. High-Speed Light Streak on Whip-Pan & Perspective Flip */}
        {(kind === "whipPan" || kind === "perspectiveFlip") && (
          <motion.div
            key={`streak-${transitionKey}`}
            initial={{ x: direction > 0 ? "115%" : "-115%", opacity: 0.55 }}
            animate={{ x: direction > 0 ? "-115%" : "115%", opacity: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-[46%]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.2) 45%, rgba(255,255,255,0.34) 55%, transparent 100%)",
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
