"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { StoryBlock } from "@/types/curriculum";
import { useReader } from "@/components/reader/ReaderContext";

export function ScrollyVisualBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "scrollyVisual" }>;
}) {
  const {
    darkInk,
    reduceMotion,
    accentPrimary,
    accentSecondary,
    textOnAccent,
    artTheme,
  } = useReader();
  const sectionRef = useRef<HTMLElement>(null);
  const [stepIdx, setStepIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const scrollBarScaleX = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);

  const currentStep = block.steps[stepIdx] ?? block.steps[0];
  if (!currentStep) return null;

  const totalSeats = currentStep.seatBreakdown
    ? currentStep.seatBreakdown.reduce((acc, s) => acc + s.seats, 0)
    : 0;

  const lastStepSeats =
    block.steps[block.steps.length - 1]?.seatBreakdown?.reduce(
      (acc, s) => acc + s.seats,
      0
    ) ?? 0;
  const isPartialTally =
    lastStepSeats === 489 &&
    block.steps.some((st) => st.label.toLowerCase().includes("phase"));
  const seatDenominator = isPartialTally ? 489 : totalSeats;

  return (
    <section
      ref={sectionRef}
      className={`mx-auto max-w-[900px] p-5 sm:p-7 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      {!reduceMotion && (
        <div className="h-1 w-full rounded-full bg-current/10 overflow-hidden mb-4">
          <motion.div
            style={{ scaleX: scrollBarScaleX, backgroundColor: accentPrimary }}
            className="h-full origin-left rounded-full"
          />
        </div>
      )}

      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <div>
          <span
            className="font-mono text-[11px] font-bold uppercase tracking-wider"
            style={{ color: accentPrimary }}
          >
            Interactive Data Stage
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold mt-0.5">
            {block.title}
          </h3>
          {block.subtitle && (
            <p className="text-xs sm:text-sm opacity-70 mt-1">
              {block.subtitle}
            </p>
          )}
        </div>
        <span
          className="rounded-full px-3 py-1 font-mono text-xs font-bold"
          style={{
            backgroundColor: `${accentPrimary}22`,
            color: accentPrimary,
          }}
        >
          {currentStep.label}
        </span>
      </div>

      {/* Seat Distribution Stacked Parliament Mosaic */}
      {block.variant === "seat-distribution" && currentStep.seatBreakdown && (
        <div
          className={`mb-5 p-4 sm:p-5 ${
            darkInk
              ? artTheme.innerStageDarkClass
              : artTheme.innerStageLightClass
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono mb-2.5">
            <span className="font-bold uppercase tracking-wider">
              Seat Distribution
            </span>
            <span className="opacity-70">
              {isPartialTally
                ? `${totalSeats} / 489 Seats Tallied`
                : `${totalSeats} Seats`}
            </span>
          </div>

          <div className="flex h-10 w-full overflow-hidden rounded-xl border border-current/15">
            {currentStep.seatBreakdown.map((seg) => {
              const widthPct =
                seatDenominator > 0 ? (seg.seats / seatDenominator) * 100 : 0;
              return (
                <motion.div
                  key={seg.party}
                  initial={false}
                  animate={{ width: `${widthPct}%` }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 220, damping: 26 }
                  }
                  title={`${seg.party}: ${seg.seats} seats`}
                  style={{ backgroundColor: seg.color }}
                  className="h-full border-r border-black/15 last:border-r-0"
                />
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap gap-3 text-xs">
            {currentStep.seatBreakdown.map((seg) => (
              <span
                key={seg.party}
                className="inline-flex items-center gap-1.5 font-mono"
              >
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="font-semibold">{seg.party}:</span>
                <span className="opacity-80">{seg.seats}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Venn / Quadrant Diagram */}
      {block.variant === "venn-intersection" && (
        <div
          className={`mb-5 p-4 flex flex-col items-center ${
            darkInk
              ? artTheme.innerStageDarkClass
              : artTheme.innerStageLightClass
          }`}
        >
          <svg
            viewBox="0 0 360 165"
            className="w-full max-w-md h-40 overflow-visible"
          >
            {(() => {
              const overlap = currentStep.vennOverlap ?? 30;
              const offset = Math.max(22, 96 - (overlap / 100) * 68);
              return (
                <>
                  <motion.circle
                    animate={{ cx: 180 - offset }}
                    transition={{ type: "spring", stiffness: 200, damping: 24 }}
                    cy={78}
                    r={56}
                    fill={darkInk ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"}
                    stroke={darkInk ? "#9CA3AF" : "#57534E"}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <motion.circle
                    animate={{ cx: 180 + offset }}
                    transition={{ type: "spring", stiffness: 200, damping: 24 }}
                    cy={78}
                    r={56}
                    fill={`${accentPrimary}28`}
                    stroke={accentPrimary}
                    strokeWidth="2.5"
                  />
                  <text
                    x={56}
                    y={154}
                    fontSize="10"
                    fontFamily="monospace"
                    fill={darkInk ? "#D1D5DB" : "#44403C"}
                  >
                    {currentStep.vennLeftLabel ?? "Design Thinking"}
                  </text>
                  <text
                    x={204}
                    y={154}
                    fontSize="10"
                    fontFamily="monospace"
                    fill={accentPrimary}
                  >
                    {currentStep.vennRightLabel ?? "First Principles"}
                  </text>
                </>
              );
            })()}
          </svg>
        </div>
      )}

      {/* High-Contrast Bar Chart with Dotted Comparison Baselines */}
      <div
        className={`p-4 sm:p-5 space-y-4 ${
          darkInk
            ? artTheme.innerStageDarkClass
            : artTheme.innerStageLightClass
        }`}
      >
        {currentStep.metrics.map((m, mIdx) => {
          const pct = Math.min(100, Math.round((m.value / m.max) * 100));
          const basePct =
            typeof m.baseline === "number"
              ? Math.min(100, Math.round((m.baseline / m.max) * 100))
              : null;
          const barColor = mIdx % 2 === 1 ? accentSecondary : accentPrimary;

          return (
            <div key={m.label}>
              <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                <span className="font-mono uppercase tracking-wider">
                  {m.label}
                </span>
                <div className="flex items-center gap-3 font-mono">
                  {basePct !== null && (
                    <span className="opacity-55 text-[11px]">
                      Baseline: {m.baseline}
                      {m.unit ?? ""}
                    </span>
                  )}
                  <span className="font-bold text-sm">
                    {m.value}
                    {m.unit ?? ""}
                  </span>
                </div>
              </div>

              <div
                className={`relative h-7 rounded-lg overflow-hidden ${
                  darkInk ? "bg-white/5" : "bg-stone-200/80"
                }`}
              >
                <motion.div
                  initial={false}
                  animate={{ width: `${pct}%` }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 220, damping: 26 }
                  }
                  className="h-full rounded-lg"
                  style={{ backgroundColor: barColor }}
                />
                {basePct !== null && (
                  <div
                    title={`Comparison baseline: ${m.baseline}${m.unit ?? ""}`}
                    style={{ left: `${basePct}%` }}
                    className={`absolute inset-y-0 w-0.5 border-l-2 border-dotted ${
                      darkInk ? "border-white/80" : "border-stone-900/80"
                    }`}
                  />
                )}
              </div>
            </div>
          );
        })}

        <p
          className={`pt-2 ${artTheme.bodyProseClass} text-sm sm:text-base leading-relaxed opacity-85`}
        >
          {currentStep.caption}
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {block.steps.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-mono font-semibold transition ${
                idx === stepIdx
                  ? "shadow"
                  : darkInk
                  ? "bg-white/5 hover:bg-white/10"
                  : "bg-black/5 hover:bg-black/10"
              }`}
              style={
                idx === stepIdx
                  ? { backgroundColor: accentPrimary, color: textOnAccent }
                  : undefined
              }
            >
              {s.label}
            </button>
          ))}
        </div>

        {block.steps.length > 1 && (
          <div
            className="flex items-center gap-3 min-h-[44px] touch-pan-x"
            onPointerDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
          >
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-65 shrink-0">
              {block.sliderLabel}
            </span>
            <input
              type="range"
              min={0}
              max={block.steps.length - 1}
              step={1}
              value={stepIdx}
              onChange={(e) => setStepIdx(Number(e.target.value))}
              style={{ accentColor: accentPrimary }}
              className="w-full cursor-pointer h-6 touch-pan-x"
            />
          </div>
        )}
      </div>
    </section>
  );
}
