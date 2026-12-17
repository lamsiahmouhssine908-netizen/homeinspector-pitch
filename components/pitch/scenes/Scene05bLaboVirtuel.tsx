"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Bluetooth,
  CheckCircle2,
  Cpu,
  Droplets,
  ExternalLink,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Thermometer,
  Volume2,
  Wind,
  X,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  RackFocusCard,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene05bLaboVirtuelProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

type ScenarioKey = "optimal" | "humid" | "polluted";

interface ScenarioSpec {
  key: ScenarioKey;
  label: string;
  shortTag: string;
  tempC: number;
  rh: number;
  aqi: number;
  lux: number;
  summary: string;
}

const SCENARIOS: Record<ScenarioKey, ScenarioSpec> = {
  optimal: {
    key: "optimal",
    label: "Appart. Optimal",
    shortTag: "VERIFIE OK",
    tempC: 21.5,
    rh: 48,
    aqi: 32,
    lux: 580,
    summary: "Ensoleillement idéal, air sain, humidité maîtrisée",
  },
  humid: {
    key: "humid",
    label: "Piège Humidité",
    shortTag: "ALERTE HUM",
    tempC: 18.2,
    rh: 84,
    aqi: 55,
    lux: 110,
    summary: "Risque moisissures & asthme (point de rosée critique)",
  },
  polluted: {
    key: "polluted",
    label: "Air Pollué",
    shortTag: "ALERTE AIR",
    tempC: 26.8,
    rh: 62,
    aqi: 178,
    lux: 260,
    summary: "COV / gaz élevés détectés sur MQ-2 · Buzzer actif",
  },
};

function computeDewPoint(tempC: number, rh: number): number {
  const a = 17.625;
  const b = 243.04;
  const alpha = Math.log(rh / 100) + (a * tempC) / (b + tempC);
  return (b * alpha) / (a - alpha);
}

function computeHomeScore(tempC: number, rh: number, aqi: number, lux: number): number {
  let score = 100;
  if (rh > 70) score -= Math.floor((rh - 70) * 1.5);
  else if (rh < 30) score -= Math.floor((30 - rh) * 0.8);
  if (aqi > 50) score -= Math.floor((aqi - 50) * 0.35);
  if (tempC < 17 || tempC > 27) score -= 10;
  if (lux < 150) score -= 12;
  return Math.max(0, Math.min(100, score));
}

