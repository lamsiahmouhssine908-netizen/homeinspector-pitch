"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BadgeDollarSign,
  Boxes,
  Handshake,
  HeartHandshake,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import HomeInspectorLogo from "../HomeInspectorLogo";
import {
  CAMERA_SPRINGS,
  FocusBrackets,
  HighlightSweep,
  KineticTitle,
  MORPH_LAYOUT_SPRING,
  MorphIconOrb,
  RackFocusCard,
} from "../motion";
import type { CameraStop, PitchTheme } from "../types";

interface Scene03CanvasProps {
  stop: CameraStop;
  effectiveTheme: PitchTheme;
}

type FocusState = "neutral" | "active" | "dimmed";

function getBlockState(targetId: string | undefined, blockId: string): FocusState {
  if (!targetId || targetId === "bmc-overview" || targetId === "bmc-synthesis") {
    return "neutral";
  }
  return targetId === blockId ? "active" : "dimmed";
}

function BlockNumberPill({
  num,
  active,
  inverted,
}: {
  num: number;
  active: boolean;
  inverted?: boolean;
}) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold transition-colors ${
        active
          ? "bg-[#10B981] text-white shadow-sm"
          : inverted
            ? "bg-white/20 text-white"
            : "bg-[#465568]/10 text-[#465568] dark:bg-white/12 dark:text-white/85"
      }`}
    >
      {num}
    </span>
  );
}

function BlockHeaderIcon({
  children,
  inverted = false,
  active = false,
}: {
  children: React.ReactNode;
  inverted?: boolean;
  active?: boolean;
}) {
  return (
    <span
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-colors ${
        inverted
          ? "bg-white/16 text-[#34D399]"
          : active
            ? "bg-[#10B981]/18 text-[#059669] dark:text-[#34D399]"
            : "bg-[#465568]/10 text-[#465568] dark:bg-white/10 dark:text-white/85"
      }`}
    >
      {children}
    </span>
  );
}

