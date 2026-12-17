"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import PitchCameraRig from "./PitchCameraRig";
import PitchControls from "./PitchControls";
import {
  getSceneVariants,
  resolveSlideTransition,
  SlideTransitionOverlay,
} from "./SlideTransitionFX";
import Scene00IntroFSBM from "./scenes/Scene00IntroFSBM";
import Scene01Hero from "./scenes/Scene01Hero";
import Scene02Solution from "./scenes/Scene02Solution";
import Scene03Canvas from "./scenes/Scene03Canvas";
import Scene04Segments from "./scenes/Scene04Segments";
import Scene05Valeur from "./scenes/Scene05Valeur";
import Scene05bLaboVirtuel from "./scenes/Scene05bLaboVirtuel";
import Scene06Canaux from "./scenes/Scene06Canaux";
import Scene07Relations from "./scenes/Scene07Relations";
import Scene08Ressources from "./scenes/Scene08Ressources";
import Scene09Activites from "./scenes/Scene09Activites";
import Scene10Partenaires from "./scenes/Scene10Partenaires";
import Scene11Couts from "./scenes/Scene11Couts";
import Scene12Revenus from "./scenes/Scene12Revenus";
import Scene13Merci from "./scenes/Scene13Merci";
import { CAMERA_STOPS, PITCH_SLIDES } from "./stops";
import type { PitchTheme, SlideTransitionKind, ThemeOverride } from "./types";

interface SlideTransitionState {
  key: number;
  direction: 1 | -1;
  kind: SlideTransitionKind;
}

