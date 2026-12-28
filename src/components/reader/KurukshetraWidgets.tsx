"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Copy,
  Play,
  Shield,
  Sparkles,
  Swords,
  Zap,
  Layers,
  Box,
  Cpu,
  Sliders,
  CopyPlus,
  GitBranch,
  Target,
  AlertTriangle,
} from "lucide-react";
import { useReader } from "@/components/reader/ReaderContext";

// ---------------------------------------------------------------------------
// 1. ArchetypeTradeoffExplorer (Lesson 1 - zine)
// ---------------------------------------------------------------------------

interface ArchetypeOption {
  id: string;
  label: string;
  shortLabel: string;
  inspiration: string;
  badge: string;
  summary: string;
  metrics: {
    scopeRisk: number;
    combatDepth: number;
    aiFriendliness: number;
    visualSpectacle: number;
  };
  idealFor: string;
  warning: string;
}

const ARCHETYPES: ArchetypeOption[] = [
  {
    id: "duels",
    label: "Tactical 1v1 / Boss Duels",
    shortLabel: "1v1 Duels",
    inspiration: "Ghost of Tsushima duels",
    badge: "RECOMMENDED FOR V1",
    summary:
      "Tight circular arenas focused on telegraphing, parrying, stamina, and dramatic phase transitions between two iconic warriors.",
    metrics: {
      scopeRisk: 22,
      combatDepth: 94,
      aiFriendliness: 92,
      visualSpectacle: 78,
    },
    idealFor: "Shipping a genuinely crunchy, replayable Day 18 or Day 17 prototype in weeks.",
    warning: "Requires razor-sharp hitstop, camera framing, and fair boss telegraphs.",
  },
  {
    id: "linear",
    label: "Linear Set-Piece Missions",
    shortLabel: "Set-Pieces",
    inspiration: "Ryse: Son of Rome",
    badge: "IDEAL FOR V2",
    summary:
      "Guided war corridors with scripted chariot formations, 2–4 enemy skirmishes, and a mini-boss commander capping each chapter.",
    metrics: {
      scopeRisk: 58,
      combatDepth: 76,
      aiFriendliness: 68,
      visualSpectacle: 88,
    },
    idealFor: "Expanding your finished duel engine into cinematic multi-beat war chapters.",
    warning: "Level scripting, pacing triggers, and multi-enemy crowd spacing double QA time.",
  },
  {
    id: "musou",
    label: "One-vs-Thousand (Musou)",
    shortLabel: "Musou",
    inspiration: "Dynasty Warriors",
    badge: "SAVE FOR V3+",
    summary:
      "Sweeping armies of hundreds of soldiers on screen simultaneously with AoE combos, battlefield morale, and sweeping celestial blasts.",
    metrics: {
      scopeRisk: 95,
      combatDepth: 48,
      aiFriendliness: 34,
      visualSpectacle: 98,
    },
    idealFor: "Later milestones once you master GPU instancing, object pooling, and crowd AI.",
    warning: "Biggest Scope Monster trap: frame-rate drops and noodle-like weightless combat.",
  },
];

const METRIC_META: Array<{
  key: keyof ArchetypeOption["metrics"];
  label: string;
  note: string;
  invertGood?: boolean;
}> = [
  { key: "scopeRisk", label: "Scope Risk", note: "Lower is safer for solo V1", invertGood: true },
  { key: "combatDepth", label: "Combat Depth", note: "Skill expression per fight" },
  { key: "aiFriendliness", label: "AI Coding Friendliness", note: "How cleanly agents write it" },
  { key: "visualSpectacle", label: "Visual Spectacle", note: "Instant trailer wow-factor" },
];