export default function Scene03Canvas({ stop, effectiveTheme }: Scene03CanvasProps) {
  const isDark = effectiveTheme === "dark" || effectiveTheme === "slate";
  const target = stop.focusTargetId;
  const isSynthesis = target === "bmc-synthesis";
  const activeBlockNum =
    target && target.startsWith("bmc-") && /^bmc-\d/.test(target)
      ? Number.parseInt(target.split("-")[1], 10)
      : null;

  const baseCard = isDark
    ? "border-white/12 bg-[#171E28]/92 text-white shadow-[0_10px_28px_rgba(0,0,0,0.42)]"
    : "border-[#CCD0D4] bg-white text-[#465568] shadow-[0_8px_22px_rgba(70,85,104,0.07)]";

  const activeRing = (isActive: boolean, isValueHero = false) =>
    isActive
      ? isValueHero
        ? "border-white/75 ring-2 ring-[#34D399]/75 shadow-[0_26px_64px_rgba(70,85,104,0.45)]"
        : isDark
          ? "border-[#10B981]/80 bg-[#1E2735] ring-2 ring-[#10B981]/45 shadow-[0_20px_54px_rgba(0,0,0,0.6)]"
          : "border-[#465568] bg-[#FFFFFF] ring-2 ring-[#465568]/30 shadow-[0_22px_52px_rgba(70,85,104,0.22)]"
      : isSynthesis
        ? isDark
          ? "border-white/25 ring-1 ring-[#10B981]/30"
          : "border-[#465568]/45 ring-1 ring-[#465568]/12"
        : "";

  const b1Active = target === "bmc-1-segments";
  const b2Active = target === "bmc-2-valeur";
  const b3Active = target === "bmc-3-canaux";
  const b4Active = target === "bmc-4-relations";
  const b5Active = target === "bmc-5-ressources";
  const b6Active = target === "bmc-6-activites";
  const b7Active = target === "bmc-7-partenaires";
  const b8Active = target === "bmc-8-couts";
  const b9Active = target === "bmc-9-revenus";

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border px-8 py-5 transition-colors duration-500 ${
        isDark
          ? "border-white/12 bg-[#0F141B] text-white"
          : "border-[#CCD0D4]/75 bg-[#F4F4F4] text-[#465568]"
      }`}
    >
      {/* Top Header (height 56px) */}
      <div className="relative z-10 flex h-[56px] shrink-0 items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-[26px] font-bold leading-none tracking-[-0.03em]">
              <KineticTitle text="Business model canvas" accentWords={["canvas"]} accentClass="text-[#10B981]" />
            </h2>
            <motion.span
              layoutId="hi-morph-phase"
              transition={MORPH_LAYOUT_SPRING}
              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                isSynthesis
                  ? "border-[#10B981]/50 bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]"
                  : isDark
                    ? "border-white/15 bg-white/8 text-white/75"
                    : "border-[#CCD0D4] bg-white text-[#636F7F]"
              }`}
            >
              {activeBlockNum
                ? `Bloc ${activeBlockNum} / 9`
                : isSynthesis
                  ? "Modèle Complet · 9/9"
                  : "Vue Globale · 9 Blocs"}
            </motion.span>
          </div>
          <p className="mt-1 text-xs font-medium opacity-75">
            Modèle :{" "}
            <HighlightSweep
              active={isSynthesis || !activeBlockNum}
              delay={0.14}
              color={isDark ? "rgba(255,255,255,0.14)" : "rgba(70,85,104,0.12)"}
              className="font-semibold"
            >
              Hybride B2C (Pay-per-use) &amp; B2B (SaaS + IoT)
            </HighlightSweep>
          </p>
        </div>

        <motion.div layoutId="hi-morph-logo" transition={MORPH_LAYOUT_SPRING}>
          <HomeInspectorLogo
            variant="lockup"
            tone={isDark ? "light" : "dark"}
            className="h-5 w-auto"
            priority
          />
        </motion.div>
      </div>

      {/* Phase Ribbons Strip */}
      <div className="relative z-10 my-1.5 grid h-[18px] shrink-0 grid-cols-5 gap-[10px] text-[9px] font-bold uppercase tracking-[0.18em]">
        <div
          className={`col-span-2 flex items-center justify-center rounded-full border ${
            activeBlockNum && [5, 6, 7].includes(activeBlockNum)
              ? "border-[#10B981]/50 bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]"
              : isDark
                ? "border-white/12 bg-white/[0.05] text-white/60"
                : "border-[#CCD0D4] bg-white/80 text-[#636F7F]"
          }`}
        >
          Phase 2 · Opérations
        </div>
        <div
          className={`col-span-1 flex items-center justify-center gap-1 rounded-full ${
            b2Active || isSynthesis
              ? "bg-[#465568] text-white shadow-sm ring-1 ring-[#10B981]/60"
              : "bg-[#465568] text-white"
          }`}
        >
          <Star className="h-2.5 w-2.5 fill-current text-[#34D399]" />
          <span>Phase 1 · Cœur de Valeur</span>
        </div>
        <div
          className={`col-span-2 flex items-center justify-center rounded-full border ${
            activeBlockNum && [1, 3, 4].includes(activeBlockNum)
              ? "border-[#10B981]/50 bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]"
              : isDark
                ? "border-white/12 bg-white/[0.05] text-white/60"
                : "border-[#CCD0D4] bg-white/80 text-[#636F7F]"
          }`}
        >
          Phase 1 · Marché &amp; Valeur
        </div>
      </div>

      {/* TOP 5-COLUMN BMC GRID (exact height 428px) */}
      <div className="relative z-10 grid h-[428px] shrink-0 grid-cols-5 gap-[10px]">
        {/* COL 1: BLOCK 7 — Partenaires Clés */}
        <RackFocusCard
          state={getBlockState(target, "bmc-7-partenaires")}
          className={`flex h-full flex-col justify-between rounded-[18px] border p-3.5 transition-all ${baseCard} ${activeRing(b7Active)}`}
        >
          <div>
            <div className="flex items-center justify-between gap-1.5 border-b border-current/10 pb-2">
              <div className="flex items-center gap-2">
                <BlockHeaderIcon active={b7Active}>
                  <Handshake className="h-3.5 w-3.5" strokeWidth={2.2} />
                </BlockHeaderIcon>
                <h3 className="text-[12px] font-bold tracking-tight">Partenaires Clés</h3>
              </div>
              <BlockNumberPill num={7} active={b7Active} />
            </div>

            <div className="mt-2.5 space-y-2.5 text-[10.5px] leading-[1.35]">
              <div>
                <div className="font-bold">Électronique &amp; 3D</div>
                <p className="opacity-75">Capteurs &amp; coques pour le boîtier IoT.</p>
              </div>
              <div>
                <div className="font-bold">Données</div>
                <p className="opacity-75">Météo, qualité de l&apos;air &amp; cartes.</p>
              </div>
              <div>
                <div className="font-bold">Paiement &amp; Livraison</div>
                <p className="opacity-75">
                  <FocusBrackets active={b7Active} compact accentClass="border-[#10B981]">
                    <span className="font-bold text-[#465568] dark:text-white">CMI</span>
                  </FocusBrackets>{" "}
                  en ligne &amp; sociétés de livraison.
                </p>
              </div>
              <div>
                <div className="font-bold">Promotion</div>
                <p className="opacity-75">Créateurs &amp; associations étudiantes.</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-current/10 pt-2 text-[9px] font-semibold uppercase tracking-wider opacity-55">
            <span>Écosystème</span>
            <span>4 pôles</span>
          </div>
        </RackFocusCard>

        {/* COL 2: BLOCK 6 (top) + BLOCK 5 (bottom) */}
        <div className="flex h-full flex-col gap-[10px]">
          <RackFocusCard
            state={getBlockState(target, "bmc-6-activites")}
            className={`flex h-[209px] flex-col justify-between rounded-[18px] border p-3.5 transition-all ${baseCard} ${activeRing(b6Active)}`}
          >
            <div>
              <div className="flex items-center justify-between gap-1.5 border-b border-current/10 pb-1.5">
                <div className="flex items-center gap-2">
                  <BlockHeaderIcon active={b6Active}>
                    <Activity className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </BlockHeaderIcon>
                  <h3 className="text-[12px] font-bold tracking-tight">Activités Clés</h3>
                </div>
                <BlockNumberPill num={6} active={b6Active} />
              </div>

              <ul className="mt-2 space-y-1.5 text-[10.5px] leading-[1.3]">
                <li>
                  <span className="font-bold">• Évaluer :</span>{" "}
                  <FocusBrackets active={b6Active} compact accentClass="border-[#10B981]">
                    <span className="font-semibold">7 critères</span>
                  </FocusBrackets>{" "}
                  &amp; Home Score.
                </li>
                <li>
                  <span className="font-bold">• Certifier :</span> Badge « Vérifié ».
                </li>
                <li>
                  <span className="font-bold">• IoT :</span> Fabriquer, calibrer &amp; tester.
                </li>
                <li>
                  <span className="font-bold">• Clients :</span> Promouvoir &amp; suivre.
                </li>
              </ul>
            </div>
          </RackFocusCard>

          <RackFocusCard
            state={getBlockState(target, "bmc-5-ressources")}
            className={`flex h-[209px] flex-col justify-between rounded-[18px] border p-3.5 transition-all ${baseCard} ${activeRing(b5Active)}`}
          >
            <div>
              <div className="flex items-center justify-between gap-1.5 border-b border-current/10 pb-1.5">
                <div className="flex items-center gap-2">
                  <MorphIconOrb
                    layoutId="hi-icon-2"
                    active={b5Active}
                    className="h-6 w-6 rounded-lg bg-[#465568]/10 text-[#465568] dark:bg-white/10 dark:text-white/85"
                  >
                    <Boxes className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </MorphIconOrb>
                  <h3 className="text-[12px] font-bold tracking-tight">Ressources Clés</h3>
                </div>
                <BlockNumberPill num={5} active={b5Active} />
              </div>

              <ul className="mt-2 space-y-2 text-[10.5px] leading-[1.32]">
                <li>
                  <span className="font-bold">• Matérielles :</span> App,{" "}
                  <FocusBrackets active={b5Active} compact accentClass="border-[#10B981]">
                    <span className="font-semibold">boîtier IoT</span>
                  </FocusBrackets>{" "}
                  &amp; serveurs.
                </li>
                <li>
                  <span className="font-bold">• Humaines :</span> Tech, gestion &amp; commercial.
                </li>
                <li>
                  <span className="font-bold">• Financières :</span> Budget App, IoT &amp; com.
                </li>
              </ul>
            </div>
          </RackFocusCard>
        </div>

        {/* COL 3: BLOCK 2 — Proposition de Valeur (Shared hi-morph-slate + hi-morph-orb!) */}
        <RackFocusCard
          layoutId="hi-morph-slate"
          state={getBlockState(target, "bmc-2-valeur")}
          className={`flex h-full flex-col justify-between rounded-[18px] border border-[#465568]/30 bg-[#465568] p-3.5 text-white shadow-[0_14px_34px_rgba(70,85,104,0.28)] transition-all ${activeRing(b2Active, true)}`}
        >
          <div>
            <div className="flex items-center justify-between gap-1.5 border-b border-white/15 pb-2">
              <div className="flex items-center gap-2">
                <MorphIconOrb
                  layoutId="hi-morph-orb"
                  active={b2Active}
                  className="h-7 w-7 rounded-lg bg-white/16 text-[#34D399]"
                >
                  <Sparkles className="h-4 w-4" strokeWidth={2.2} />
                </MorphIconOrb>
                <h3 className="text-[12px] font-bold tracking-tight">Proposition de Valeur</h3>
              </div>
              <BlockNumberPill num={2} active={b2Active} inverted />
            </div>

            <div className="mt-2.5 space-y-3 text-[10.5px] leading-[1.35]">
              <div className="rounded-xl bg-white/[0.09] p-2.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#34D399]">
                  B2C (100% Smartphone)
                </div>
                <ul className="mt-1.5 space-y-1 text-white/90">
                  <li>
                    • Labo virtuel de poche :{" "}
                    <FocusBrackets active={b2Active} compact accentClass="border-[#34D399]">
                      <span className="font-bold text-white">7 critères</span>
                    </FocusBrackets>{" "}
                    objectifs avant location/achat.
                  </li>
                  <li>• Home Score + alertes Profil Santé (ex. asthme).</li>
                </ul>
              </div>

              <div className="rounded-xl bg-white/[0.09] p-2.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                  B2B (2 Niveaux)
                </div>
                <ul className="mt-1.5 space-y-1 text-white/90">
                  <li>
                    <span className="font-semibold text-white">• Standard :</span> Pré-diagnostics
                    rapides sur App (sans badge).
                  </li>
                  <li>
                    <span className="font-semibold text-white">• Certifié (IoT) :</span> Mesures
                    physiques &amp; Badge « Logement Vérifié ».
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-black/20 px-2.5 py-1.5 text-[10px] font-semibold text-white/90">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#34D399]" />
              Badge « Logement Vérifié »
            </span>
          </div>
        </RackFocusCard>

        {/* COL 4: BLOCK 4 (top) + BLOCK 3 (bottom) */}
        <div className="flex h-full flex-col gap-[10px]">
          <RackFocusCard
            state={getBlockState(target, "bmc-4-relations")}
            className={`flex h-[209px] flex-col justify-between rounded-[18px] border p-3.5 transition-all ${baseCard} ${activeRing(b4Active)}`}
          >
            <div>
              <div className="flex items-center justify-between gap-1.5 border-b border-current/10 pb-1.5">
                <div className="flex items-center gap-2">
                  <BlockHeaderIcon active={b4Active}>
                    <HeartHandshake className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </BlockHeaderIcon>
                  <h3 className="text-[12px] font-bold tracking-tight">Relations Clients</h3>
                </div>
                <BlockNumberPill num={4} active={b4Active} />
              </div>

              <div className="mt-2 space-y-2 text-[10.5px] leading-[1.34]">
                <div>
                  <span className="font-bold">B2C :</span>{" "}
                  <FocusBrackets active={b4Active} compact accentClass="border-[#10B981]">
                    <span className="font-semibold">1er essai gratuit</span>
                  </FocusBrackets>
                  , self-service &amp; alertes santé.
                </div>
                <div>
                  <span className="font-bold">B2B :</span> Accès en ligne (Std) ; onboarding,
                  formation IoT &amp; SAV (Certifié).
                </div>
              </div>
            </div>
          </RackFocusCard>

          <RackFocusCard
            state={getBlockState(target, "bmc-3-canaux")}
            className={`flex h-[209px] flex-col justify-between rounded-[18px] border p-3.5 transition-all ${baseCard} ${activeRing(b3Active)}`}
          >
            <div>
              <div className="flex items-center justify-between gap-1.5 border-b border-current/10 pb-1.5">
                <div className="flex items-center gap-2">
                  <BlockHeaderIcon active={b3Active}>
                    <Megaphone className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </BlockHeaderIcon>
                  <h3 className="text-[12px] font-bold tracking-tight">Canaux</h3>
                </div>
                <BlockNumberPill num={3} active={b3Active} />
              </div>

              <ul className="mt-2 space-y-2 text-[10.5px] leading-[1.34]">
                <li>
                  <span className="font-bold">• Digital :</span> App iOS/Android, TikTok, Instagram,
                  Facebook &amp;{" "}
                  <FocusBrackets active={b3Active} compact accentClass="border-[#10B981]">
                    <span className="font-semibold">LinkedIn</span>
                  </FocusBrackets>
                  .
                </li>
                <li>
                  <span className="font-bold">• B2B :</span> Prospection directe &amp; Badge sur
                  portails immo.
                </li>
              </ul>
            </div>
          </RackFocusCard>
        </div>

        {/* COL 5: BLOCK 1 — Segments Clients */}
        <RackFocusCard
          state={getBlockState(target, "bmc-1-segments")}
          className={`flex h-full flex-col justify-between rounded-[18px] border p-3.5 transition-all ${baseCard} ${activeRing(b1Active)}`}
        >
          <div>
            <div className="flex items-center justify-between gap-1.5 border-b border-current/10 pb-2">
              <div className="flex items-center gap-2">
                <MorphIconOrb
                  layoutId="hi-icon-1"
                  active={b1Active}
                  className="h-6 w-6 rounded-lg bg-[#465568]/10 text-[#465568] dark:bg-white/10 dark:text-white/85"
                >
                  <Users className="h-3.5 w-3.5" strokeWidth={2.2} />
                </MorphIconOrb>
                <h3 className="text-[12px] font-bold tracking-tight">Segments Clients</h3>
              </div>
              <BlockNumberPill num={1} active={b1Active} />
            </div>

            <div className="mt-2.5 space-y-3 text-[10.5px] leading-[1.36]">
              <div
                className={`rounded-xl border p-2.5 ${
                  isDark ? "border-white/10 bg-white/[0.04]" : "border-[#E4E7EC] bg-[#F9FAFC]"
                }`}
              >
                <div className="font-bold">B2C — Particuliers</div>
                <p className="mt-0.5 opacity-75">
                  Locataires &amp; acheteurs (étudiants, jeunes actifs, familles).
                </p>
              </div>

              <div
                className={`rounded-xl border p-2.5 ${
                  b1Active
                    ? "border-[#10B981]/45 bg-[#10B981]/10"
                    : isDark
                      ? "border-white/10 bg-white/[0.04]"
                      : "border-[#E4E7EC] bg-[#F9FAFC]"
                }`}
              >
                <div className="font-bold">
                  <FocusBrackets active={b1Active} compact accentClass="border-[#10B981]">
                    Profils Santé
                  </FocusBrackets>
                </div>
                <p className="mt-0.5 opacity-80">Personnes sensibles : asthme &amp; allergies.</p>
              </div>

              <div
                className={`rounded-xl border p-2.5 ${
                  isDark ? "border-white/10 bg-white/[0.04]" : "border-[#E4E7EC] bg-[#F9FAFC]"
                }`}
              >
                <div className="font-bold">B2B — Professionnels</div>
                <p className="mt-0.5 opacity-75">
                  Agences immobilières &amp; promoteurs immobiliers.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-current/10 pt-2 text-[9px] font-semibold uppercase tracking-wider opacity-55">
            <span>Cible Hybride</span>
            <span>B2C + B2B</span>
          </div>
        </RackFocusCard>
      </div>

      {/* BOTTOM 2-COLUMN FINANCE ROW (exact height 150px) */}
      <div className="relative z-10 mt-[10px] grid h-[150px] shrink-0 grid-cols-2 gap-[10px]">
        {/* BLOCK 8 — Structure de Coûts */}
        <RackFocusCard
          state={getBlockState(target, "bmc-8-couts")}
          className={`flex h-full flex-col justify-between rounded-[18px] border px-4 py-3 transition-all ${baseCard} ${activeRing(b8Active)}`}
        >
          <div className="flex items-center justify-between border-b border-current/10 pb-1.5">
            <div className="flex items-center gap-2">
              <BlockHeaderIcon active={b8Active}>
                <Wallet className="h-3.5 w-3.5" strokeWidth={2.2} />
              </BlockHeaderIcon>
              <h3 className="text-[12.5px] font-bold tracking-tight">Structure de Coûts</h3>
              <span className="rounded-full bg-current/8 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider opacity-70">
                Phase 3 · Finance
              </span>
            </div>
            <BlockNumberPill num={8} active={b8Active} />
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[10.5px] leading-[1.3]">
            <div>
              <span className="font-bold">Hardware IoT :</span> Composants &amp; assemblage{" "}
              <FocusBrackets active={b8Active} compact accentClass="border-[#10B981]">
                <span className="font-mono font-bold text-[#465568] dark:text-[#34D399]">
                  ~230–400 DH/u
                </span>
              </FocusBrackets>
              .
            </div>
            <div>
              <span className="font-bold">Tech :</span> Dév., Cloud, maintenance &amp; APIs.
            </div>
            <div>
              <span className="font-bold">Opérations :</span> Livraison boîtiers, support &amp; SAV.
            </div>
            <div>
              <span className="font-bold">Croissance :</span> Pub digitale B2C &amp; prospection B2B.
            </div>
          </div>
        </RackFocusCard>

        {/* BLOCK 9 — Flux de Revenus */}
        <RackFocusCard
          state={getBlockState(target, "bmc-9-revenus")}
          className={`flex h-full flex-col justify-between rounded-[18px] border px-4 py-3 transition-all ${baseCard} ${activeRing(b9Active)}`}
        >
          <div className="flex items-center justify-between border-b border-current/10 pb-1.5">
            <div className="flex items-center gap-2">
              <MorphIconOrb
                layoutId="hi-icon-3"
                active={b9Active}
                className="h-6 w-6 rounded-lg bg-[#10B981]/14 text-[#10B981]"
              >
                <BadgeDollarSign className="h-3.5 w-3.5" strokeWidth={2.2} />
              </MorphIconOrb>
              <h3 className="text-[12.5px] font-bold tracking-tight">Flux de Revenus</h3>
              <span className="rounded-full bg-[#10B981]/14 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#059669] dark:text-[#34D399]">
                Marge immédiate
              </span>
            </div>
            <BlockNumberPill num={9} active={b9Active} />
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[10.5px] leading-[1.35]">
            <div className="space-y-1">
              <div className="font-bold">B2C Pay-per-use</div>
              <div>
                1er diagnostic :{" "}
                <span className="font-semibold text-[#059669] dark:text-[#34D399]">Gratuit</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span>Acte :</span>
                <FocusBrackets active={b9Active} compact accentClass="border-[#10B981]">
                  <span className="font-mono font-bold">19 DH</span>
                </FocusBrackets>
                <span>· Pack 3 :</span>
                <FocusBrackets active={b9Active} compact accentClass="border-[#10B981]">
                  <span className="font-mono font-bold">49 DH</span>
                </FocusBrackets>
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-bold">B2B · 2 Offres &amp; Évolution</div>
              <div className="flex flex-wrap items-center gap-1">
                <span>Std :</span>
                <FocusBrackets active={b9Active} compact accentClass="border-[#10B981]">
                  <span className="font-mono font-bold">149 DH/m</span>
                </FocusBrackets>
                <span>· Certifié :</span>
                <FocusBrackets active={b9Active} compact accentClass="border-[#10B981]">
                  <span className="font-mono font-bold">490 + 299/799 DH/m</span>
                </FocusBrackets>
              </div>
              <div className="opacity-75">
                <span className="font-semibold">Évolution :</span> Rapports certifiés &amp; Data Insights.
              </div>
            </div>
          </div>
        </RackFocusCard>
      </div>

      {/* Synthesis Floating Pill on Stop 3.10 */}
      {isSynthesis && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={CAMERA_SPRINGS.tactilePop}
          className="pointer-events-none absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/25 bg-[#465568]/95 px-5 py-2 text-xs font-semibold text-white shadow-[0_18px_48px_rgba(15,20,27,0.42)] backdrop-blur-xl"
        >
          <TrendingUp className="h-4 w-4 text-[#34D399]" />
          <span>Cohérence Hybride : Acquisition B2C Gratuite → Certification IoT B2B → Data Insights</span>
        </motion.div>
      )}
    </div>
  );
}