export default function PitchStage() {
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [themeOverride, setThemeOverride] = useState<ThemeOverride>("auto");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [hudDimmed, setHudDimmed] = useState(false);
  const [slideTx, setSlideTx] = useState<SlideTransitionState>({
    key: 0,
    direction: 1,
    kind: "portalZoom",
  });

  const prevSlideRef = useRef<number>(0);
  const idleTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const stops = CAMERA_STOPS;
  const slides = PITCH_SLIDES;
  const activeStop = stops[currentStopIndex] ?? stops[0];

  const effectiveTheme: PitchTheme =
    themeOverride === "auto" ? activeStop.theme : themeOverride;

  // Detect slide changes and trigger bespoke directional transition + shared-element morphs
  const commitStopIndex = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(stops.length - 1, nextIndex));
      const nextSlide = stops[clamped]?.slideIndex ?? 0;
      const prevSlide = prevSlideRef.current;

      if (nextSlide !== prevSlide) {
        const dir: 1 | -1 = nextSlide > prevSlide ? 1 : -1;
        const kind = resolveSlideTransition(prevSlide, nextSlide);
        prevSlideRef.current = nextSlide;
        setSlideTx((prev) => ({ key: prev.key + 1, direction: dir, kind }));
      }
      setCurrentStopIndex(clamped);
    },
    [stops]
  );

  // Read initial hash (#stop=N) on mount
  useEffect(() => {
    const match = window.location.hash.match(/stop=(\d+)/);
    if (match) {
      const idx = Number.parseInt(match[1], 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < stops.length) {
        prevSlideRef.current = stops[idx]?.slideIndex ?? 0;
        setCurrentStopIndex(idx);
      }
    }
  }, [stops]);

  // Keep hash synced for seamless reload during rehearsal
  useEffect(() => {
    try {
      window.history.replaceState(null, "", `#stop=${currentStopIndex}`);
    } catch {
      // ignore in restricted environments
    }
  }, [currentStopIndex]);

  const goNext = useCallback(() => {
    commitStopIndex(currentStopIndex + 1);
  }, [commitStopIndex, currentStopIndex]);

  const goPrev = useCallback(() => {
    commitStopIndex(currentStopIndex - 1);
  }, [commitStopIndex, currentStopIndex]);

  const jumpToSlide = useCallback(
    (targetSlideIndex: number) => {
      const idx = stops.findIndex((s) => s.slideIndex === targetSlideIndex);
      if (idx !== -1) commitStopIndex(idx);
    },
    [stops, commitStopIndex]
  );

  const jumpRelativeSlide = useCallback(
    (delta: 1 | -1) => {
      const uniqueSlides = Array.from(new Set(stops.map((s) => s.slideIndex))).sort((a, b) => a - b);
      const pos = uniqueSlides.indexOf(activeStop.slideIndex);
      if (pos === -1) return;
      const nextSlide = uniqueSlides[Math.max(0, Math.min(uniqueSlides.length - 1, pos + delta))];
      jumpToSlide(nextSlide);
    },
    [stops, activeStop.slideIndex, jumpToSlide]
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore if fullscreen denied
    }
  }, []);

  const cycleThemeOverride = useCallback(() => {
    setThemeOverride((prev) =>
      prev === "auto" ? "light" : prev === "light" ? "dark" : "auto"
    );
  }, []);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Auto-dim HUD after 3.2s of pointer inactivity
  useEffect(() => {
    const wake = () => {
      setHudDimmed(false);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => setHudDimmed(true), 3200);
    };
    wake();
    window.addEventListener("mousemove", wake, { passive: true });
    window.addEventListener("pointerdown", wake, { passive: true });
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      window.removeEventListener("mousemove", wake);
      window.removeEventListener("pointerdown", wake);
    };
  }, []);

  // Live Presenter Keyboard & Clicker Controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "Escape") {
        setShowGrid(false);
        setShowHelp(false);
        return;
      }

      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setShowHelp(false);
        setShowGrid((v) => !v);
        return;
      }

      if (e.key === "?" || (e.key === "/" && e.shiftKey)) {
        e.preventDefault();
        setShowGrid(false);
        setShowHelp((v) => !v);
        return;
      }

      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        void toggleFullscreen();
        return;
      }

      if (e.key === "d" || e.key === "D") {
        e.preventDefault();
        cycleThemeOverride();
        return;
      }

      if (showGrid || showHelp) return;

      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        if (e.shiftKey && e.key === "ArrowRight") {
          jumpRelativeSlide(1);
        } else {
          goNext();
        }
      } else if (e.key === "ArrowLeft" || e.key === "PageUp" || e.key === "Backspace") {
        e.preventDefault();
        if (e.shiftKey && e.key === "ArrowLeft") {
          jumpRelativeSlide(-1);
        } else {
          goPrev();
        }
      } else if (e.key === "Home") {
        e.preventDefault();
        commitStopIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        commitStopIndex(stops.length - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    showGrid,
    showHelp,
    goNext,
    goPrev,
    jumpRelativeSlide,
    toggleFullscreen,
    cycleThemeOverride,
    commitStopIndex,
    stops.length,
  ]);

  const renderActiveScene = () => {
    switch (activeStop.slideIndex) {
      case 0:
        return <Scene00IntroFSBM stop={activeStop} onRequestNext={goNext} />;
      case 1:
        return <Scene01Hero stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 2:
        return <Scene02Solution stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 3:
        return <Scene03Canvas stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 4:
        return <Scene04Segments stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 5:
        return <Scene05Valeur stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 5.5:
        return <Scene05bLaboVirtuel stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 6:
        return <Scene06Canaux stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 7:
        return <Scene07Relations stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 8:
        return <Scene08Ressources stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 9:
        return <Scene09Activites stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 10:
        return <Scene10Partenaires stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 11:
        return <Scene11Couts stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 12:
        return <Scene12Revenus stop={activeStop} effectiveTheme={effectiveTheme} />;
      case 13:
      default:
        return (
          <Scene13Merci
            stop={activeStop}
            onRestart={() => commitStopIndex(0)}
          />
        );
    }
  };

  const sceneVariants = getSceneVariants(slideTx.kind, slideTx.direction);

  return (
    <LayoutGroup id="homeinspector-pitch-morph">
      <main
        className="relative h-dvh w-screen overflow-hidden"
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
          touchStartXRef.current = null;
          if (Math.abs(dx) > 48) {
            if (dx < 0) goNext();
            else goPrev();
          }
        }}
      >
        <PitchCameraRig
          camera={activeStop.camera}
          spring={activeStop.spring}
          theme={effectiveTheme}
        >
          {/* popLayout enables true overlapping slide-to-slide transitions & shared layoutId icon morphing */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={`slide-scene-${activeStop.slideIndex}`}
              initial={sceneVariants.initial}
              animate={sceneVariants.animate}
              exit={sceneVariants.exit}
              style={{ transformStyle: "preserve-3d" }}
              className="absolute inset-0 h-full w-full will-change-transform"
            >
              {renderActiveScene()}
            </motion.div>
          </AnimatePresence>
        </PitchCameraRig>

        {/* Full-screen fleeting transition FX (Liquid Wave, Iris Portal, Contrast Shutter, Whip Streak) */}
        <SlideTransitionOverlay
          transitionKey={slideTx.key}
          kind={slideTx.kind}
          direction={slideTx.direction}
        />

        <PitchControls
          stops={stops}
          slides={slides}
          currentStopIndex={currentStopIndex}
          effectiveTheme={effectiveTheme}
          themeOverride={themeOverride}
          isFullscreen={isFullscreen}
          showGrid={showGrid}
          showHelp={showHelp}
          hudDimmed={hudDimmed}
          onPrev={goPrev}
          onNext={goNext}
          onJumpToSlide={jumpToSlide}
          onToggleFullscreen={toggleFullscreen}
          onToggleGrid={() => {
            setShowHelp(false);
            setShowGrid((v) => !v);
          }}
          onToggleHelp={() => {
            setShowGrid(false);
            setShowHelp((v) => !v);
          }}
          onCycleThemeOverride={cycleThemeOverride}
        />
      </main>
    </LayoutGroup>
  );
}