export function ArchetypeTradeoffExplorer() {
  const { darkInk, reduceMotion, artTheme, accentPrimary, textOnAccent } = useReader();
  const [selectedId, setSelectedId] = useState<string>("duels");
  const active = useMemo(
    () => ARCHETYPES.find((a) => a.id === selectedId) ?? ARCHETYPES[0],
    [selectedId]
  );

  const surface = darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass;
  const muted = darkInk ? "text-white/70" : "text-slate-600";
  const barTrack = darkInk ? "bg-white/10" : "bg-black/10";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4 }}
      className={`my-8 p-5 sm:p-6 ${surface} max-w-[900px] mx-auto`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <p
            className="text-[11px] font-mono uppercase tracking-[0.16em] mb-1"
            style={{ color: accentPrimary }}
          >
            Interactive Tradeoff Explorer
          </p>
          <h3 className={`${artTheme.headlineClass} text-xl sm:text-2xl font-bold leading-tight`}>
            Three Ways to Build a Kurukshetra Game
          </h3>
        </div>
        <span
          className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-sm"
          style={{ backgroundColor: accentPrimary, color: textOnAccent }}
        >
          {active.badge}
        </span>
      </div>

      {/* Tabs */}
      <div
        className="grid grid-cols-3 gap-2 mb-5"
        role="tablist"
        aria-label="Game archetype options"
      >
        {ARCHETYPES.map((item) => {
          const isActive = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(item.id)}
              className={`min-h-[44px] px-2.5 py-2 text-xs sm:text-sm font-semibold border transition-all text-center rounded-md ${
                isActive
                  ? "shadow-sm"
                  : darkInk
                    ? "border-white/15 hover:border-white/35 bg-white/5"
                    : "border-black/15 hover:border-black/40 bg-black/[0.03]"
              }`}
              style={
                isActive
                  ? {
                      backgroundColor: accentPrimary,
                      borderColor: accentPrimary,
                      color: textOnAccent,
                    }
                  : undefined
              }
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
        >
          <div className="mb-5">
            <p className="text-base sm:text-lg font-semibold leading-snug mb-1">
              {active.label}{" "}
              <span className={`font-normal text-sm ${muted}`}>
                — {active.inspiration}
              </span>
            </p>
            <p className={`text-sm leading-relaxed ${muted}`}>{active.summary}</p>
          </div>

          <div className="space-y-3.5 mb-5">
            {METRIC_META.map((m) => {
              const val = active.metrics[m.key];
              const barColor = m.invertGood
                ? val >= 75
                  ? "#EF4444"
                  : val >= 45
                    ? "#F59E0B"
                    : "#10B981"
                : accentPrimary;
              return (
                <div key={m.key}>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <span className="text-xs sm:text-sm font-semibold">{m.label}</span>
                    <span className="font-mono text-xs tabular-nums font-bold" style={{ color: barColor }}>
                      {val} / 100
                    </span>
                  </div>
                  <div className={`h-3 w-full overflow-hidden rounded-sm ${barTrack}`}>
                    <motion.div
                      initial={false}
                      animate={{ width: `${val}%` }}
                      transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
                      className="h-full rounded-sm"
                      style={{ backgroundColor: barColor }}
                    />
                  </div>
                  <p className={`text-[11px] mt-0.5 ${muted}`}>{m.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className={`p-3 border rounded-md ${darkInk ? "border-emerald-500/30 bg-emerald-500/10" : "border-emerald-600/30 bg-emerald-500/10"}`}>
              <p className="font-mono text-[10px] uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                Best For
              </p>
              <p className="leading-snug">{active.idealFor}</p>
            </div>
            <div className={`p-3 border rounded-md ${darkInk ? "border-amber-500/30 bg-amber-500/10" : "border-amber-600/30 bg-amber-500/10"}`}>
              <p className="font-mono text-[10px] uppercase tracking-wider font-bold text-amber-700 dark:text-amber-400 mb-1">
                Watch Out
              </p>
              <p className="leading-snug">{active.warning}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// 2. CombatFrameScrubber (Lesson 2 - sketchbook)
// ---------------------------------------------------------------------------

export function CombatFrameScrubber() {
  const { darkInk, reduceMotion, artTheme, accentPrimary, accentSecondary, textOnAccent } =
    useReader();
  const [windUp, setWindUp] = useState(280);
  const [activeHitstop, setActiveHitstop] = useState(110);
  const [recovery, setRecovery] = useState(300);
  const [simulating, setSimulating] = useState(false);
  const [playhead, setPlayhead] = useState(0); // 0..100
  const [impactFlash, setImpactFlash] = useState(false);
  const rafRef = useRef<number | null>(null);

  const total = windUp + activeHitstop + recovery;

  const feel = useMemo(() => {
    if (windUp < 140) {
      return {
        name: "Unfair Instant Hit",
        color: "#EF4444",
        verdict:
          "Almost zero telegraph. Players feel cheated because human visual reaction time is ~200ms.",
      };
    }
    if (windUp <= 260 && activeHitstop <= 110 && recovery <= 260) {
      return {
        name: "Snappy Arjuna Arrow / Light Slash",
        color: "#2563EB",
        verdict:
          "Crisp, responsive, and easy to cancel into a dodge. Great for building Astra Gauge safely.",
      };
    }
    if (windUp >= 360 && activeHitstop >= 110 && recovery >= 360) {
      return {
        name: "Heavy Bhima Mace Smash",
        color: "#D97706",
        verdict:
          "Huge readable wind-up, meaty hitstop crunch, and real recovery risk if you whiff.",
      };
    }
    if (windUp > 520 || recovery > 580) {
      return {
        name: "Sluggish / Underwater Swing",
        color: "#7C3AED",
        verdict:
          "Too much dead time—players feel like their button press got ignored by the engine.",
      };
    }
    return {
      name: "Balanced Duelist Strike",
      color: "#10B981",
      verdict:
        "Clear telegraph, satisfying crunch on contact, and fair punishment if spammed blindly.",
    };
  }, [windUp, activeHitstop, recovery]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const stopSliderPropagation = useCallback(
    (e: React.PointerEvent | React.TouchEvent) => {
      e.stopPropagation();
    },
    []
  );

  const simulateStrike = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setSimulating(true);
    setImpactFlash(false);
    setPlayhead(0);

    const visualDuration = Math.max(450, Math.min(1800, total));
    const hitStartRatio = windUp / total;
    const hitEndRatio = (windUp + activeHitstop) / total;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / visualDuration);
      setPlayhead(ratio * 100);
      setImpactFlash(ratio >= hitStartRatio && ratio <= hitEndRatio);
      if (ratio < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setSimulating(false);
        setImpactFlash(false);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [total, windUp, activeHitstop]);

  const windPct = (windUp / total) * 100;
  const activePct = (activeHitstop / total) * 100;
  const recoveryPct = (recovery / total) * 100;

  const surface = darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass;
  const muted = darkInk ? "text-white/70" : "text-slate-600";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4 }}
      className={`my-8 p-5 sm:p-6 ${surface} max-w-[900px] mx-auto`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <p
            className="text-[11px] font-mono uppercase tracking-[0.16em] mb-1"
            style={{ color: accentPrimary }}
          >
            Interactive Timing Lab
          </p>
          <h3 className={`${artTheme.headlineClass} text-xl sm:text-2xl font-bold leading-tight`}>
            Combat Frame Scrubber
          </h3>
        </div>
        <button
          type="button"
          onClick={simulateStrike}
          className="min-h-[44px] px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-transform active:scale-95 rounded-md"
          style={{ backgroundColor: accentPrimary, color: textOnAccent }}
        >
          <Play className="w-4 h-4 fill-current" />
          {simulating ? "Striking..." : "Simulate Strike"}
        </button>
      </div>

      {/* Animated Timeline Bar */}
      <div
        className={`relative p-3 border mb-5 transition-transform duration-75 rounded-md ${
          darkInk ? "border-white/15 bg-black/30" : "border-slate-900/20 bg-slate-100"
        } ${impactFlash && !reduceMotion ? "scale-[1.015] -translate-y-0.5" : ""}`}
      >
        <div className="relative h-10 w-full flex overflow-hidden rounded-sm">
          <div
            style={{ width: `${windPct}%` }}
            className="h-full bg-amber-400/90 flex items-center justify-center text-[10px] font-mono font-bold text-slate-950 overflow-hidden whitespace-nowrap px-1"
          >
            {windPct > 14 ? `WIND ${windUp}ms` : ""}
          </div>
          <div
            style={{ width: `${activePct}%` }}
            className={`h-full bg-rose-500 flex items-center justify-center text-[10px] font-mono font-bold text-white overflow-hidden whitespace-nowrap px-1 transition-all ${
              impactFlash ? "brightness-125 ring-2 ring-yellow-300 inset-0" : ""
            }`}
          >
            {activePct > 12 ? `HIT ${activeHitstop}ms` : ""}
          </div>
          <div
            style={{ width: `${recoveryPct}%` }}
            className="h-full bg-blue-600 flex items-center justify-center text-[10px] font-mono font-bold text-white overflow-hidden whitespace-nowrap px-1"
          >
            {recoveryPct > 14 ? `REC ${recovery}ms` : ""}
          </div>

          {/* Playhead */}
          {(simulating || playhead > 0) && (
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] pointer-events-none"
              style={{ left: `calc(${playhead}% - 2px)` }}
            />
          )}
        </div>

        <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
          <span className={muted}>0 ms</span>
          <span className="font-bold" style={{ color: impactFlash ? "#EF4444" : undefined }}>
            {impactFlash ? "⚡ HITSTOP FREEZE-FRAME!" : `Total Cycle: ${total} ms (${Math.round(total / 16.67)} frames @ 60fps)`}
          </span>
          <span className={muted}>{total} ms</span>
        </div>
      </div>

      {/* 3 Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <label className="block">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-amber-600 dark:text-amber-400">Wind-Up (Telegraph)</span>
            <span className="font-mono tabular-nums">{windUp}ms</span>
          </div>
          <input
            type="range"
            min={60}
            max={650}
            step={10}
            value={windUp}
            onPointerDown={stopSliderPropagation}
            onTouchStart={stopSliderPropagation}
            onChange={(e) => setWindUp(Number(e.target.value))}
            className="w-full h-6 touch-pan-x cursor-pointer accent-amber-500"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-rose-600 dark:text-rose-400">Active + Hitstop</span>
            <span className="font-mono tabular-nums">{activeHitstop}ms</span>
          </div>
          <input
            type="range"
            min={40}
            max={220}
            step={10}
            value={activeHitstop}
            onPointerDown={stopSliderPropagation}
            onTouchStart={stopSliderPropagation}
            onChange={(e) => setActiveHitstop(Number(e.target.value))}
            className="w-full h-6 touch-pan-x cursor-pointer accent-rose-500"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-blue-600 dark:text-blue-400">Recovery Window</span>
            <span className="font-mono tabular-nums">{recovery}ms</span>
          </div>
          <input
            type="range"
            min={100}
            max={700}
            step={10}
            value={recovery}
            onPointerDown={stopSliderPropagation}
            onTouchStart={stopSliderPropagation}
            onChange={(e) => setRecovery(Number(e.target.value))}
            className="w-full h-6 touch-pan-x cursor-pointer accent-blue-600"
          />
        </label>
      </div>

      {/* Classification Readout */}
      <div
        className="p-3.5 border-l-4 rounded-sm"
        style={{
          borderLeftColor: feel.color,
          backgroundColor: darkInk ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.04)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-mono uppercase tracking-wider font-bold" style={{ color: accentSecondary || feel.color }}>
            Live Feel Classification
          </span>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-sm text-white"
            style={{ backgroundColor: feel.color }}
          >
            {feel.name}
          </span>
        </div>
        <p className={`text-xs sm:text-sm leading-relaxed ${muted}`}>{feel.verdict}</p>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// 3. WarriorKitMatrix (Lesson 3 - dossier)
// ---------------------------------------------------------------------------

interface WarriorProfile {
  id: string;
  name: string;
  epithet: string;
  roleTag: string;
  coreFantasy: string;
  signatureRuleTitle: string;
  signatureRule: string;
  weakness: string;
  phaseShift: string;
  stats: {
    range: number;
    mobility: number;
    poise: number;
    astraComplexity: number;
  };
}

const WARRIORS: WarriorProfile[] = [
  {
    id: "arjuna",
    name: "Arjuna",
    epithet: "Wielder of Gandiva",
    roleTag: "PRECISION / RANGED",
    coreFantasy: "Precision & celestial versatility from mid-to-long range.",
    signatureRuleTitle: "Focus Draw",
    signatureRule:
      "Aiming slows time briefly; chaining headshots or weak-point hits charges elemental Astras (Agneyastra, Varunastra).",
    weakness: "Fragile up close; punished heavily if cornered without stamina.",
    phaseShift: "Draws twin elemental arrows that leave burning trail zones across the arena.",
    stats: { range: 96, mobility: 78, poise: 38, astraComplexity: 94 },
  },
  {
    id: "bhishma",
    name: "Bhishma",
    epithet: "Grandsire of Hastinapura",
    roleTag: "FORTRESS / PARRY",
    coreFantasy: "Unstoppable, immovable tactical fortress commanding the center.",
    signatureRuleTitle: "Vow of Resolve",
    signatureRule:
      "Perfect parries reflect arrow volleys and build a massive poise shield; slow movement, devastating counter-strikes.",
    weakness: "Low dodge mobility; vulnerable to rapid flanking pressure.",
    phaseShift: "Drops into a kneeling bastion volley, saturating arcs with rhythmic arrow walls.",
    stats: { range: 82, mobility: 28, poise: 98, astraComplexity: 72 },
  },
  {
    id: "bhima",
    name: "Bhima",
    epithet: "Wolf-Bellied Juggernaut",
    roleTag: "HEAVY / POISE BREAK",
    coreFantasy: "Raw, earth-shattering momentum that crushes shields and stances.",
    signatureRuleTitle: "Crushing Poise",
    signatureRule:
      "Heavy mace swings cannot be interrupted mid-swing (hyper-armor) and shatter enemy guards in one clean connect.",
    weakness: "Long recovery windows—missing a heavy swing leaves him wide open.",
    phaseShift: "Slams the ground to trigger shockwave rings that punish grounded rolling.",
    stats: { range: 36, mobility: 48, poise: 96, astraComplexity: 44 },
  },
  {
    id: "abhimanyu",
    name: "Abhimanyu",
    epithet: "Breaker of the Chakravyuh",
    roleTag: "SPEED / MOMENTUM",
    coreFantasy: "Relentless kinetic speed thriving inside overwhelming chaos.",
    signatureRuleTitle: "Chakravyuh Flow",
    signatureRule:
      "Every consecutive hit or perfect dodge without taking damage increases attack speed and dash distance.",
    weakness: "Low max HP; losing momentum inside a dense formation is fatal.",
    phaseShift: "Chains spinning dash-cuts that weave through ring formations before resetting.",
    stats: { range: 44, mobility: 98, poise: 34, astraComplexity: 68 },
  },
];

export function WarriorKitMatrix() {
  const { darkInk, reduceMotion, artTheme, accentPrimary, accentSecondary } = useReader();
  const [selectedId, setSelectedId] = useState<string>("arjuna");
  const warrior = useMemo(
    () => WARRIORS.find((w) => w.id === selectedId) ?? WARRIORS[0],
    [selectedId]
  );

  const statRows = [
    { label: "Range", value: warrior.stats.range, icon: Target },
    { label: "Mobility", value: warrior.stats.mobility, icon: Zap },
    { label: "Poise / Defense", value: warrior.stats.poise, icon: Shield },
    { label: "Astra Complexity", value: warrior.stats.astraComplexity, icon: Sparkles },
  ];

  const surface = darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass;
  const muted = darkInk ? "text-white/70" : "text-slate-600";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4 }}
      className={`my-8 p-5 sm:p-6 ${surface} max-w-[900px] mx-auto`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-current/15">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: accentPrimary }}>
            DOSSIER // ASYMMETRIC ROSTER MATRIX
          </p>
          <h3 className={`${artTheme.headlineClass} text-xl sm:text-2xl font-bold mt-0.5`}>
            Warrior Kit Comparator
          </h3>
        </div>
        <span
          className="font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border"
          style={{ borderColor: accentPrimary, color: accentPrimary }}
        >
          {warrior.roleTag}
        </span>
      </div>

      {/* Selector tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
        {WARRIORS.map((w) => {
          const isActive = w.id === selectedId;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setSelectedId(w.id)}
              className={`min-h-[44px] px-3 py-2 text-left border transition-all ${
                isActive
                  ? "bg-red-600/15 border-red-500 text-red-400"
                  : darkInk
                    ? "border-white/15 hover:border-white/35 bg-white/[0.02]"
                    : "border-black/15 hover:border-black/40 bg-black/[0.02]"
              }`}
              style={
                isActive
                  ? {
                      borderColor: accentPrimary,
                      backgroundColor: `${accentPrimary}22`,
                      color: darkInk ? "#FAF8F5" : "#111215",
                    }
                  : undefined
              }
            >
              <span className="block font-mono text-[9px] uppercase tracking-widest opacity-70">
                FILE
              </span>
              <span className="block text-sm font-bold">{w.name}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={warrior.id}
          initial={reduceMotion ? false : { opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: -8 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {/* Stats column */}
          <div className="space-y-3.5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider" style={{ color: accentSecondary }}>
                {warrior.epithet}
              </p>
              <p className={`text-sm mt-1 ${muted}`}>{warrior.coreFantasy}</p>
            </div>
            <div className="space-y-3 pt-1">
              {statRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider">
                        <Icon className="w-3.5 h-3.5 opacity-80" />
                        {row.label}
                      </span>
                      <span className="font-mono font-bold tabular-nums">{row.value}</span>
                    </div>
                    <div className={`h-2.5 w-full ${darkInk ? "bg-white/10" : "bg-black/10"}`}>
                      <motion.div
                        initial={false}
                        animate={{ width: `${row.value}%` }}
                        transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
                        className="h-full"
                        style={{ backgroundColor: accentPrimary }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tactical cards column */}
          <div className="space-y-3">
            <div
              className="p-3.5 border-l-2"
              style={{
                borderLeftColor: accentSecondary,
                backgroundColor: darkInk ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
              }}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: accentSecondary }}>
                Signature Rule — {warrior.signatureRuleTitle}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed">{warrior.signatureRule}</p>
            </div>

            <div
              className="p-3.5 border-l-2"
              style={{
                borderLeftColor: accentPrimary,
                backgroundColor: darkInk ? "rgba(239,68,68,0.08)" : "rgba(239,68,68,0.08)",
              }}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest mb-1 inline-flex items-center gap-1" style={{ color: accentPrimary }}>
                <AlertTriangle className="w-3 h-3" />
                Tactical Weakness
              </p>
              <p className="text-xs sm:text-sm leading-relaxed">{warrior.weakness}</p>
            </div>

            <div className={`p-3.5 border ${darkInk ? "border-white/10" : "border-black/15"}`}>
              <p className={`font-mono text-[10px] uppercase tracking-widest mb-1 ${muted}`}>
                Phase-Shift Escalation
              </p>
              <p className="text-xs sm:text-sm leading-relaxed">{warrior.phaseShift}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// 4. UnityMovieSetMap (Lesson 4 - blueprint)
// ---------------------------------------------------------------------------

interface UnityNode {
  id: string;
  name: string;
  metaphor: string;
  icon: typeof Layers;
  kurukshetraExample: string;
  aiWrites: string;
  youTweak: string;
}

const UNITY_NODES: UnityNode[] = [
  {
    id: "scene",
    name: "Scene",
    metaphor: "The Movie Set",
    icon: Layers,
    kurukshetraExample:
      "Your Kurukshetra Day 18 arena: dusty terrain, golden-hour directional light, stone perimeter, and fog.",
    aiWrites: "Arena trigger zones, lighting setup presets, and round-restart flow scripts.",
    youTweak: "Sun angle, fog density, and arena radius until the silhouette pops.",
  },
  {
    id: "gameobject",
    name: "GameObject",
    metaphor: "Actor or Prop",
    icon: Box,
    kurukshetraExample:
      "Arjuna, Duryodhana, a burning chariot wheel, a torch brazier, or the Cinemachine follow camera.",
    aiWrites: "Spawners, targeting references, and parent-child socket attachment logic.",
    youTweak: "Position, scale, and rotation directly inside the 3D viewport.",
  },
  {
    id: "component",
    name: "Component",
    metaphor: "Skill / Property",
    icon: Cpu,
    kurukshetraExample:
      "Rigidbody gives a mace gravity; CapsuleCollider catches hits; Health.cs tracks HP and stagger.",
    aiWrites: "Clean single-responsibility C# MonoBehaviour scripts attached to actors.",
    youTweak: "Toggle components on/off to isolate bugs quickly before prompting again.",
  },
  {
    id: "inspector",
    name: "Inspector",
    metaphor: "Control Panel",
    icon: Sliders,
    kurukshetraExample:
      "Adjust moveSpeed from 5 to 7, hitstopMs from 50 to 70, or astraCost from 100 to 80 in real time.",
    aiWrites: "[SerializeField] variables so key tuning knobs stay exposed safely.",
    youTweak: "Play-test live and dial in the exact game feel—zero coding required.",
  },
  {
    id: "prefab",
    name: "Prefab",
    metaphor: "Reusable Blueprint",
    icon: CopyPlus,
    kurukshetraExample:
      "Agneyastra Arrow Blueprint: Mesh + Flame Particle + Trail Renderer + Damage Script.",
    aiWrites: "Object pooling and instantiation hooks that spawn copies without lag.",
    youTweak: "Update the flame color once on the Prefab and all 50 arrows update instantly.",
  },
  {
    id: "animator",
    name: "Animator",
    metaphor: "Choreography Chart",
    icon: GitBranch,
    kurukshetraExample:
      "State machine switching cleanly from Idle -> Run -> Draw Bow -> Fire -> Hit React.",
    aiWrites: "Animator parameter calls (SetTrigger, SetFloat) synced to input and hitboxes.",
    youTweak: "Transition blend durations so movements never snap robotically.",
  },
];

export function UnityMovieSetMap() {
  const { darkInk, reduceMotion, artTheme, accentPrimary, accentSecondary, textOnAccent } =
    useReader();
  const [activeId, setActiveId] = useState<string>("prefab");
  const node = useMemo(
    () => UNITY_NODES.find((n) => n.id === activeId) ?? UNITY_NODES[0],
    [activeId]
  );

  const surface = darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass;
  const muted = darkInk ? "text-white/70" : "text-slate-600";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4 }}
      className={`my-8 p-5 sm:p-6 ${surface} max-w-[900px] mx-auto`}
    >
      <div className="mb-4">
        <p
          className="font-mono text-[10px] uppercase tracking-[0.2em] mb-1"
          style={{ color: accentSecondary }}
        >
          CAD SPEC // 6-NODE MENTAL MODEL
        </p>
        <h3 className={`${artTheme.headlineClass} text-xl sm:text-2xl font-bold`}>
          The Unity Editor Movie-Set Map
        </h3>
        <p className={`text-xs sm:text-sm mt-1 ${muted}`}>
          Tap any node to see how the engine translates into Kurukshetra—and who owns what.
        </p>
      </div>

      {/* 6 clickable nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-5">
        {UNITY_NODES.map((n, idx) => {
          const Icon = n.icon;
          const isActive = n.id === activeId;
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => setActiveId(n.id)}
              className={`min-h-[60px] p-3 border text-left transition-all flex items-start gap-2.5 rounded-sm ${
                isActive
                  ? "shadow-sm"
                  : darkInk
                    ? "border-sky-400/25 hover:border-sky-400/60 bg-sky-500/5"
                    : "border-blue-300 hover:border-blue-600 bg-blue-50/70"
              }`}
              style={
                isActive
                  ? {
                      backgroundColor: accentPrimary,
                      borderColor: accentPrimary,
                      color: textOnAccent,
                    }
                  : undefined
              }
            >
              <Icon className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="block font-mono text-[10px] opacity-75">
                  0{idx + 1} · {n.metaphor}
                </span>
                <span className="block text-sm font-bold truncate">{n.name}</span>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={node.id}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className={`p-4 border rounded-sm ${darkInk ? "border-sky-400/30 bg-sky-950/30" : "border-blue-300 bg-white/80"}`}
        >
          <p className="font-mono text-xs uppercase tracking-wider mb-1" style={{ color: accentSecondary }}>
            {node.name} = {node.metaphor}
          </p>
          <p className="text-sm leading-relaxed font-medium mb-4">
            {node.kurukshetraExample}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className={`p-3 border rounded-sm ${darkInk ? "border-white/10 bg-white/5" : "border-blue-200 bg-blue-50/60"}`}>
              <p className="font-mono text-[10px] uppercase tracking-wider font-bold mb-1" style={{ color: accentPrimary }}>
                What AI Writes
              </p>
              <p className="leading-snug">{node.aiWrites}</p>
            </div>
            <div className={`p-3 border rounded-sm ${darkInk ? "border-white/10 bg-white/5" : "border-cyan-200 bg-cyan-50/60"}`}>
              <p className="font-mono text-[10px] uppercase tracking-wider font-bold mb-1" style={{ color: accentSecondary }}>
                What You Tweak
              </p>
              <p className="leading-snug">{node.youTweak}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// 5. VerticalSlicePicker (Lesson 5 - datalab)
// ---------------------------------------------------------------------------

interface VerticalSliceOption {
  id: string;
  day: string;
  title: string;
  subtitle: string;
  complexity: number;
  complexityLabel: string;
  mechanics: string[];
  whyPick: string;
  brief: string;
}

const VERTICAL_SLICES: VerticalSliceOption[] = [
  {
    id: "day-18",
    day: "DAY 18",
    title: "Bhima vs. Duryodhana",
    subtitle: "The Mace Duel",
    complexity: 2,
    complexityLabel: "Low (Fastest V1)",
    mechanics: ["1v1 Melee Arena", "Light + Heavy Poise Smash", "Dodge Roll", "Stamina Bar"],
    whyPick: "No projectiles, no crowd AI. Pure crunchy melee feel shipped fast.",
    brief:
      "Level 1 Vertical Slice — Day 18: Bhima vs. Duryodhana (The Mace Duel). Build a tight 1v1 dusty Kurukshetra arena in Unity 6 URP featuring Bhima's heavy gada combat: light strike, hyper-armor heavy poise smash, directional dodge roll, stamina management, and 60ms hitstop on impact. Target a 2-minute playable boss loop with clear telegraphs and a single finishing phase shift before expanding to multi-enemy encounters.",
  },
  {
    id: "day-13",
    day: "DAY 13",
    title: "Abhimanyu in the Chakravyuh",
    subtitle: "The Survival Ring",
    complexity: 3,
    complexityLabel: "Medium",
    mechanics: ["Circular Arena", "Soldier Wave Spawner", "Momentum Flow Buff", "Mini-Boss Captain"],
    whyPick: "Captures Kurukshetra's epic war scale while keeping arena bounds tight.",
    brief:
      "Level 1 Vertical Slice — Day 13: Abhimanyu in the Chakravyuh (The Survival Ring). Build a confined circular battlefield in Unity 6 URP where Abhimanyu fights escalating waves of foot soldiers leading to a commander mini-boss. Implement the Chakravyuh Flow rule (consecutive hits/dodges boost dash speed), simple AI flanking slots, and readable ring dust telegraphs.",
  },
  {
    id: "day-17",
    day: "DAY 17",
    title: "Arjuna vs. Karna",
    subtitle: "The Celestial Archery Duel",
    complexity: 4,
    complexityLabel: "Medium-High",
    mechanics: ["Over-the-Shoulder Aim", "Focus Slow-Mo Draw", "Incoming Volley Dodge", "Elemental Astra Charge"],
    whyPick: "Closest to the Tomb Raider (2013) × Kurukshetra visual fantasy.",
    brief:
      "Level 1 Vertical Slice — Day 17: Arjuna vs. Karna (The Celestial Archery Duel). Build an over-the-shoulder Cinemachine bow duel in Unity 6 URP inspired by Tomb Raider (2013) with golden-hour dust lighting. Include Focus Draw slow-motion aiming, stamina-gated dodge rolls against Karna's arrow volleys, and an Astra Gauge that unleashes a glowing Agneyastra counter-shot.",
  },
];

export function VerticalSlicePicker() {
  const { darkInk, reduceMotion, artTheme, accentPrimary, accentSecondary, textOnAccent } =
    useReader();
  const [selectedId, setSelectedId] = useState<string>("day-18");
  const [copied, setCopied] = useState(false);

  const selected = useMemo(
    () => VERTICAL_SLICES.find((v) => v.id === selectedId) ?? VERTICAL_SLICES[0],
    [selectedId]
  );

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(selected.brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = selected.brief;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [selected.brief]);

  const surface = darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass;
  const muted = darkInk ? "text-white/70" : "text-slate-600";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4 }}
      className={`my-8 p-5 sm:p-6 ${surface} max-w-[900px] mx-auto`}
    >
      <div className="mb-5">
        <p
          className="font-mono text-[10px] uppercase tracking-[0.2em] mb-1"
          style={{ color: accentPrimary }}
        >
          DECISION MATRIX // LEVEL 1 VERTICAL SLICE
        </p>
        <h3 className={`${artTheme.headlineClass} text-xl sm:text-2xl font-bold`}>
          Pick Your First Playable Build
        </h3>
        <p className={`text-xs sm:text-sm mt-1 ${muted}`}>
          Choose one moment to lock your scope. Your copy-ready mission brief updates automatically.
        </p>
      </div>

      {/* 3-card grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
        {VERTICAL_SLICES.map((opt) => {
          const isActive = opt.id === selectedId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setSelectedId(opt.id);
                setCopied(false);
              }}
              className={`min-h-[44px] p-4 border text-left flex flex-col justify-between transition-all rounded-sm ${
                isActive
                  ? "ring-2 ring-offset-0"
                  : darkInk
                    ? "border-white/15 hover:border-white/35 bg-white/[0.02]"
                    : "border-zinc-300 hover:border-zinc-900 bg-zinc-50"
              }`}
              style={
                isActive
                  ? {
                      borderColor: accentPrimary,
                      boxShadow: `0 0 0 1px ${accentPrimary}`,
                      backgroundColor: darkInk ? "rgba(225,29,72,0.10)" : "rgba(225,29,72,0.05)",
                    }
                  : undefined
              }
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5"
                    style={
                      isActive
                        ? { backgroundColor: accentPrimary, color: textOnAccent }
                        : {
                            backgroundColor: darkInk ? "rgba(255,255,255,0.1)" : "#E4E4E7",
                            color: darkInk ? "#F4F4F5" : "#18181B",
                          }
                    }
                  >
                    {opt.day}
                  </span>
                  <span className={`font-mono text-[10px] ${muted}`}>
                    {isActive ? "Selected" : "Tap to select"}
                  </span>
                </div>

                <h4 className="text-base font-bold leading-snug">{opt.title}</h4>
                <p className={`text-xs mb-3 ${muted}`}>{opt.subtitle}</p>

                {/* Complexity pips */}
                <div className="flex items-center gap-1.5 mb-3">
                  <span className={`font-mono text-[10px] uppercase ${muted}`}>Scope</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((pip) => (
                      <span
                        key={pip}
                        className="w-3.5 h-1.5 rounded-sm"
                        style={{
                          backgroundColor:
                            pip <= opt.complexity
                              ? accentPrimary
                              : darkInk
                                ? "rgba(255,255,255,0.15)"
                                : "rgba(0,0,0,0.12)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {opt.mechanics.map((mech) => (
                    <span
                      key={mech}
                      className={`text-[10px] font-mono px-1.5 py-0.5 border ${
                        darkInk ? "border-white/15 bg-white/5" : "border-zinc-300 bg-white"
                      }`}
                    >
                      {mech}
                    </span>
                  ))}
                </div>
              </div>

              <p className={`text-xs leading-snug pt-2 border-t ${darkInk ? "border-white/10" : "border-zinc-200"} ${muted}`}>
                {opt.whyPick}
              </p>
            </button>
          );
        })}
      </div>

      {/* Generated mission brief */}
      <div
        className={`p-4 border rounded-sm ${darkInk ? "border-white/15 bg-black/40" : "border-zinc-900 bg-zinc-950 text-zinc-100"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span
            className="font-mono text-[10px] uppercase tracking-widest font-bold inline-flex items-center gap-1.5"
            style={{ color: accentSecondary || "#14B8A6" }}
          >
            <Swords className="w-3.5 h-3.5" />
            Ready-to-Paste Level 1 Mission Brief ({selected.day})
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[38px] px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 rounded-sm transition-transform active:scale-95"
            style={{ backgroundColor: copied ? "#10B981" : accentPrimary, color: "#FFFFFF" }}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Brief
              </>
            )}
          </button>
        </div>
        <p className="font-mono text-xs leading-relaxed text-zinc-300">{selected.brief}</p>
      </div>
    </motion.div>
  );
}
