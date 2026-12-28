"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { StoryBlock } from "@/types/curriculum";
import { useReader } from "@/components/reader/ReaderContext";

type SpeedOption = "SLOW" | "MEDIUM" | "FAST";

const SPEED_MULTIPLIER: Record<SpeedOption, number> = {
  SLOW: 0.45,
  MEDIUM: 1,
  FAST: 2.2,
};

export function PlayableSimulationBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "playableSimulation" }>;
}) {
  const { darkInk, reduceMotion, accentPrimary, textOnAccent, artTheme } =
    useReader();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<SpeedOption>("MEDIUM");
  const [step, setStep] = useState(() =>
    Math.min(block.totalSteps, Math.max(1, Math.round(block.totalSteps * 0.25)))
  );
  const [descOpen, setDescOpen] = useState(false);

  useEffect(() => {
    if (reduceMotion) setPlaying(false);
  }, [reduceMotion]);

  useEffect(() => {
    if (!playing || reduceMotion) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      setStep((prev) => {
        const stepsPerSecond =
          Math.max(0.85, block.totalSteps * 0.16) * SPEED_MULTIPLIER[speed];
        const delta = dt * stepsPerSecond;
        const next = prev + delta;
        if (next >= block.totalSteps) {
          setPlaying(false);
          return block.totalSteps;
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed, block.totalSteps, reduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, rect.width);
    const h = 220;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const progress = step / block.totalSteps;
    const ink = darkInk ? "#E5E7EB" : "#1A1A1A";
    const muted = darkInk ? "rgba(255,255,255,0.14)" : "rgba(26,26,26,0.12)";

    if (block.variant === "election-wiring") {
      const cols = 22;
      const rows = 8;
      const padX = 24;
      const padY = 24;
      const cellW = (w - padX * 2) / cols;
      const cellH = (h - padY * 2 - 22) / rows;
      const totalNodes = cols * rows;
      const litCount = Math.floor(progress * totalNodes);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const cx = padX + c * cellW + cellW / 2;
          const cy = padY + r * cellH + cellH / 2;
          const isLit = idx <= litCount;

          if (isLit && c > 0 && idx % 3 === 0) {
            ctx.beginPath();
            ctx.moveTo(cx - cellW, cy);
            ctx.lineTo(cx, cy);
            ctx.strokeStyle = `${accentPrimary}55`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(cx, cy, isLit ? 4.2 : 2.2, 0, Math.PI * 2);
          ctx.fillStyle = isLit ? accentPrimary : muted;
          ctx.fill();
        }
      }

      ctx.fillStyle = ink;
      ctx.font = "600 11px monospace";
      ctx.fillText(
        `BOOTHS: ${Math.round(progress * 224)}k/224k • VOTERS: ${(
          progress * 173.2
        ).toFixed(1)}M`,
        24,
        h - 12
      );
    } else if (block.variant === "satyagraha-network") {
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.min(w, h) * 0.4;

      for (let ring = 1; ring <= 4; ring++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR / 4) * ring, 0, Math.PI * 2);
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      const nodeCount = 24;
      const activeNodes = Math.floor(progress * nodeCount);
      for (let i = 0; i < nodeCount; i++) {
        const angle = (i / nodeCount) * Math.PI * 2 - Math.PI / 2;
        const radius = (0.28 + (i % 4) * 0.2) * maxR;
        const nx = cx + Math.cos(angle) * radius;
        const ny = cy + Math.sin(angle) * radius;

        if (i <= activeNodes) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(nx, ny);
          ctx.strokeStyle = `${accentPrimary}66`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(nx, ny, i <= activeNodes ? 5.5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = i <= activeNodes ? accentPrimary : muted;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
    } else if (block.variant === "assumption-shredder") {
      const layers = block.shredderLayers ?? [
        {
          layer: "Branch & Paper Clearing",
          legacyAssumption: "Requires physical clerks",
          firstPrinciplesTruth: "Digital ledger settles packets",
        },
        {
          layer: "Plastic Card Network (2% MDR)",
          legacyAssumption: "Needs proprietary swipe rails",
          firstPrinciplesTruth: "Open HTTP APIs move rupees",
        },
        {
          layer: "Closed Wallet Silo",
          legacyAssumption: "Users stay inside one app",
          firstPrinciplesTruth: "Interoperable Virtual ID (@upi)",
        },
        {
          layer: "Bedrock UPI Protocol",
          legacyAssumption: "Settlement takes 2–3 days",
          firstPrinciplesTruth: "Zero-fee instant P2P transfer",
        },
      ];
      const barH = 30;
      const gap = 14;
      const startY = 22;

      layers.forEach((item, idx) => {
        const y = startY + idx * (barH + gap);
        const threshold = (idx + 1) * 0.24;
        const isLast = idx === layers.length - 1;
        const stripped = !isLast && progress >= threshold;
        const barW = stripped
          ? 120
          : Math.max(120, (w - 48) * (isLast ? 1 : 1 - progress * 0.45));

        ctx.fillStyle = isLast
          ? accentPrimary
          : stripped
          ? muted
          : `${accentPrimary}77`;
        ctx.beginPath();
        ctx.roundRect(24, y, barW, barH, 8);
        ctx.fill();

        ctx.fillStyle = isLast ? "#111215" : ink;
        ctx.font = "600 11.5px sans-serif";
        ctx.fillText(
          stripped ? `✕ ${item.layer} (Shredded)` : item.layer,
          36,
          y + 19
        );
      });
    } else {
      const pad = 28;
      const trackW = w - pad * 2;
      const springPos = 1 - Math.exp(-6 * progress) * Math.cos(14 * progress);
      const clampedSpring = Math.max(0, Math.min(1.12, springPos));

      ctx.strokeStyle = muted;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pad, 72);
      ctx.lineTo(pad + trackW, 72);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pad + trackW * progress, 72, 10, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
      ctx.font = "600 11px monospace";
      ctx.fillText("RIGID LINEAR", pad, 50);

      ctx.strokeStyle = muted;
      ctx.beginPath();
      ctx.moveTo(pad, 150);
      ctx.lineTo(pad + trackW, 150);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pad + trackW * clampedSpring, 150, 12, 0, Math.PI * 2);
      ctx.fillStyle = accentPrimary;
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.fillText("DAMPED SPRING", pad, 126);
    }
  }, [step, block.totalSteps, block.variant, block.shredderLayers, darkInk, accentPrimary]);

  const metricDisplay = useMemo(() => {
    const ratio = step / block.totalSteps;
    if (block.variant === "election-wiring") {
      return `${Math.round(ratio * 224)}${block.unit ?? ""}`;
    }
    if (block.variant === "assumption-shredder") {
      return `${Math.min(4, Math.floor(ratio * 4))}/4`;
    }
    return `${Math.round(step)}${block.unit ?? ""}`;
  }, [step, block.totalSteps, block.variant, block.unit]);

  const activeShredCount = Math.floor((step / block.totalSteps) * 4);

  return (
    <section
      className={`mx-auto max-w-[900px] p-4 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <span
            className="font-mono text-[11px] font-bold uppercase tracking-wider"
            style={{ color: accentPrimary }}
          >
            Playable Simulation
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

        <div
          className="rounded-2xl border px-3.5 py-2 text-right shrink-0"
          style={{
            borderColor: `${accentPrimary}55`,
            backgroundColor: `${accentPrimary}18`,
          }}
        >
          <div className="font-mono text-[10px] uppercase tracking-wider opacity-75">
            {block.metricLabel}
          </div>
          <div className="font-mono text-lg font-bold">{metricDisplay}</div>
        </div>
      </div>

      {/* HTML5 Canvas Stage */}
      <div
        className={`overflow-hidden ${
          darkInk ? artTheme.innerStageDarkClass : artTheme.innerStageLightClass
        }`}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-[220px] block"
          aria-label={block.title}
        />
      </div>

      {/* Optional Shredder Layer Cards */}
      {block.shredderLayers && block.shredderLayers.length > 0 && (
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {block.shredderLayers.map((layer, idx) => {
            const unlocked = activeShredCount >= idx + 1;
            return (
              <div
                key={layer.layer}
                className={`rounded-xl border p-3 text-xs transition ${
                  unlocked
                    ? darkInk
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-emerald-600/35 bg-emerald-500/10"
                    : darkInk
                    ? "border-white/10 bg-black/20 opacity-65"
                    : "border-[#E3DDD0] bg-white/60 opacity-70"
                }`}
              >
                <div className="flex items-center justify-between font-mono font-bold">
                  <span>{layer.layer}</span>
                  {unlocked && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                </div>
                <div className="mt-1 opacity-75">
                  {unlocked ? layer.firstPrinciplesTruth : layer.legacyAssumption}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tactile Controls */}
      <div className="mt-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={reduceMotion}
              onClick={() => {
                if (step >= block.totalSteps) setStep(0);
                setPlaying((p) => !p);
              }}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition active:scale-95 disabled:opacity-45"
              style={{ backgroundColor: accentPrimary, color: textOnAccent }}
            >
              {playing ? (
                <>
                  <Pause className="h-4 w-4 fill-current" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  Play
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(0);
              }}
              className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                darkInk
                  ? "border-white/15 hover:bg-white/5"
                  : "border-stone-300 bg-white/70 hover:bg-white"
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restart
            </button>
          </div>

          <div
            role="radiogroup"
            aria-label="Simulation speed"
            className={`inline-flex items-center rounded-xl border p-1 ${
              darkInk
                ? "border-white/10 bg-black/30"
                : "border-stone-300 bg-white/60"
            }`}
          >
            {(["SLOW", "MEDIUM", "FAST"] as SpeedOption[]).map((opt) => (
              <button
                key={opt}
                type="button"
                role="radio"
                aria-checked={speed === opt}
                onClick={() => setSpeed(opt)}
                className={`min-h-[36px] rounded-lg px-2.5 text-[11px] font-mono font-bold transition ${
                  speed === opt ? "shadow-sm" : "opacity-65 hover:opacity-100"
                }`}
                style={
                  speed === opt
                    ? { backgroundColor: accentPrimary, color: textOnAccent }
                    : undefined
                }
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div
          className="flex items-center gap-3 min-h-[44px] touch-pan-x"
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-70 shrink-0">
            Step
          </span>
          <input
            type="range"
            min={0}
            max={block.totalSteps}
            value={Math.round(step)}
            onChange={(e) => {
              setPlaying(false);
              setStep(Number(e.target.value));
            }}
            style={{ accentColor: accentPrimary }}
            className="w-full cursor-pointer h-6 touch-pan-x"
          />
          <span className="font-mono text-xs font-semibold w-14 text-right shrink-0">
            {Math.round(step)}/{block.totalSteps}
          </span>
        </div>
      </div>

      <div className="mt-2 border-t border-current/10 pt-2">
        <button
          type="button"
          onClick={() => setDescOpen((v) => !v)}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono font-semibold opacity-75 hover:opacity-100"
        >
          <ChevronRight
            className={`h-3.5 w-3.5 transition-transform ${
              descOpen ? "rotate-90" : ""
            }`}
          />
          Text description
        </button>
        <AnimatePresence initial={false}>
          {descOpen && (
            <motion.p
              initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              className="overflow-hidden text-xs sm:text-sm leading-relaxed opacity-80 pb-2"
            >
              {block.description}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
