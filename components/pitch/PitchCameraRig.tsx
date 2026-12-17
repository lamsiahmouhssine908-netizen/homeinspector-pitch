"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CAMERA_SPRINGS, THEME_BG } from "./motion";
import type { CameraPose, CameraSpringPreset, PitchTheme } from "./types";

const LOGICAL_W = 1280;
const LOGICAL_H = 720;

interface PitchCameraRigProps {
  camera: CameraPose;
  spring: CameraSpringPreset;
  theme: PitchTheme;
  children: React.ReactNode;
}

/**
 * Moteur de Caméra Virtuelle 3D avec Parallaxe Multi-Couches 2.5D :
 * - Plan lointain (grille architecturale) à 24% de la vitesse caméra.
 * - Plan intermédiaire (halos lumineux) à 44% de la vitesse caméra.
 * - Plan scène (1280×720) à 100% avec translate3d + scale + rotateX/Y/Z + perspective GPU 60fps.
 */
export default function PitchCameraRig({
  camera,
  spring,
  theme,
  children,
}: PitchCameraRigProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [fitScale, setFitScale] = useState(1);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const sx = rect.width / LOGICAL_W;
      const sy = rect.height / LOGICAL_H;
      setFitScale(Math.min(sx, sy));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const transition = CAMERA_SPRINGS[spring] || CAMERA_SPRINGS.cinematic;
  const bg = THEME_BG[theme];
  const isDarkSurface = theme === "dark" || theme === "slate";
  const vignetteOpacity = camera.vignette ?? (isDarkSurface ? 0.32 : 0.08);

  const farX = Math.max(-200, Math.min(200, camera.x * 0.24));
  const farY = Math.max(-150, Math.min(150, camera.y * 0.24));
  const farScale = 1 + (camera.scale - 1) * 0.2;

  const midX = Math.max(-280, Math.min(280, camera.x * 0.44));
  const midY = Math.max(-200, Math.min(200, camera.y * 0.44));

  return (
    <motion.div
      ref={viewportRef}
      animate={{ backgroundColor: bg }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-dvh w-screen select-none items-center justify-center overflow-hidden"
    >
      {/* Layer 0: Far Parallax Architectural Dot Grid (24% camera speed) */}
      <motion.div
        aria-hidden
        animate={{ x: farX, y: farY, scale: farScale }}
        transition={transition}
        className="pointer-events-none absolute -inset-36 will-change-transform"
        style={{
          opacity: isDarkSurface ? 0.16 : 0.38,
          backgroundImage: isDarkSurface
            ? "radial-gradient(rgba(255,255,255,0.24) 1px, transparent 1px)"
            : "radial-gradient(rgba(70,85,104,0.20) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Layer 1: Mid-Plane Parallax Ambient Light Orbs (44% camera speed) */}
      <motion.div
        aria-hidden
        animate={{
          x: midX,
          y: midY,
          opacity: isDarkSurface ? 0.76 : 0.9,
        }}
        transition={transition}
        className="pointer-events-none absolute -inset-24 will-change-transform"
        style={{
          background: isDarkSurface
            ? "radial-gradient(ellipse 60% 54% at 48% 42%, rgba(148,173,199,0.18), transparent 72%), radial-gradient(circle at 80% 78%, rgba(16,185,129,0.12), transparent 52%)"
            : "radial-gradient(ellipse 66% 58% at 50% 42%, rgba(255,255,255,0.92), transparent 74%), radial-gradient(circle at 18% 82%, rgba(70,85,104,0.09), transparent 52%)",
        }}
      />

      {/* Layer 2: Viewport Aspect-Fit Wrapper (1280x720) */}
      <div
        style={{
          width: LOGICAL_W,
          height: LOGICAL_H,
          transform: `scale(${fitScale})`,
          transformOrigin: "center center",
          perspective: `${camera.perspective ?? 1400}px`,
        }}
        className="relative shrink-0"
      >
        {/* 3D Virtual Camera Rig */}
        <motion.div
          animate={{
            x: camera.x,
            y: camera.y,
            scale: camera.scale,
            rotateX: camera.rotateX,
            rotateY: camera.rotateY,
            rotateZ: camera.rotateZ,
            filter: camera.blur && camera.blur > 0 ? `blur(${camera.blur}px)` : "blur(0px)",
          }}
          transition={transition}
          style={{
            width: LOGICAL_W,
            height: LOGICAL_H,
            transformStyle: "preserve-3d",
            willChange: "transform, filter",
          }}
          className="relative h-full w-full"
        >
          {children}
        </motion.div>
      </div>

      {/* Layer 3: Subtle Cinematic Vignette */}
      <motion.div
        aria-hidden
        animate={{ opacity: vignetteOpacity }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 75% at 50% 50%, transparent 56%, rgba(15, 20, 27, 0.52) 100%)",
        }}
      />
    </motion.div>
  );
}
