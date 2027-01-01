"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  EyeOff,
  Lock,
  RotateCcw,
  Scale,
} from "lucide-react";
import type { StoryBlock } from "@/types/curriculum";
import { EASE_OUT, SPRING_SNAPPY, SPRING_SOFT } from "@/lib/motion";
import { useReader } from "@/components/reader/ReaderContext";

/* ──────────────────────────────────────────────────────────────────────────
 * Pull Quote (editorial typographic quote — distinct from bookQuoteCard)
 * ────────────────────────────────────────────────────────────────────────── */
export function PullQuoteBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "pullQuote" }>;
}) {
  const { darkInk, reduceMotion, accentPrimary, artTheme } = useReader();
  const systemReduced = useReducedMotion();
  const still = reduceMotion || Boolean(systemReduced);

  return (
    <motion.blockquote
      initial={still ? { opacity: 1 } : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={still ? { duration: 0.01 } : SPRING_SOFT}
      className={`mx-auto max-w-[680px] px-6 py-5 sm:px-8 sm:py-6 ${
        darkInk ? artTheme.pullQuoteDarkClass : artTheme.pullQuoteLightClass
      }`}
    >
      <p
        className="font-serif text-xl sm:text-2xl font-semibold italic leading-[1.35] tracking-tight"
        style={{ borderColor: accentPrimary }}
      >
        {block.text}
      </p>
      {block.attribution && (
        <footer className="mt-2.5 font-mono text-[11px] uppercase tracking-wider opacity-65">
          {block.attribution}
        </footer>
      )}
    </motion.blockquote>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * Interpretive Debate (paired reading lenses — L3, L4, L5)
 * ────────────────────────────────────────────────────────────────────────── */
export function InterpretiveDebateBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "interpretiveDebate" }>;
}) {
  const { darkInk, reduceMotion, accentPrimary, accentSecondary, artTheme } =
    useReader();
  const systemReduced = useReducedMotion();
  const still = reduceMotion || Boolean(systemReduced);

  return (
    <motion.section
      initial={still ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={still ? { duration: 0.01 } : SPRING_SOFT}
      aria-label={block.title ?? "Two interpretive readings"}
      className={`mx-auto max-w-[820px] p-4 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest mb-4">
        <Scale className="h-4 w-4 shrink-0" style={{ color: accentPrimary }} />
        <span>{block.title ?? "Two Readings in Tension"}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        <article
          className={`flex flex-col p-4 sm:p-5 border-t-4 ${
            darkInk ? artTheme.innerStageDarkClass : artTheme.innerStageLightClass
          }`}
          style={{ borderTopColor: accentPrimary }}
        >
          <h3
            className="font-mono text-xs font-bold uppercase tracking-wider"
            style={{ color: accentPrimary }}
          >
            {block.leftLabel}
          </h3>
          <p className="mt-2.5 font-serif text-[15px] sm:text-base leading-relaxed opacity-90 flex-1">
            {block.leftBody}
          </p>
          <p className="mt-3.5 pt-3 border-t border-current/15 text-xs sm:text-[13px] leading-relaxed">
            <strong className="font-mono uppercase tracking-wider text-[11px] mr-1.5">
              The cost:
            </strong>
            <span className="opacity-80">{block.leftCost}</span>
          </p>
        </article>

        <article
          className={`flex flex-col p-4 sm:p-5 border-t-4 ${
            darkInk ? artTheme.innerStageDarkClass : artTheme.innerStageLightClass
          }`}
          style={{ borderTopColor: accentSecondary }}
        >
          <h3
            className="font-mono text-xs font-bold uppercase tracking-wider"
            style={{ color: accentSecondary }}
          >
            {block.rightLabel}
          </h3>
          <p className="mt-2.5 font-serif text-[15px] sm:text-base leading-relaxed opacity-90 flex-1">
            {block.rightBody}
          </p>
          <p className="mt-3.5 pt-3 border-t border-current/15 text-xs sm:text-[13px] leading-relaxed">
            <strong className="font-mono uppercase tracking-wider text-[11px] mr-1.5">
              The cost:
            </strong>
            <span className="opacity-80">{block.rightCost}</span>
          </p>
        </article>
      </div>
    </motion.section>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * Lesson 3 Widget: The Unanswered Thread (Six-Verb Tension Ledger)
 * ────────────────────────────────────────────────────────────────────────── */
type ThreadActionId = "refresh" | "reject" | "story" | "bounded";

interface ThreadActionMeta {
  id: ThreadActionId;
  label: string;
  tag: string;
  logText: string;
  caption: string;
  kind: "mental" | "bounded";
  wirePath: string;
  wireColor: string;
  wireDash?: string;
  wireWidth: number;
}

const THREAD_ACTIONS: ThreadActionMeta[] = [
  {
    id: "refresh",
    label: "Check again",
    tag: "vāñchati · longing",
    logText: "9:05 AM — Checked Sent folder. Still 0 replies.",
    caption:
      "Your pulse moved. The outbox did not. Longing (vāñchati) just spent three minutes staring at an unchanged fact.",
    kind: "mental",
    wirePath: "M48 22 L392 22",
    wireColor: "#3B82F6",
    wireWidth: 3.2,
  },
  {
    id: "reject",
    label: "Mute & walk away to prove I’m fine",
    tag: "muñcati · rejecting",
    logText: "9:08 AM — Archived thread. Wondered if they noticed the silence.",
    caption:
      "You pushed it away—and the line stayed tight. In 8.1, Aṣṭāvakra puts letting go (muñcati) in the exact same column as grabbing.",
    kind: "mental",
    wirePath: "M48 22 L220 14 L392 22",
    wireColor: "#FACC15",
    wireWidth: 3.2,
  },
  {
    id: "story",
    label: "Decide they’re brushing me off",
    tag: "śocati / kupyati · grieving & anger",
    logText: "9:11 AM — Drafted a defensive follow-up in my head.",
    caption:
      "Anxious thought (cintā, 11.5) just invented a second meeting the sender never scheduled.",
    kind: "mental",
    wirePath: "M48 22 L90 10 L132 34 L174 8 L216 36 L258 9 L300 35 L342 12 L392 22",
    wireColor: "#EF4444",
    wireWidth: 2.8,
  },
  {
    id: "bounded",
    label: "Set a noon deadline & close tab",
    tag: "bounded practical action",
    logText:
      "9:14 AM — Calendar reminder set for 12:00 PM; backup vendor listed.",
    caption:
      "The silence is still real, and noon still matters. You acted on the logistics without hiring the inbox to grade your worth.",
    kind: "bounded",
    wirePath: "M48 22 Q220 28 392 22",
    wireColor: "#94A3B8",
    wireDash: "6 5",
    wireWidth: 2.2,
  },
];

const SLACK_PATH = "M48 22 Q220 40 392 22";

export function UnansweredThreadLedger() {
  const { darkInk, reduceMotion, artTheme, accentPrimary, accentSecondary } =
    useReader();
  const systemReduced = useReducedMotion();
  const still = reduceMotion || Boolean(systemReduced);

  const [selectedOrder, setSelectedOrder] = useState<ThreadActionId[]>([]);
  const [activeAction, setActiveAction] = useState<ThreadActionId | null>(null);
  const [stripInterpretations, setStripInterpretations] = useState(false);
  const firstBtnRef = useRef<HTMLButtonElement>(null);

  const activeMeta = activeAction
    ? THREAD_ACTIONS.find((a) => a.id === activeAction) ?? null
    : null;

  const wireColor = stripInterpretations
    ? activeMeta?.kind === "bounded"
      ? "#94A3B8"
      : "#64748B"
    : activeMeta?.wireColor ?? "#3B82F6";

  const wirePath = stripInterpretations
    ? activeMeta?.kind === "bounded"
      ? activeMeta.wirePath
      : SLACK_PATH
    : activeMeta?.wirePath ?? SLACK_PATH;

  const wireDash = stripInterpretations
    ? "6 5"
    : activeMeta?.wireDash;

  const handleAction = (id: ThreadActionId) => {
    setActiveAction(id);
    setSelectedOrder((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleReset = () => {
    setSelectedOrder([]);
    setActiveAction(null);
    setStripInterpretations(false);
    firstBtnRef.current?.focus();
  };

  const visibleLogs = selectedOrder.slice(-3);

  const captionText = stripInterpretations
    ? "Look at what remains when you remove every verb you supplied. Which action actually changed what the sender said?"
    : activeMeta?.caption ??
      "Nothing has arrived yet. Pick a move to see what changes.";

  return (
    <figure
      aria-label="The Unanswered Thread interactive ledger"
      className={`mx-auto max-w-[740px] p-4 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="mb-3">
        <div
          className="font-mono text-[11px] font-bold uppercase tracking-widest"
          style={{ color: accentSecondary }}
        >
          Ch. 8 &amp; 10 · Live Test
        </div>
        <h3 className={`mt-0.5 text-lg sm:text-xl ${artTheme.headlineClass}`}>
          The Unanswered Thread
        </h3>
        <p className="mt-1 text-xs sm:text-sm opacity-75">
          Test four responses to the same silence. Watch what happens to the
          message—and to the line.
        </p>
      </div>

      {/* Immutable Top Fact Card */}
      <motion.div
        animate={
          activeAction === "refresh" && !still
            ? { borderColor: ["#64748B", "#F59E0B", "#64748B"] }
            : undefined
        }
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className={`px-3.5 py-2.5 border ${
          darkInk
            ? "bg-[#111513] border-stone-600 text-stone-200"
            : "bg-[#EAE3D2] border-stone-700 text-stone-900"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
          <span className="font-bold">OUTBOX · 9:02 AM</span>
          <span
            className="px-1.5 py-0.5 font-bold"
            style={{
              backgroundColor: darkInk ? "#292524" : "#D6CFC0",
            }}
          >
            Delivered (0 replies)
          </span>
        </div>
        <div className="mt-1 text-xs sm:text-sm font-medium">
          Sent: Q3 Proposal · Status: Unchanged across every move below
        </div>
      </motion.div>

      {/* Tension Wire SVG */}
      <div className="my-2 px-1" aria-hidden="true">
        <svg viewBox="0 0 440 44" className="w-full h-11 overflow-visible">
          <motion.path
            initial={false}
            animate={{
              d: wirePath,
              stroke: wireColor,
            }}
            strokeWidth={activeMeta?.wireWidth ?? 2.4}
            strokeDasharray={wireDash}
            strokeLinecap="round"
            fill="none"
            transition={still ? { duration: 0 } : SPRING_SNAPPY}
          />
          <circle cx="48" cy="22" r="5" fill={darkInk ? "#E7E5E4" : "#18181B"} />
          <circle
            cx="392"
            cy="22"
            r="5"
            fill="none"
            stroke={darkInk ? "#E7E5E4" : "#18181B"}
            strokeWidth="2"
          />
          <text
            x="48"
            y="8"
            textAnchor="middle"
            fill="currentColor"
            fontSize="10"
            className="font-mono uppercase opacity-70"
          >
            You
          </text>
          <text
            x="392"
            y="8"
            textAnchor="middle"
            fill="currentColor"
            fontSize="10"
            className="font-mono uppercase opacity-70"
          >
            Reply
          </text>
        </svg>
      </div>

      {/* 2x2 Action Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {THREAD_ACTIONS.map((action, idx) => {
          const isActive = activeAction === action.id;
          const isTried = selectedOrder.includes(action.id);
          return (
            <button
              key={action.id}
              ref={idx === 0 ? firstBtnRef : undefined}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleAction(action.id)}
              className={`min-h-[48px] text-left px-3 py-2 border transition focus-visible:outline-none focus-visible:ring-2 ${
                darkInk
                  ? isActive
                    ? "bg-white/10 border-stone-200"
                    : "bg-[#141816] border-stone-700 hover:border-stone-500"
                  : isActive
                  ? "bg-stone-900 text-stone-50 border-stone-900"
                  : "bg-white/80 border-stone-700/60 hover:border-stone-900"
              }`}
              style={
                isActive
                  ? {
                      borderLeftWidth: 4,
                      borderLeftColor:
                        action.id === "reject"
                          ? "#FACC15"
                          : action.id === "story"
                          ? "#EF4444"
                          : action.id === "bounded"
                          ? "#94A3B8"
                          : accentPrimary,
                    }
                  : undefined
              }
            >
              <span className="block text-xs sm:text-[13px] font-semibold leading-snug">
                {action.label}
              </span>
              <span className="mt-0.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider opacity-70">
                <span>{action.tag}</span>
                {isTried && <span>logged</span>}
              </span>
            </button>
          );
        })}
      </div>

      {/* Case Log (up to 3 rows) */}
      <div
        className={`mt-3 min-h-[96px] border px-3 py-2 space-y-1.5 ${
          darkInk ? "border-stone-800 bg-[#0E1110]" : "border-stone-400/70 bg-[#F9F6EE]"
        }`}
      >
        <div className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-55">
          Case Log ({selectedOrder.length}/4 tested)
        </div>
        {visibleLogs.length === 0 ? (
          <p className="font-mono text-xs opacity-50 py-2">
            No entries recorded yet.
          </p>
        ) : (
          <ul className="space-y-1">
            {visibleLogs.map((id) => {
              const item = THREAD_ACTIONS.find((a) => a.id === id)!;
              const dimmed = stripInterpretations && item.kind === "mental";
              return (
                <motion.li
                  key={id}
                  initial={still ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: dimmed ? 0.3 : 1, y: 0 }}
                  transition={still ? { duration: 0 } : { duration: 0.2, ease: EASE_OUT }}
                  className="font-mono text-[11px] sm:text-xs leading-snug flex items-start gap-2"
                >
                  <span
                    className="mt-1 h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: item.wireColor }}
                  />
                  <span>{item.logText}</span>
                </motion.li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Fixed-height Caption Reserve */}
      <figcaption
        aria-live="polite"
        className="mt-3 min-h-[48px] text-xs sm:text-sm leading-relaxed border-l-2 pl-3 flex items-center"
        style={{ borderColor: wireColor }}
      >
        {captionText}
      </figcaption>

      {/* Utility Row */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-current/15">
        <div className="flex flex-wrap items-center gap-2">
          {selectedOrder.length >= 2 && (
            <button
              type="button"
              aria-pressed={stripInterpretations}
              onClick={() => setStripInterpretations((v) => !v)}
              className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 text-xs font-mono font-bold uppercase tracking-wider border transition focus-visible:outline-none focus-visible:ring-2 ${
                stripInterpretations
                  ? darkInk
                    ? "bg-stone-100 text-stone-900 border-stone-100"
                    : "bg-stone-900 text-stone-50 border-stone-900"
                  : darkInk
                  ? "border-stone-600 hover:border-stone-300"
                  : "border-stone-700 hover:bg-black/5"
              }`}
            >
              <EyeOff className="h-3.5 w-3.5" />
              Strip my interpretations
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleReset}
          className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 text-xs font-mono font-semibold uppercase tracking-wider border transition focus-visible:outline-none focus-visible:ring-2 ${
            darkInk
              ? "border-stone-700 hover:border-stone-400"
              : "border-stone-600/70 hover:border-stone-900"
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset case
        </button>
      </div>

      {selectedOrder.length >= 2 && (
        <p className="mt-3 text-xs sm:text-sm font-semibold italic opacity-85">
          Which move changed what the other person actually said?
        </p>
      )}
    </figure>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * Lesson 4 Widget: One Timer, Two Jobs (Bounded Practice vs. Identity Audit)
 * ────────────────────────────────────────────────────────────────────────── */
type TimerJob = "bounded" | "identity";
type TimerStep = 0 | 1 | 2;

const TIMER_STAMPS = ["00:00 Start", "04:12 Kettle whistles", "10:00 Bell rings"] as const;

const TIMER_CONTENT: Record<
  TimerJob,
  Array<{
    headline: string;
    caption: string;
    footer?: string;
    isOpenLoop?: boolean;
  }>
> = {
  bounded: [
    {
      headline: "Target: Sit quietly for ten minutes.",
      caption: "A finite target. The clock knows how to measure ten minutes.",
    },
    {
      headline: "Notice the whistle. Return to breathing.",
      caption:
        "A distraction stays a distraction—just an ordinary sound in the kitchen.",
    },
    {
      headline: "Stand up and make tea.",
      caption: "The timer ended the session. Nothing else needs to be proven.",
      footer: "STOPPING RULE MET · SESSION CLOSED.",
      isOpenLoop: false,
    },
  ],
  identity: [
    {
      headline: "Target: Become an unshakeable person.",
      caption:
        "Notice the upgrade: you just asked a kitchen timer to certify your identity.",
    },
    {
      headline: "A real meditator wouldn’t drift like that.",
      caption: "An ordinary kitchen sound just turned into a courtroom verdict.",
    },
    {
      headline:
        "Check whether peace is permanent—and protect the 183-day streak.",
      caption:
        "The bell rang, but the supervisor stayed on the clock. Abstention (uparama, 12.6) just became another job.",
      footer: "NO STOPPING RULE · SHIFT CONTINUES.",
      isOpenLoop: true,
    },
  ],
};

export function PracticeVsIdentityAuditor() {
  const { darkInk, reduceMotion, artTheme, accentPrimary, accentSecondary } =
    useReader();
  const systemReduced = useReducedMotion();
  const still = reduceMotion || Boolean(systemReduced);

  const [job, setJob] = useState<TimerJob>("bounded");
  const [step, setStep] = useState<TimerStep>(0);
  const [completedCycle, setCompletedCycle] = useState(false);
  const [completedIdentity, setCompletedIdentity] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  const entry = TIMER_CONTENT[job][step];

  const handleSelectStep = (next: TimerStep) => {
    setStep(next);
    if (next === 2) {
      setCompletedCycle(true);
      if (job === "identity") setCompletedIdentity(true);
    }
  };

  const handleSelectJob = (nextJob: TimerJob) => {
    setJob(nextJob);
    setCompareOpen(false);
    if (step === 2 && nextJob === "identity") {
      setCompletedIdentity(true);
    }
  };

  const handleReset = () => {
    setJob("bounded");
    setStep(0);
    setCompareOpen(false);
  };

  const isAlert = job === "identity";
  const accentColor = isAlert ? "#D97706" : accentPrimary;

  return (
    <figure
      aria-label="One Timer, Two Jobs interactive comparator"
      className={`mx-auto max-w-[740px] p-4 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="mb-3">
        <div
          className="font-mono text-[11px] font-bold uppercase tracking-widest"
          style={{ color: accentSecondary }}
        >
          Ch. 12 &amp; 15 · Live Test
        </div>
        <h3 className={`mt-0.5 text-lg sm:text-xl ${artTheme.headlineClass}`}>
          One Timer, Two Jobs
        </h3>
        <p className="mt-1 text-xs sm:text-sm opacity-75">
          Run the exact same ten-minute morning under two different jobs. Watch
          what happens when the bell rings.
        </p>
      </div>

      {/* Immutable Clock Strip */}
      <div
        className={`px-3 py-2.5 font-mono text-[11px] border mb-3 flex flex-wrap items-center justify-between gap-2 ${
          darkInk
            ? "bg-[#06101F] border-sky-400/40 text-sky-100"
            : "bg-[#DBEAFE]/70 border-blue-700/40 text-slate-900"
        }`}
      >
        <span className="font-bold">SESSION · 10:00</span>
        <span className="opacity-80">
          Start (00:00) → Kettle Whistles (04:12) → Bell (10:00)
        </span>
      </div>

      {/* Mode Switch */}
      <div
        role="tablist"
        aria-label="Session job mode"
        className={`grid grid-cols-2 gap-1.5 p-1 border mb-3 ${
          darkInk
            ? "border-sky-400/30 bg-[#071426]"
            : "border-blue-700/30 bg-blue-50"
        }`}
      >
        {(
          [
            { id: "bounded", label: "Job A: Bounded Practice" },
            { id: "identity", label: "Job B: Identity Test" },
          ] as const
        ).map((tab) => {
          const active = job === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectJob(tab.id)}
              className={`min-h-[44px] px-2.5 py-2 text-xs font-semibold rounded transition focus-visible:outline-none focus-visible:ring-2 ${
                active
                  ? tab.id === "identity"
                    ? "bg-amber-600 text-white"
                    : darkInk
                    ? "bg-sky-400 text-[#071426]"
                    : "bg-[#1D4ED8] text-white"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 3-Tab Timestamp Bar */}
      <div className="grid grid-cols-3 gap-1.5 mb-3">
        {TIMER_STAMPS.map((label, idx) => {
          const active = step === idx;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={active}
              onClick={() => handleSelectStep(idx as TimerStep)}
              className={`min-h-[44px] px-2 py-1.5 border font-mono text-[11px] font-semibold leading-tight rounded transition focus-visible:outline-none focus-visible:ring-2 ${
                active
                  ? isAlert
                    ? "border-amber-500 bg-amber-500/15"
                    : darkInk
                    ? "border-sky-400 bg-sky-400/15"
                    : "border-blue-700 bg-blue-700/10"
                  : darkInk
                  ? "border-sky-400/20 opacity-75 hover:opacity-100"
                  : "border-blue-700/20 opacity-75 hover:opacity-100"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Active Step Card OR Compare Diff */}
      <AnimatePresence mode="wait">
        {compareOpen ? (
          <motion.div
            key="compare"
            initial={still ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? undefined : { opacity: 0 }}
            transition={still ? { duration: 0 } : { duration: 0.2, ease: EASE_OUT }}
            className={`border rounded p-3 space-y-2 ${
              darkInk
                ? "border-sky-400/30 bg-[#06101F]"
                : "border-blue-700/30 bg-white"
            }`}
          >
            <div className="grid grid-cols-3 gap-2 pb-1.5 border-b border-current/15 font-mono text-[10px] font-bold uppercase tracking-wider opacity-70">
              <span>Event</span>
              <span>Job A · Bounded</span>
              <span>Job B · Identity</span>
            </div>
            {(["Start", "Kettle", "Bell"] as const).map((label, i) => (
              <div
                key={label}
                className={`grid grid-cols-3 gap-2 text-xs leading-snug ${
                  i === 2 ? "pt-1.5 border-t border-current/15 font-semibold" : ""
                }`}
              >
                <span className="font-mono text-[11px] opacity-75">{label}</span>
                <span>{TIMER_CONTENT.bounded[i].headline}</span>
                <span className={i === 2 ? "text-amber-600 dark:text-amber-400" : ""}>
                  {TIMER_CONTENT.identity[i].headline}
                </span>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={`${job}-${step}`}
            initial={still ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? undefined : { opacity: 0 }}
            transition={still ? { duration: 0 } : SPRING_SNAPPY}
            className={`min-h-[112px] p-4 rounded border-2 flex flex-col justify-between ${
              isAlert
                ? darkInk
                  ? "border-amber-500/80 bg-amber-950/25"
                  : "border-amber-600 bg-amber-50"
                : darkInk
                ? "border-sky-400/50 bg-[#06101F]"
                : "border-blue-700/40 bg-white"
            }`}
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider opacity-65">
                {TIMER_STAMPS[step]}
              </div>
              <div className="mt-1.5 font-serif text-lg sm:text-xl font-semibold leading-snug">
                {entry.headline}
              </div>
            </div>

            {entry.footer && (
              <div
                className={`mt-3 inline-flex items-center gap-1.5 self-start font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                  entry.isOpenLoop
                    ? "border border-dashed border-amber-500 text-amber-700 dark:text-amber-300"
                    : "bg-emerald-600/15 text-emerald-700 dark:text-emerald-300"
                }`}
              >
                {entry.isOpenLoop ? (
                  <RotateCcw className="h-3 w-3" />
                ) : (
                  <CheckCircle2 className="h-3 w-3" />
                )}
                <span>{entry.footer}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed-height Caption */}
      <figcaption
        aria-live="polite"
        className="mt-3 min-h-[48px] text-xs sm:text-sm leading-relaxed border-l-2 pl-3 flex items-center"
        style={{ borderColor: accentColor }}
      >
        {compareOpen
          ? "Only one of these jobs can ever finish. The other turns every breath into an audit."
          : step === 0 && job === "bounded" && !completedCycle
          ? "Same cushion, same kettle, same ten-minute clock. Advance the timer to see what Job A asks."
          : entry.caption}
      </figcaption>

      {/* Controls Footer */}
      <div className="mt-3 pt-2 border-t border-current/15 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {!compareOpen && step < 2 && (
            <button
              type="button"
              onClick={() => handleSelectStep((step + 1) as TimerStep)}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded text-xs font-bold text-white transition hover:brightness-110"
              style={{ backgroundColor: accentColor }}
            >
              <span>Next minute</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
          {completedCycle && (
            <button
              type="button"
              aria-pressed={compareOpen}
              onClick={() => setCompareOpen((v) => !v)}
              className={`min-h-[44px] px-3 rounded text-xs font-mono font-bold uppercase tracking-wider border transition ${
                compareOpen
                  ? darkInk
                    ? "bg-sky-300 text-[#071426] border-sky-300"
                    : "bg-slate-900 text-white border-slate-900"
                  : "border-current/35 hover:border-current"
              }`}
            >
              {compareOpen ? "Hide comparison" : "Compare both jobs"}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded text-xs font-mono font-semibold uppercase tracking-wider border border-current/30 hover:border-current transition"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset timer
        </button>
      </div>

      {completedIdentity && (
        <p className="mt-3 text-xs sm:text-sm font-semibold italic opacity-85">
          Which part of your own routine stops when the bell rings—and which
          part keeps grading you?
        </p>
      )}
    </figure>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * Lesson 5 Widget: A Petition Arrives at Dawn (Civic Remediation Ledger)
 * ────────────────────────────────────────────────────────────────────────── */
type PetitionOptionId = "publish" | "resign" | "remedy";

interface PetitionOption {
  id: PetitionOptionId;
  label: string;
  crossingStamp: string;
  crossingSub: string;
  crossingTone: "blocked" | "amber" | "resolved";
  caption: string;
}

const PETITION_OPTIONS: PetitionOption[] = [
  {
    id: "publish",
    label: "Publish the original inspection report & leave service unchanged",
    crossingStamp: "BLOCKED",
    crossingSub: "Evidence shared, gap open",
    crossingTone: "amber",
    caption:
      "Transparency helps—it proves the bridge really was unsafe. Yet the farmer’s livestock still cannot cross the river, and the seal tells nobody whether you acted from clarity or pride.",
  },
  {
    id: "resign",
    label: "Resign immediately so no one can accuse you of clinging to power",
    crossingStamp: "BLOCKED",
    crossingSub: "No authority left to fund barge",
    crossingTone: "blocked",
    caption:
      "Walking away from the crown looks dramatic in Chapter 18’s costume terms, but renunciation without repair leaves the village stranded—and can easily protect your spotless image.",
  },
  {
    id: "remedy",
    label:
      "Log the lost trips, commission a livestock barge & name a review date",
    crossingStamp: "REMEDY SCHEDULED · REVIEW SET",
    crossingSub: "Checkable by the village next week",
    crossingTone: "resolved",
    caption:
      "This gives the village a concrete remedy they can verify next week. Notice the right meter still didn’t budge: good governance is auditable; realization is not.",
  },
];

export function CivicRemediationLedger() {
  const { darkInk, artTheme } = useReader();

  const [choice, setChoice] = useState<PetitionOptionId | null>(null);
  const [tested, setTested] = useState<PetitionOptionId[]>([]);
  const firstBtnRef = useRef<HTMLButtonElement>(null);

  const active = choice
    ? PETITION_OPTIONS.find((o) => o.id === choice) ?? null
    : null;

  const handleChoose = (id: PetitionOptionId) => {
    setChoice(id);
    setTested((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleReset = () => {
    setChoice(null);
    setTested([]);
    firstBtnRef.current?.focus();
  };

  const stampBg =
    active?.crossingTone === "resolved"
      ? "#1D4ED8"
      : active?.crossingTone === "amber"
      ? "#B45309"
      : "#B91C1C";

  return (
    <figure
      aria-label="A Petition Arrives at Dawn interactive ledger"
      className={`mx-auto max-w-[740px] p-4 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      {/* Fixed Zine Petition Banner */}
      <div
        className={`rounded-xl p-3.5 sm:p-4 mb-3 border-2 ${
          darkInk
            ? "bg-[#14532D]/45 border-emerald-500/40 text-[#FFFBEB]"
            : "bg-[#14532D] border-[#14532D] text-[#FFFBEB]"
        }`}
      >
        <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-amber-300">
          DAWN PETITION · RIVER CROSSING
        </div>
        <p className="mt-1 text-xs sm:text-sm leading-snug opacity-95">
          Bridge closed for cracked pier. Replacement ferry cannot carry
          livestock. Market day starts in 4 hours.
        </p>
      </div>

      {/* Two Side-by-Side Status Readouts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
        <div
          className={`rounded-xl border p-3 ${
            darkInk
              ? "border-emerald-700/60 bg-[#08130D]"
              : "border-[#14532D]/25 bg-[#FFFBEB]"
          }`}
        >
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-65">
            Village Crossing
          </div>
          <div
            className="mt-1.5 inline-block rounded px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white transition-colors duration-200"
            style={{ backgroundColor: stampBg }}
          >
            {active?.crossingStamp ?? "BLOCKED"}
          </div>
          <div className="mt-1 text-[11px] opacity-75">
            {active?.crossingSub ?? "Awaiting royal seal order"}
          </div>
        </div>

        <div
          className={`rounded-xl border p-3 ${
            darkInk
              ? "border-zinc-700 bg-zinc-900/70 text-zinc-200"
              : "border-zinc-300 bg-zinc-100 text-zinc-700"
          }`}
        >
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-65">
            Inner Freedom
          </div>
          <div className="mt-1.5 inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider bg-zinc-500/20">
            <Lock className="h-3 w-3 shrink-0" />
            <span>UNAUDITABLE</span>
          </div>
          <div className="mt-1 text-[11px] opacity-75">
            Unmeasurable from outside
          </div>
        </div>
      </div>

      {/* 3 Full-Width Response Buttons */}
      <div className="space-y-2">
        {PETITION_OPTIONS.map((opt, idx) => {
          const isSelected = choice === opt.id;
          return (
            <button
              key={opt.id}
              ref={idx === 0 ? firstBtnRef : undefined}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleChoose(opt.id)}
              className={`w-full min-h-[50px] text-left rounded-xl border-2 px-3.5 py-2.5 text-xs sm:text-sm font-semibold leading-snug transition focus-visible:outline-none focus-visible:ring-2 ${
                isSelected
                  ? darkInk
                    ? "border-amber-400 bg-amber-500/15"
                    : "border-[#14532D] bg-[#14532D]/10"
                  : darkInk
                  ? "border-emerald-800/60 bg-[#0B1911] hover:border-emerald-500/60"
                  : "border-[#14532D]/20 bg-white hover:border-[#14532D]/60"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Fixed Caption Reserve */}
      <figcaption
        aria-live="polite"
        className="mt-3 min-h-[60px] text-xs sm:text-sm leading-relaxed border-l-4 pl-3 flex items-center"
        style={{ borderColor: stampBg }}
      >
        {active?.caption ??
          "A cracked bridge is a public fact. Choose an order to stamp with the royal seal."}
      </figcaption>

      {/* Footer Utility Row */}
      <div className="mt-3 pt-2 border-t border-current/15 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider opacity-60">
          {tested.length}/3 orders stamped
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider border border-current/30 hover:border-current transition"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset petition
        </button>
      </div>

      {tested.length >= 2 && (
        <p className="mt-3 text-xs sm:text-sm font-semibold italic opacity-85">
          Why did the right-hand meter refuse to move even when you chose the
          best civic remedy?
        </p>
      )}
    </figure>
  );
}
