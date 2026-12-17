"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  HelpCircle,
  Maximize2,
  Minimize2,
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { CAMERA_SPRINGS } from "./motion";
import type { CameraStop, PitchSlideMeta, PitchTheme, ThemeOverride } from "./types";

interface PitchControlsProps {
  stops: CameraStop[];
  slides: PitchSlideMeta[];
  currentStopIndex: number;
  effectiveTheme: PitchTheme;
  themeOverride: ThemeOverride;
  isFullscreen: boolean;
  showGrid: boolean;
  showHelp: boolean;
  hudDimmed: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJumpToSlide: (slideIndex: number) => void;
  onToggleFullscreen: () => void;
  onToggleGrid: () => void;
  onToggleHelp: () => void;
  onCycleThemeOverride: () => void;
}

export default function PitchControls({
  stops,
  slides,
  currentStopIndex,
  effectiveTheme,
  themeOverride,
  isFullscreen,
  showGrid,
  showHelp,
  hudDimmed,
  onPrev,
  onNext,
  onJumpToSlide,
  onToggleFullscreen,
  onToggleGrid,
  onToggleHelp,
  onCycleThemeOverride,
}: PitchControlsProps) {
  const stop = stops[currentStopIndex] ?? stops[0];
  const slideMeta = slides.find((s) => s.slideIndex === stop.slideIndex) ?? slides[0];
  const progress = stops.length > 1 ? (currentStopIndex / (stops.length - 1)) * 100 : 100;
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";

  const stopCountInSlide = stops.filter((s) => s.slideIndex === stop.slideIndex).length;

  return (
    <>
      {/* 1. Ultra-discreet 2px top progress bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2.5px] bg-black/5 dark:bg-white/10">
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full ${isDark ? "bg-white/85" : "bg-[#465568]"}`}
        />
      </div>

      {/* 2. Discreet bottom presenter HUD (auto-dims when idle, reveals cleanly on hover) */}
      <div
        className={`fixed inset-x-0 bottom-4 z-40 flex items-center justify-between px-5 transition-opacity duration-500 ${
          hudDimmed && !showGrid && !showHelp ? "opacity-25 hover:opacity-100" : "opacity-100"
        }`}
      >
        {/* Left: Active Slide & Camera Stop indicator */}
        <div
          className={`flex items-center gap-3 rounded-full border px-3.5 py-1.5 text-xs backdrop-blur-xl transition-colors ${
            isDark
              ? "border-white/15 bg-[#0F141B]/65 text-white/90"
              : "border-[#CCD0D4] bg-white/80 text-[#465568] shadow-sm"
          }`}
        >
          <span className="font-mono text-[11px] font-semibold tracking-wider opacity-75">
            {slideMeta.code}/13
          </span>
          <span className="h-3 w-px bg-current opacity-20" />
          <span className="max-w-[280px] truncate font-medium">{stop.focusLabel}</span>
          {stopCountInSlide > 1 && (
            <span
              className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                isDark ? "bg-white/12 text-white/80" : "bg-[#465568]/10 text-[#465568]"
              }`}
            >
              cam {stop.stopIndex + 1}/{stopCountInSlide}
            </span>
          )}
        </div>

        {/* Right: Presenter action pills */}
        <div
          className={`flex items-center gap-1 rounded-full border p-1 backdrop-blur-xl transition-colors ${
            isDark
              ? "border-white/15 bg-[#0F141B]/65 text-white/90"
              : "border-[#CCD0D4] bg-white/80 text-[#465568] shadow-sm"
          }`}
        >
          <button
            type="button"
            onClick={onPrev}
            disabled={currentStopIndex === 0}
            aria-label="Stop précédent"
            title="Précédent (←)"
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-current/10 disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <span className="px-1.5 font-mono text-[11px] opacity-70">
            {currentStopIndex + 1}/{stops.length}
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={currentStopIndex === stops.length - 1}
            aria-label="Stop suivant"
            title="Suivant (→ ou Espace)"
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-current/10 disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <span className="mx-0.5 h-4 w-px bg-current opacity-15" />

          <button
            type="button"
            onClick={onToggleGrid}
            aria-label="Grille des slides"
            title="Grille rapide des slides (G)"
            className={`flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-current/10 ${
              showGrid ? "bg-current/15" : ""
            }`}
          >
            <Grid2x2 className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onCycleThemeOverride}
            aria-label="Basculer le thème"
            title={`Thème (D) : ${themeOverride === "auto" ? "Auto scène" : themeOverride === "dark" ? "Forcé sombre" : "Forcé clair"}`}
            className="flex h-8 items-center gap-1 rounded-full px-2 text-[11px] font-medium transition hover:bg-current/10"
          >
            {themeOverride === "auto" ? (
              <Sparkles className="h-3.5 w-3.5" />
            ) : themeOverride === "dark" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {themeOverride === "auto" ? "Auto" : themeOverride === "dark" ? "Sombre" : "Clair"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? "Quitter le plein écran" : "Plein écran"}
            title="Plein écran (F)"
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-current/10"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onToggleHelp}
            aria-label="Raccourcis clavier"
            title="Raccourcis (?)"
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-current/10"
          >
            <HelpCircle className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 3. Quick Slide Overview Grid Modal (G) */}
      <AnimatePresence>
        {showGrid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F141B]/75 p-6 backdrop-blur-md"
            onClick={onToggleGrid}
          >
            <motion.div
              initial={{ scale: 0.95, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 8, opacity: 0 }}
              transition={CAMERA_SPRINGS.whip}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/15 bg-[#141B24] p-6 text-white shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                    SparkX Hackathon · Navigation Présentateur
                  </p>
                  <h2 className="mt-1 text-xl font-semibold">
                    Plan de la présentation HomeInspector ({slides.length} scènes)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onToggleGrid}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                  aria-label="Fermer la grille"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {slides.map((s) => {
                  const isActive = s.slideIndex === stop.slideIndex;
                  const count = stops.filter((st) => st.slideIndex === s.slideIndex).length;
                  return (
                    <button
                      key={s.slideIndex}
                      type="button"
                      onClick={() => {
                        onJumpToSlide(s.slideIndex);
                        onToggleGrid();
                      }}
                      className={`group flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                        isActive
                          ? "border-white bg-[#465568] text-white shadow-lg"
                          : "border-white/10 bg-white/[0.04] text-white/90 hover:border-white/30 hover:bg-white/[0.08]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between text-[11px]">
                        <span className="font-mono font-semibold opacity-70">{s.code}</span>
                        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/75">
                          {s.phase}
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-semibold">{s.title}</h3>
                      <p className="mt-1 line-clamp-2 text-xs text-white/65">{s.subtitle}</p>
                      <div className="mt-3 flex w-full items-center justify-between text-[10px] text-white/50">
                        <span>{count} stop{count > 1 ? "s" : ""} caméra</span>
                        <span className="text-[#34D399]">Prêt · 3D</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Keyboard & Clicker Shortcuts Modal (?) */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F141B]/70 p-6 backdrop-blur-sm"
            onClick={onToggleHelp}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={CAMERA_SPRINGS.whip}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-white/15 bg-[#141B24] p-6 text-white shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base font-semibold">Contrôles Live Présentateur</h3>
                <button
                  type="button"
                  onClick={onToggleHelp}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2.5 text-xs text-white/80">
                {[
                  ["→ / Espace / PageDown", "Camera Stop suivant (compatible Clicker)"],
                  ["← / PageUp / Retour", "Camera Stop précédent"],
                  ["Shift + → / ←", "Sauter directement à la slide suivante / précédente"],
                  ["G", "Ouvrir / fermer la grille rapide des 13 slides"],
                  ["F", "Activer / quitter le mode Plein Écran"],
                  ["D", "Basculer le thème (Auto scène / Clair / Sombre)"],
                  ["Home / End", "Revenir au début / aller à la fin"],
                ].map(([key, desc]) => (
                  <div key={key} className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                    <kbd className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white">
                      {key}
                    </kbd>
                    <span className="text-right text-white/70">{desc}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
