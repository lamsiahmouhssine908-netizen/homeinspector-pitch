"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Bluetooth,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Megaphone,
  Server,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
  DepthBackdropGlyph,
  FocusBrackets,
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  OrbitMicroIcon,
  RackFocusCard,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene08RessourcesProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

export default function Scene08Ressources({ stop, effectiveTheme }: Scene08RessourcesProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isOverview = !target || target === "res-flip" || target === "res-overview";

  const isMat = target === "res-materielles";
  const isHum = target === "res-humaines";
  const isFin = target === "res-financieres";

  const cardSurface = isDark
    ? "border-white/12 bg-[#171E28]/95 text-white shadow-[0_22px_54px_rgba(0,0,0,0.52)]"
    : "border-[#CCD0D4] bg-white text-[#465568] shadow-[0_14px_34px_rgba(70,85,104,0.09)]";

  const subPillSurface = isDark
    ? "border-white/10 bg-white/[0.05] text-white/90"
    : "border-[#E4E7EC] bg-[#F9FAFC] text-[#465568]";

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border px-12 py-10 transition-colors duration-500 ${
        isDark
          ? "border-white/12 bg-[#0F141B] text-white"
          : "border-[#CCD0D4]/75 bg-[#F4F4F4] text-[#465568]"
      }`}
    >
      {/* Ambient Tech Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #10B981 0%, transparent 72%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #465568 0%, transparent 72%)" }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <motion.span
              layoutId="hi-morph-phase"
              transition={MORPH_LAYOUT_SPRING}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
                isDark
                  ? "border-white/18 bg-white/8 text-[#34D399]"
                  : "border-[#CCD0D4] bg-white text-[#465568]"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              Phase 2 · Opérations
            </motion.span>
            <span className="text-[11px] font-medium opacity-60">
              Socle Technologique, Humain &amp; Financier
            </span>
          </div>
          <h2 className="mt-2.5 text-[36px] font-bold leading-none tracking-[-0.03em]">
            <KineticTitle
              text="5. Ressources Clés"
              accentWords={["Ressources"]}
              accentClass="text-[#34D399]"
            />
          </h2>
        </div>

        <motion.div layoutId="hi-morph-logo" transition={MORPH_LAYOUT_SPRING}>
          <HomeInspectorLogo
            variant="lockup"
            tone={isDark ? "light" : "dark"}
            className="h-6 w-auto"
            priority
          />
        </motion.div>
      </div>

      {/* Main 3 Pillar Cards (exact height 436px) */}
      <div className="relative z-10 grid h-[436px] w-full grid-cols-3 gap-6">
        {/* PILLAR 1: MATÉRIELLES (Receives hi-morph-orb from Slide 7 Step 03 CPU!) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.14 }}
          className="h-full"
        >
          <RackFocusCard
            state={isOverview ? "neutral" : isMat ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border p-6 transition-all ${cardSurface} ${
              isMat
                ? "border-[#10B981]/75 ring-2 ring-[#10B981]/40 shadow-[0_26px_64px_rgba(16,185,129,0.2)]"
                : ""
            }`}
          >
            <OrbitMicroIcon active={isMat} position="top-right" delay={0.12}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-sky-500 text-white shadow-lg">
                <Bluetooth className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>

            <div>
              <div className="flex items-center justify-between">
                <DepthBackdropGlyph active={isMat}>
                  <Cpu className="h-40 w-40 text-[#34D399]" strokeWidth={1.0} />
                </DepthBackdropGlyph>
                <MorphIconOrb
                  layoutId="hi-icon-1"
                  active={isMat}
                  pulse={isMat}
                  className="relative z-10 h-16 w-16 rounded-2xl bg-[#10B981]/18 text-[#34D399]"
                >
                  <Cpu className="h-8 w-8" strokeWidth={1.9} />
                </MorphIconOrb>
                <span className="rounded-full border border-current/15 bg-current/[0.06] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider opacity-75">
                  01 · TECH STACK
                </span>
              </div>

              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#34D399]">
                  Matérielles
                </div>
                <h3 className="mt-1 text-[21px] font-bold leading-snug tracking-[-0.02em]">
                  <FocusBrackets active={isMat} compact accentClass="border-[#34D399]">
                    App &amp; Boîtier IoT
                  </FocusBrackets>
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed opacity-75">
                  App mobile, boîtier IoT Bluetooth, serveurs.
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${subPillSurface}`}>
                  <span className="inline-flex items-center gap-2.5 text-xs font-semibold">
                    <Smartphone className="h-4 w-4 text-[#34D399]" />
                    App Mobile &amp; Vision IA
                  </span>
                  <span className="font-mono text-[10px] opacity-65">iOS / Android</span>
                </div>

                <div className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${subPillSurface}`}>
                  <span className="inline-flex items-center gap-2.5 text-xs font-semibold">
                    <Bluetooth className="h-4 w-4 text-sky-400" />
                    Boîtier IoT Bluetooth
                  </span>
                  <span className="font-mono text-[10px] text-[#34D399]">BLE 5.0</span>
                </div>

                <div className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${subPillSurface}`}>
                  <span className="inline-flex items-center gap-2.5 text-xs font-semibold">
                    <Cloud className="h-4 w-4 text-indigo-300" />
                    Serveurs Cloud
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] opacity-65">
                    <Server className="h-3 w-3" /> API &amp; DB
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-current/10 pt-3 text-[10px] font-semibold uppercase tracking-wider opacity-55">
              <span>Infrastructure hybride</span>
              <span className="font-mono">BLE + Cloud</span>
            </div>
          </RackFocusCard>
        </motion.div>

        {/* PILLAR 2: HUMAINES — Équipe HomeInspector (Shared hi-morph-slate) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.22 }}
          className="h-full"
        >
          <RackFocusCard
            layoutId="hi-morph-slate"
            state={isOverview ? "neutral" : isHum ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border p-6 transition-all ${
              isDark
                ? "border-white/22 bg-gradient-to-b from-[#243041] to-[#171E28] text-white shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                : "border-[#465568]/25 bg-[#465568] text-white shadow-[0_22px_54px_rgba(70,85,104,0.3)]"
            } ${isHum ? "ring-2 ring-[#34D399]/75" : ""}`}
          >
            <OrbitMicroIcon active={isHum} position="top-right" delay={0.12}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#10B981] text-white shadow-lg">
                <Sparkles className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </OrbitMicroIcon>

            <div>
              <div className="flex items-center justify-between">
                <DepthBackdropGlyph active={isHum}>
                  <Users className="h-40 w-40 text-white" strokeWidth={1.0} />
                </DepthBackdropGlyph>
                <MorphIconOrb
                  layoutId="hi-icon-2"
                  active={isHum}
                  className="relative z-10 h-16 w-16 rounded-2xl bg-white/14 text-white"
                >
                  <Users className="h-8 w-8" strokeWidth={1.9} />
                </MorphIconOrb>
                <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white/85">
                  02 · TALENTS
                </span>
              </div>

              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#34D399]">
                  Humaines
                </div>
                <h3 className="mt-1 text-[21px] font-bold leading-snug tracking-[-0.02em] text-white">
                  <FocusBrackets active={isHum} compact accentClass="border-[#34D399]">
                    Équipe HomeInspector
                  </FocusBrackets>
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                  Équipe technique, gestion, commercial.
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  { pole: "Tech", role: "IA, Mobile, IoT embarqué & Cloud", Icon: Code2 },
                  { pole: "Gestion", role: "Produit, qualité & certification OMS", Icon: Briefcase },
                  { pole: "Commercial", role: "Prospection agences & promoteurs", Icon: Megaphone },
                ].map((item, idx) => {
                  const PoleIcon = item.Icon;
                  return (
                    <motion.div
                      key={item.pole}
                      animate={isHum ? { x: [0, 3, 0] } : { x: 0 }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      className="flex items-center gap-3 rounded-xl border border-white/14 bg-white/[0.07] px-3.5 py-2.5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/20 text-[#34D399]">
                        <PoleIcon className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white">{item.pole}</div>
                        <div className="truncate text-[11px] text-white/70">{item.role}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[10px] font-semibold uppercase tracking-wider text-white/65">
              <span>Équipe pluridisciplinaire</span>
              <span className="text-[#34D399]">3 pôles</span>
            </div>
          </RackFocusCard>
        </motion.div>

        {/* PILLAR 3: FINANCIÈRES — Budget Dédié */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...CAMERA_SPRINGS.cinematic, delay: 0.3 }}
          className="h-full"
        >
          <RackFocusCard
            state={isOverview ? "neutral" : isFin ? "active" : "dimmed"}
            className={`relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border p-6 transition-all ${cardSurface} ${
              isFin
                ? "border-[#10B981]/75 ring-2 ring-[#10B981]/40 shadow-[0_26px_64px_rgba(16,185,129,0.2)]"
                : ""
            }`}
          >
            <OrbitMicroIcon active={isFin} position="top-right" delay={0.12}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-[#0F141B] shadow-lg">
                <TrendingUp className="h-4 w-4" strokeWidth={2.4} />
              </span>
            </OrbitMicroIcon>

            <div>
              <div className="flex items-center justify-between">
                <DepthBackdropGlyph active={isFin}>
                  <Wallet className="h-40 w-40 text-amber-300" strokeWidth={1.0} />
                </DepthBackdropGlyph>
                <MorphIconOrb
                  layoutId="hi-icon-3"
                  active={isFin}
                  className="relative z-10 h-16 w-16 rounded-2xl bg-amber-400/15 text-amber-400"
                >
                  <Wallet className="h-8 w-8" strokeWidth={1.9} />
                </MorphIconOrb>
                <span className="rounded-full border border-current/15 bg-current/[0.06] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider opacity-75">
                  03 · CAPITAL
                </span>
              </div>

              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#34D399]">
                  Financières
                </div>
                <h3 className="mt-1 text-[21px] font-bold leading-snug tracking-[-0.02em]">
                  <FocusBrackets active={isFin} compact accentClass="border-[#34D399]">
                    Budget Dédié
                  </FocusBrackets>
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed opacity-75">
                  Budget App, fabrication IoT, communication.
                </p>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  { label: "IoT", detail: "Prototypage & fabrication séries", pct: 45, bar: "bg-[#10B981]" },
                  { label: "App", detail: "Développement, IA & serveurs", pct: 35, bar: "bg-sky-400" },
                  { label: "Communication", detail: "Acquisition B2C & lancement B2B", pct: 20, bar: "bg-amber-400" },
                ].map((alloc, idx) => (
                  <div key={alloc.label} className={`rounded-xl border px-3.5 py-2.5 ${subPillSurface}`}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold">{alloc.label}</span>
                      <span className="text-[10px] opacity-65">{alloc.detail}</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-current/10">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.65, delay: 0.2 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        style={{ width: `${alloc.pct}%`, transformOrigin: "left center" }}
                        className={`h-full rounded-full ${alloc.bar}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-current/10 pt-3 text-[10px] font-semibold uppercase tracking-wider opacity-55">
              <span className="inline-flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-[#34D399]" />
                Allocation maîtrisée
              </span>
              <span className="font-mono">IoT · App · Com</span>
            </div>
          </RackFocusCard>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-current/10 pt-4 text-xs opacity-60">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#34D399]" />
          Ressources dimensionnées pour le lancement Maroc 2030
        </span>
        <span className="font-mono text-[11px]">08 / 13</span>
      </div>
    </div>
  );
}