export default function Scene05bLaboVirtuel({ stop }: Scene05bLaboVirtuelProps) {
  const [scenario, setScenario] = useState<ScenarioKey>("optimal");
  const [simModalOpen, setSimModalOpen] = useState(false);

  const target = stop.focusTargetId;
  const isOverview = !target || target === "lab-overview" || target === "lab-demo";
  const isDemoStop = target === "lab-demo";

  const active = SCENARIOS[scenario];

  const telemetry = useMemo(() => {
    const dew = computeDewPoint(active.tempC, active.rh);
    const score = computeHomeScore(active.tempC, active.rh, active.aqi, active.lux);
    const alertHum = active.rh >= 70;
    const alertAir = active.aqi >= 120;
    const alert = alertHum || alertAir;
    const mq2V = 0.2 + ((active.aqi - 15) / 235) * 2.95;
    const rLdr = 50000 / Math.pow(Math.max(active.lux, 10) / 50, 0.75);
    const ldrV = 3.3 * (10000 / (rLdr + 10000));
    const status =
      alertHum && alertAir
        ? "ALERTE_ASTHME_CRITIQUE"
        : alertHum
          ? "ALERTE_HUMIDITE"
          : alertAir
            ? "ALERTE_QUALITE_AIR"
            : "OPTIMAL";
    const badge = score >= 70 && !alert ? "VERIFIE" : "NON_VERIFIE";
    const oledLine5 =
      alertHum && alertAir
        ? "ALERTE: HUM + AIR !"
        : alertHum
          ? "ALERTE: HUMIDITE !"
          : alertAir
            ? "ALERTE: AIR POLLUE !"
            : "STATUT: VERIFIE OK";

    return {
      dew: Number(dew.toFixed(1)),
      score,
      alertHum,
      alertAir,
      alert,
      mq2V: Number(mq2V.toFixed(2)),
      ldrV: Number(ldrV.toFixed(2)),
      status,
      badge,
      oledLine5,
    };
  }, [active]);

  const sensorState = isOverview ? "neutral" : target === "lab-sensors" ? "active" : "dimmed";
  const coreState = isOverview ? "neutral" : target === "lab-esp32" ? "active" : "dimmed";
  const bleState = isOverview ? "neutral" : target === "lab-ble" ? "active" : "dimmed";

  const pulseColor = telemetry.alert ? "#F43F5E" : "#10B981";
  const ringCircumference = 2 * Math.PI * 36;
  const ringOffset = ringCircumference * (1 - telemetry.score / 100);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/12 bg-[#0B1017] px-11 py-8 text-white">
      {/* Ambient PCB grid & radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(rgba(52,211,153,0.18) 1px, transparent 1px), linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px, 64px 64px, 64px 64px",
        }}
      />
      <motion.div
        animate={{
          background: telemetry.alert
            ? "radial-gradient(circle at 50% 45%, rgba(244,63,94,0.18), transparent 62%)"
            : "radial-gradient(circle at 50% 45%, rgba(16,185,129,0.16), transparent 62%)",
        }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <motion.span
            layoutId="hi-morph-phase"
            transition={MORPH_LAYOUT_SPRING}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300"
          >
            <Cpu className="h-3 w-3" />
            Démonstration Technique · Labo Virtuel &amp; Boîtier IoT
          </motion.span>
          <h2 className="mt-2 text-[32px] font-bold leading-none tracking-[-0.03em] text-white">
            <KineticTitle
              text="Comment fonctionne le Labo Virtuel ?"
              accentWords={["Labo", "Virtuel"]}
              accentClass="text-[#34D399]"
            />
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-300">
            <span
              className={`h-2 w-2 rounded-full ${
                telemetry.alert ? "animate-ping bg-rose-400" : "animate-pulse bg-emerald-400"
              }`}
            />
            ESP32 DevKit V1 · BLE 5.0
          </div>
          <motion.div layoutId="hi-morph-logo" transition={MORPH_LAYOUT_SPRING}>
            <HomeInspectorLogo variant="lockup" tone="light" className="h-6 w-auto" priority />
          </motion.div>
        </div>
      </div>

      {/* Main 12-Column Hardware Pipeline */}
      <div className="relative z-10 grid h-[452px] grid-cols-12 items-stretch gap-5">
        {/* Animated Connecting Signal Lines behind columns */}
        <svg
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          viewBox="0 0 1192 452"
          fill="none"
          preserveAspectRatio="none"
        >
          {/* Left Sensors -> Center ESP32 */}
          {[80, 226, 372].map((y, idx) => (
            <g key={y}>
              <path
                d={`M 382 ${y} C 412 ${y}, 406 226, 430 226`}
                stroke={pulseColor}
                strokeOpacity="0.28"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <motion.circle
                r="3.5"
                fill={pulseColor}
                initial={{ offsetDistance: "0%" }}
                animate={{ cx: [382, 408, 430], cy: [y, (y + 226) / 2, 226], opacity: [0, 1, 0] }}
                transition={{
                  duration: telemetry.alert ? 1.0 : 1.7,
                  repeat: Infinity,
                  delay: idx * 0.35,
                  ease: "easeInOut",
                }}
              />
            </g>
          ))}
          {/* Center ESP32 -> Right BLE JSON */}
          <path
            d="M 762 226 L 810 226"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeDasharray="5 4"
          />
          <motion.circle
            r="4"
            fill="#38BDF8"
            animate={{ cx: [762, 810], cy: [226, 226], opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          />
        </svg>

        {/* COLUMN 1 (4 cols): 3 PHYSICAL SENSORS */}
        <RackFocusCard
          state={sensorState}
          className="relative z-10 col-span-4 flex flex-col justify-between rounded-[22px] border border-white/12 bg-[#121924]/92 p-4 shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                Étape 01 · Acquisition
              </p>
              <h3 className="text-[16px] font-bold text-white">3 Capteurs Physiques</h3>
            </div>
            <span className="rounded-md bg-white/8 px-2 py-0.5 font-mono text-[10px] text-slate-300">
              3.3V / ADC 12-bit
            </span>
          </div>

          <div className="mt-3 flex flex-1 flex-col justify-between gap-2.5">
            {/* Sensor 1: DHT22 */}
            <div
              className={`rounded-2xl border p-3 transition-colors ${
                telemetry.alertHum
                  ? "border-rose-400/50 bg-rose-500/10"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <motion.div
                    layoutId="hi-icon-1"
                    transition={MORPH_LAYOUT_SPRING}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300"
                  >
                    <Thermometer className="h-4 w-4" />
                  </motion.div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-bold text-white">DHT22</span>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-amber-300">
                        GPIO4
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400">Température · Humidité · Rosée</p>
                  </div>
                </div>
                <Droplets
                  className={`h-4 w-4 ${telemetry.alertHum ? "text-rose-400" : "text-sky-400"}`}
                />
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5 font-mono text-[11px]">
                <div className="rounded-lg bg-black/30 px-2 py-1 text-center">
                  <div className="text-[9px] text-slate-400">TEMP</div>
                  <div className="font-bold text-white">{active.tempC.toFixed(1)}°C</div>
                </div>
                <div className="rounded-lg bg-black/30 px-2 py-1 text-center">
                  <div className="text-[9px] text-slate-400">RH</div>
                  <div
                    className={`font-bold ${telemetry.alertHum ? "text-rose-400" : "text-emerald-300"}`}
                  >
                    {active.rh}%
                  </div>
                </div>
                <div className="rounded-lg bg-black/30 px-2 py-1 text-center">
                  <div className="text-[9px] text-slate-400">ROSÉE</div>
                  <div className="font-bold text-sky-300">{telemetry.dew}°C</div>
                </div>
              </div>
            </div>

            {/* Sensor 2: MQ-2 */}
            <div
              className={`rounded-2xl border p-3 transition-colors ${
                telemetry.alertAir
                  ? "border-rose-400/50 bg-rose-500/10"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <motion.div
                    layoutId="hi-icon-2"
                    transition={MORPH_LAYOUT_SPRING}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300"
                  >
                    <Wind className="h-4 w-4" />
                  </motion.div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-bold text-white">MQ-2 Gaz &amp; Air</span>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-purple-300">
                        GPIO34
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400">Qualité de l&apos;air · Indice AQI</p>
                  </div>
                </div>
                <Activity
                  className={`h-4 w-4 ${telemetry.alertAir ? "text-rose-400" : "text-purple-300"}`}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between rounded-lg bg-black/30 px-2.5 py-1.5 font-mono text-[11px]">
                <span className="text-slate-400">
                  ADC <strong className="text-white">{telemetry.mq2V}V</strong>
                </span>
                <span
                  className={`font-bold ${
                    telemetry.alertAir ? "text-rose-400" : "text-emerald-300"
                  }`}
                >
                  AQI {active.aqi}
                </span>
              </div>
            </div>

            {/* Sensor 3: LDR */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <motion.div
                    layoutId="hi-icon-3"
                    transition={MORPH_LAYOUT_SPRING}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300"
                  >
                    <Sun className="h-4 w-4" />
                  </motion.div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-bold text-white">LDR Luminosité</span>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-orange-300">
                        GPIO35
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400">Ensoleillement · Pont diviseur 10kΩ</p>
                  </div>
                </div>
                <span className="font-mono text-[12px] font-bold text-amber-300">
                  {active.lux} Lux
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  animate={{ width: `${Math.min(100, (active.lux / 800) * 100)}%` }}
                  transition={CAMERA_SPRINGS.tactilePop}
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-200"
                />
              </div>
            </div>
          </div>
        </RackFocusCard>

        {/* COLUMN 2 (4 cols): ESP32 CORE + OLED SSD1306 + LEDs + BUZZER */}
        <RackFocusCard
          state={coreState}
          className="relative z-10 col-span-4 flex flex-col justify-between rounded-[22px] border border-emerald-400/25 bg-[#101824]/95 p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <motion.div
                layoutId="hi-morph-orb"
                transition={MORPH_LAYOUT_SPRING}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/35"
              >
                <Cpu className="h-5 w-5" />
              </motion.div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300">
                  Étape 02 · Traitement Embarqué
                </p>
                <h3 className="text-[16px] font-bold text-white">ESP32 DevKit V1 + OLED</h3>
              </div>
            </div>
          </div>

          {/* OLED SSD1306 Live Screen */}
          <div className="mt-3 rounded-2xl border-2 border-slate-700 bg-[#05090F] p-3 shadow-inner">
            <div className="mb-1.5 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.14em] text-slate-400">
              <span>OLED SSD1306 · 128×64</span>
              <span>I2C SDA:21 / SCL:22</span>
            </div>
            <div className="rounded-lg border border-cyan-400/30 bg-[#04121E] px-3 py-2.5 font-mono text-[11px] leading-[1.55] text-cyan-300 shadow-[inset_0_0_24px_rgba(34,211,238,0.16)]">
              <div className="flex items-center justify-between border-b border-cyan-400/25 pb-1 font-bold text-cyan-200">
                <span>POCKET LAB</span>
                <span>SCORE:{telemetry.score}</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span>T:{active.tempC.toFixed(1)}C</span>
                <span>RH:{active.rh}%</span>
              </div>
              <div className="flex justify-between">
                <span>Ros:{telemetry.dew}C</span>
                <span>AQI:{active.aqi}</span>
              </div>
              <div className="flex justify-between">
                <span>Lux:{active.lux}</span>
                <span className="text-sky-300">BLE:ON</span>
              </div>
              <div
                className={`mt-1.5 border-t border-cyan-400/25 pt-1 text-center font-bold ${
                  telemetry.alert ? "text-rose-400" : "text-emerald-300"
                }`}
              >
                {telemetry.oledLine5}
              </div>
            </div>
          </div>

          {/* Hardware LEDs + Piezo Buzzer */}
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                LEDs Statut (220Ω)
              </div>
              <div className="mt-2 flex items-center justify-around">
                <div className="flex flex-col items-center gap-1">
                  <span
                    className={`h-3.5 w-3.5 rounded-full transition-all ${
                      !telemetry.alert
                        ? "bg-emerald-400 shadow-[0_0_14px_#34D399]"
                        : "bg-emerald-950 ring-1 ring-white/10"
                    }`}
                  />
                  <span className="font-mono text-[9px] text-slate-300">OK · 25</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span
                    className={`h-3.5 w-3.5 rounded-full transition-all ${
                      telemetry.alert
                        ? "animate-pulse bg-rose-500 shadow-[0_0_16px_#F43F5E]"
                        : "bg-rose-950 ring-1 ring-white/10"
                    }`}
                  />
                  <span className="font-mono text-[9px] text-slate-300">ERR · 26</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="h-3.5 w-3.5 animate-pulse rounded-full bg-sky-400 shadow-[0_0_14px_#38BDF8]" />
                  <span className="font-mono text-[9px] text-slate-300">BLE · 27</span>
                </div>
              </div>
            </div>

            <div
              className={`relative overflow-hidden rounded-xl border p-2.5 transition-colors ${
                telemetry.alert
                  ? "border-rose-400/45 bg-rose-500/12"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Buzzer · GPIO18
                </span>
                <Volume2
                  className={`h-3.5 w-3.5 ${
                    telemetry.alert ? "animate-bounce text-rose-400" : "text-slate-500"
                  }`}
                />
              </div>
              <div className="mt-2 font-mono text-[11px] font-bold">
                {telemetry.alert ? (
                  <span className="text-rose-300">2200 Hz · ACTIF</span>
                ) : (
                  <span className="text-slate-400">Silencieux</span>
                )}
              </div>
              <p className="mt-0.5 text-[9px] text-slate-400">
                {telemetry.alert ? "Alerte sonore immédiate" : "Aucune anomalie"}
              </p>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between rounded-xl bg-white/[0.05] px-3 py-2 text-[10px] text-slate-300">
            <span className="flex items-center gap-1.5 font-medium">
              <Radio className="h-3.5 w-3.5 text-emerald-400" />
              Boucle temps réel : <strong className="text-white">1.5 s</strong>
            </span>
            <span className="font-mono text-[10px] text-emerald-300">115200 baud</span>
          </div>
        </RackFocusCard>

        {/* COLUMN 3 (4 cols): BLE GATT JSON -> HOME SCORE & VERIFIED BADGE */}
        <RackFocusCard
          state={bleState}
          className="relative z-10 col-span-4 flex flex-col justify-between rounded-[22px] border border-white/15 bg-[#1C2736]/95 p-4 shadow-xl"
        >
          <motion.div
            layoutId="hi-morph-slate"
            transition={MORPH_LAYOUT_SPRING}
            className="flex items-center justify-between border-b border-white/10 pb-2.5"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300">
                Étape 03 · App &amp; Certification
              </p>
              <h3 className="text-[16px] font-bold text-white">BLE GATT → Home Score</h3>
            </div>
            <Bluetooth className="h-5 w-5 text-sky-400" />
          </motion.div>

          {/* Live Score Gauge + Verified Badge */}
          <div className="mt-3 flex items-center gap-4 rounded-2xl border border-white/10 bg-black/25 p-3">
            <div className="relative flex h-[86px] w-[86px] shrink-0 items-center justify-center">
              <svg className="-rotate-90 h-[86px] w-[86px]" viewBox="0 0 88 88">
                <circle
                  cx="44"
                  cy="44"
                  r="36"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="7"
                  fill="none"
                />
                <motion.circle
                  cx="44"
                  cy="44"
                  r="36"
                  stroke={telemetry.alert ? "#F43F5E" : "#10B981"}
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={ringCircumference}
                  animate={{ strokeDashoffset: ringOffset }}
                  transition={CAMERA_SPRINGS.cinematic}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-[22px] font-bold leading-none text-white">
                  {telemetry.score}
                </span>
                <span className="text-[9px] font-semibold text-slate-400">/100</span>
              </div>
            </div>

            <div className="flex-1">
              <div
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${
                  telemetry.badge === "VERIFIE"
                    ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40"
                    : "bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40"
                }`}
              >
                {telemetry.badge === "VERIFIE" ? (
                  <ShieldCheck className="h-3.5 w-3.5" />
                ) : (
                  <ShieldAlert className="h-3.5 w-3.5" />
                )}
                {telemetry.badge === "VERIFIE" ? "Logement Vérifié" : "Non Vérifié"}
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-slate-300">{active.summary}</p>
            </div>
          </div>

          {/* Live BLE GATT JSON Stream */}
          <div className="mt-3 flex-1 rounded-2xl border border-sky-400/20 bg-[#060B12] p-3 font-mono text-[10.5px] leading-[1.55] text-slate-200">
            <div className="mb-1.5 flex items-center justify-between text-[9px] uppercase tracking-[0.14em] text-sky-400">
              <span>Trame BLE GATT JSON</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
                LIVE
              </span>
            </div>
            <pre className="whitespace-pre-wrap text-[10px] text-sky-200/95">
{`{
  "temp_c": ${active.tempC.toFixed(1)},
  "humidity": ${active.rh.toFixed(1)},
  "dew_point": ${telemetry.dew},
  "aqi": ${active.aqi},
  "lux": ${active.lux},
  "score": ${telemetry.score},
  "status": "${telemetry.status}",
  "badge": "${telemetry.badge}"
}`}
            </pre>
          </div>
        </RackFocusCard>
      </div>

      {/* Interactive Live Jury Bar */}
      <div
        className={`relative z-20 flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all ${
          isDemoStop
            ? "border-emerald-400/50 bg-emerald-500/12 shadow-[0_0_28px_rgba(16,185,129,0.2)]"
            : "border-white/12 bg-white/[0.04]"
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300">
            Scénarios Live Jury :
          </span>
          {(["optimal", "humid", "polluted"] as ScenarioKey[]).map((key) => {
            const item = SCENARIOS[key];
            const isSelected = scenario === key;
            return (
              <button
                key={key}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setScenario(key);
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                  isSelected
                    ? key === "optimal"
                      ? "border-emerald-400 bg-emerald-500/25 text-emerald-200 shadow-sm"
                      : key === "humid"
                        ? "border-amber-400 bg-amber-500/25 text-amber-200 shadow-sm"
                        : "border-rose-400 bg-rose-500/25 text-rose-200 shadow-sm"
                    : "border-white/12 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {key === "optimal" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : key === "humid" ? (
                  <Droplets className="h-3.5 w-3.5" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5" />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSimModalOpen(true);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/20 px-3.5 py-1.5 text-[11px] font-bold text-sky-200 transition-colors hover:bg-sky-500/35"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Simulateur Complet ESP32 (Wokwi &amp; Multimètre)
        </button>
      </div>

      {/* Fullscreen Interactive Simulator Modal Overlay */}
      <AnimatePresence>
        {simModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            className="absolute inset-0 z-50 flex flex-col bg-[#070B11]/96 p-3 backdrop-blur-md"
          >
            <div className="mb-2 flex items-center justify-between px-2">
              <div className="flex items-center gap-2 text-[12px] font-bold text-white">
                <Cpu className="h-4 w-4 text-emerald-400" />
                Simulateur Électronique Complet — Boîtier IoT ESP32 (100% Hors-Ligne)
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/pitch/iot/simulateur_electronique_esp32.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-white/20"
                >
                  <ExternalLink className="h-3 w-3" />
                  Nouvel onglet
                </a>
                <button
                  type="button"
                  onClick={() => setSimModalOpen(false)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-400/40 bg-rose-500/20 px-2.5 py-1 text-[11px] font-bold text-rose-200 hover:bg-rose-500/35"
                >
                  <X className="h-3.5 w-3.5" />
                  Fermer
                </button>
              </div>
            </div>
            <iframe
              src="/pitch/iot/simulateur_electronique_esp32.html"
              title="Simulateur Électronique Boîtier IoT ESP32"
              className="h-full w-full flex-1 rounded-xl border border-white/15 bg-[#0b1220]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
