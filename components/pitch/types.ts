export type PitchTheme = "light" | "dark" | "slate";

export type CameraSpringPreset =
  | "cinematic"
  | "whip"
  | "rackFocus"
  | "tactilePop"
  | "fanOut"
  | "dollySlow";

export type SlideTransitionKind =
  | "portalZoom"
  | "perspectiveFlip"
  | "bentoPullback"
  | "fanSplit"
  | "whipPan"
  | "ribbonBurst"
  | "liquidWave"
  | "darkShutter"
  | "lightFlash"
  | "orbitalHub"
  | "radialIris"
  | "pricingFlip"
  | "gravityCascade";

export interface CameraPose {
  /** Horizontal translation in logical 1280x720 stage pixels */
  x: number;
  /** Vertical translation in logical 1280x720 stage pixels */
  y: number;
  /** Zoom factor (1 = full 1280x720 slide, >1 = Dolly-In macro zoom, <1 = Dolly-Out overview) */
  scale: number;
  /** Pitch rotation in degrees (3D tilt forward/backward) */
  rotateX: number;
  /** Yaw rotation in degrees (3D pan/orbit angle) */
  rotateY: number;
  /** Roll rotation in degrees (micro dutch angle for kinetic emphasis) */
  rotateZ: number;
  /** Optional depth perspective in px (default 1400) */
  perspective?: number;
  /** Optional stage-level motion/depth blur in px (default 0) */
  blur?: number;
  /** Subtle vignette opacity (0..1) */
  vignette?: number;
}

export interface CameraStop {
  id: string;
  /** 0 = Intro 3D FSBM, 1..13 = Slides from HouseInspector doc 2.pdf */
  slideIndex: number;
  /** Local stop index within that slide (0-based) */
  stopIndex: number;
  /** Short French label shown in the discreet presenter HUD */
  focusLabel: string;
  /** Target DOM/logical focus element id inside the active slide */
  focusTargetId?: string;
  /** Scene mood (auto-controls background & typography contrast) */
  theme: PitchTheme;
  /** 3D Virtual Camera coordinates & lens state */
  camera: CameraPose;
  /** Calibrated spring preset from the 4 reference videos */
  spring: CameraSpringPreset;
  /** Optional short cue for the speaker */
  speakerCue?: string;
}

export interface PitchSlideMeta {
  slideIndex: number;
  code: string;
  phase: string;
  title: string;
  subtitle: string;
  defaultTheme: PitchTheme;
  implementedInStep: number;
}

export type ThemeOverride = "auto" | "light" | "dark";
