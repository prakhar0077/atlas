"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
} from "framer-motion";
import { useGesture } from "@use-gesture/react";
import {
  ArrowUpRight,
  Check,
  Compass,
  Lock,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Course, LearningProgressState, Module } from "@/types/curriculum";
import { axialToPixel, getClusterOuterEdges, hexPolygonPoints } from "@/lib/hex";
import { getCourseStats, getModuleStats } from "@/lib/curriculum";

interface HexUniverseCanvasProps {
  courses: Course[];
  progress: LearningProgressState;
  onSelectModule: (course: Course, mod: Module) => void;
}

const MIN_SCALE = 0.65;
const MAX_SCALE = 2.35;
const REVEAL_THRESHOLD = 1.35;
const FOCUS_SCALE = 1.68;
const MACRO_HEX_SIZE = 32;
const MICRO_HEX_SPACING = 76;
const MICRO_HEX_RADIUS = 38;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

export function HexUniverseCanvas({
  courses,
  progress,
  onSelectModule,
}: HexUniverseCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Raw motion values updated directly by gestures or programmatic animations
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const targetScale = useMotionValue(0.95);

  const springX = useSpring(targetX, { stiffness: 260, damping: 32, mass: 0.8 });
  const springY = useSpring(targetY, { stiffness: 260, damping: 32, mass: 0.8 });
  const springScale = useSpring(targetScale, {
    stiffness: 240,
    damping: 30,
    mass: 0.8,
  });

  const [displayScale, setDisplayScale] = useState(0.95);
  const [focusedCourseId, setFocusedCourseId] = useState<string | null>(null);
  const [comingSoonToast, setComingSoonToast] = useState<string | null>(null);

  // Responsive default zoom so mobile screens see all 6 islands clearly on load
  useEffect(() => {
    const updateInitialScale = () => {
      if (typeof window === "undefined") return;
      const w = window.innerWidth;
      const initial = w < 520 ? 0.72 : w < 900 ? 0.88 : 1.0;
      targetScale.set(initial);
      setDisplayScale(initial);
    };
    updateInitialScale();
  }, [targetScale]);

  useMotionValueEvent(springScale, "change", (latest) => {
    setDisplayScale(latest);
    if (latest <= REVEAL_THRESHOLD && focusedCourseId !== null) {
      setFocusedCourseId(null);
    }
  });

  const isMicroView = displayScale > REVEAL_THRESHOLD;

  const clampPan = useCallback((x: number, y: number, s: number) => {
    const maxOffset = 460 * s;
    return {
      x: clamp(x, -maxOffset, maxOffset),
      y: clamp(y, -maxOffset, maxOffset),
    };
  }, []);

  const zoomToPoint = useCallback(
    (nextScaleRaw: number, clientX?: number, clientY?: number) => {
      const nextScale = clamp(nextScaleRaw, MIN_SCALE, MAX_SCALE);
      const prevScale = targetScale.get();
      const prevX = targetX.get();
      const prevY = targetY.get();

      if (
        containerRef.current &&
        typeof clientX === "number" &&
        typeof clientY === "number"
      ) {
        const rect = containerRef.current.getBoundingClientRect();
        const cx = clientX - (rect.left + rect.width / 2);
        const cy = clientY - (rect.top + rect.height / 2);
        const worldX = (cx - prevX) / prevScale;
        const worldY = (cy - prevY) / prevScale;
        const clamped = clampPan(
          cx - worldX * nextScale,
          cy - worldY * nextScale,
          nextScale
        );
        targetX.set(clamped.x);
        targetY.set(clamped.y);
      } else {
        const ratio = nextScale / prevScale;
        const clamped = clampPan(prevX * ratio, prevY * ratio, nextScale);
        targetX.set(clamped.x);
        targetY.set(clamped.y);
      }

      targetScale.set(nextScale);
    },
    [clampPan, targetScale, targetX, targetY]
  );

  const focusIsland = useCallback(
    (course: Course) => {
      if (course.status === "coming_soon") {
        setComingSoonToast(`${course.shortTitle} island is coming soon.`);
        setTimeout(() => setComingSoonToast(null), 2400);
        return;
      }

      setFocusedCourseId(course.id);
      const nextScale = Math.max(FOCUS_SCALE, targetScale.get());
      const nextX = -course.islandPosition.x * nextScale;
      const nextY = -course.islandPosition.y * nextScale;
      const clamped = clampPan(nextX, nextY, nextScale);
      targetScale.set(nextScale);
      targetX.set(clamped.x);
      targetY.set(clamped.y);
    },
    [clampPan, targetScale, targetX, targetY]
  );

  const resetView = useCallback(() => {
    const w = typeof window !== "undefined" ? window.innerWidth : 1024;
    const baseScale = w < 520 ? 0.72 : w < 900 ? 0.88 : 1.0;
    setFocusedCourseId(null);
    targetScale.set(baseScale);
    targetX.set(0);
    targetY.set(0);
  }, [targetScale, targetX, targetY]);

  // Smooth touch pan, pinch-to-zoom, and desktop wheel/trackpad zoom
  const gestureStartRef = useRef({ x: 0, y: 0, scale: 1 });
  const didDragRef = useRef(false);

  useGesture(
    {
      onDragStart: () => {
        gestureStartRef.current = {
          x: targetX.get(),
          y: targetY.get(),
          scale: targetScale.get(),
        };
        didDragRef.current = false;
      },
      onDrag: ({ movement: [mx, my], pinching }) => {
        if (pinching) return;
        if (Math.hypot(mx, my) > 8) {
          didDragRef.current = true;
        }
        const s = targetScale.get();
        const clamped = clampPan(
          gestureStartRef.current.x + mx,
          gestureStartRef.current.y + my,
          s
        );
        targetX.set(clamped.x);
        targetY.set(clamped.y);
      },
      onDragEnd: () => {
        setTimeout(() => {
          didDragRef.current = false;
        }, 60);
      },
      onPinchStart: () => {
        gestureStartRef.current = {
          x: targetX.get(),
          y: targetY.get(),
          scale: targetScale.get(),
        };
      },
      onPinch: ({ offset: [d], origin: [ox, oy] }) => {
        // offset[0] tracks cumulative pinch scale factor when configured with scaleBounds
        zoomToPoint(d, ox, oy);
      },
      onWheel: ({ event, delta: [, dy], ctrlKey }) => {
        event.preventDefault();
        const factor = ctrlKey ? -dy * 0.01 : -dy * 0.0022;
        const nextScale = targetScale.get() * (1 + factor);
        zoomToPoint(nextScale, event.clientX, event.clientY);
      },
    },
    {
      target: containerRef,
      drag: { filterTaps: true },
      pinch: {
        scaleBounds: { min: MIN_SCALE, max: MAX_SCALE },
        from: () => [targetScale.get(), 0],
      },
      wheel: { eventOptions: { passive: false } },
    }
  );

  // Precompute island SVG geometry once
  const islandGeometry = useMemo(() => {
    return courses.map((course) => {
      const tiles = course.islandTiles.map((coord) => {
        const px = axialToPixel(coord, MACRO_HEX_SIZE);
        return {
          key: `${coord.q},${coord.r}`,
          x: px.x,
          y: px.y,
          points: hexPolygonPoints(px.x, px.y, MACRO_HEX_SIZE - 1.5),
        };
      });
      const outerEdges = getClusterOuterEdges(
        course.islandTiles,
        MACRO_HEX_SIZE
      );
      return { courseId: course.id, tiles, outerEdges };
    });
  }, [courses]);

  return (
    <div
      ref={containerRef}
      onPointerDownCapture={() => {
        didDragRef.current = false;
      }}
      className="relative h-dvh w-full overflow-hidden bg-obsidian-grid select-none touch-none cursor-grab active:cursor-grabbing"
    >
      {/* Ambient radial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(8,9,12,0.72)_100%)]" />

      {/* World Viewport Root centered at (50%, 50%) */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          scale: springScale,
          transformOrigin: "0 0",
        }}
        className="absolute left-1/2 top-1/2 will-change-transform"
      >
        {/* Subtle constellation lines connecting islands */}
        <svg
          className="pointer-events-none overflow-visible"
          width="1"
          height="1"
          viewBox="0 0 1 1"
        >
          {courses
            .filter((c) => c.status === "active")
            .map((activeCourse) =>
              courses
                .filter((other) => other.id !== activeCourse.id)
                .slice(0, 2)
                .map((other) => (
                  <line
                    key={`${activeCourse.id}-${other.id}`}
                    x1={activeCourse.islandPosition.x}
                    y1={activeCourse.islandPosition.y}
                    x2={other.islandPosition.x}
                    y2={other.islandPosition.y}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                  />
                ))
            )}
        </svg>

        {/* Render each Knowledge Island */}
        {courses.map((course, idx) => {
          const geom = islandGeometry[idx];
          const isActive = course.status === "active";
          const stats = getCourseStats(course, progress);
          const showMicroNodes = isActive && isMicroView;

          return (
            <div
              key={course.id}
              style={{
                left: course.islandPosition.x,
                top: course.islandPosition.y,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              {/* Island Glow Aura */}
              {isActive && (
                <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={{
                      opacity: showMicroNodes ? 0.3 : [0.45, 0.72, 0.45],
                      scale: showMicroNodes ? 1.08 : [0.98, 1.03, 0.98],
                    }}
                    transition={{
                      duration: 4.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-64 w-64 rounded-full blur-3xl"
                    style={{ backgroundColor: course.accent.glow }}
                  />
                </div>
              )}

              {/* SVG Hexagonal Cluster Silhouette */}
              <div
                onClick={() => {
                  if (didDragRef.current) return;
                  if (!isMicroView) {
                    focusIsland(course);
                  }
                }}
                className={`relative ${
                  !isMicroView ? "cursor-pointer" : "pointer-events-none"
                }`}
              >
                <svg
                  width="360"
                  height="360"
                  viewBox="-180 -180 360 360"
                  className="overflow-visible transition-opacity duration-300"
                  style={{
                    opacity: isActive
                      ? showMicroNodes
                        ? 0.35
                        : 1
                      : showMicroNodes
                      ? 0.2
                      : 0.55,
                  }}
                >
                  {/* Individual Hex Tiles */}
                  {geom.tiles.map((tile, tIdx) => (
                    <g key={tile.key}>
                      <polygon
                        points={tile.points}
                        fill={
                          isActive
                            ? tIdx % 3 === 0
                              ? course.accent.surfaceTint
                              : "rgba(24, 27, 33, 0.92)"
                            : "rgba(22, 24, 29, 0.65)"
                        }
                        stroke={
                          isActive
                            ? course.accent.borderTint
                            : "rgba(255, 255, 255, 0.08)"
                        }
                        strokeWidth={isActive ? 1.15 : 0.9}
                      />
                      {isActive && tIdx % 4 === 0 && (
                        <circle
                          cx={tile.x}
                          cy={tile.y}
                          r={2.5}
                          fill={course.accent.secondary}
                          opacity={0.7}
                        />
                      )}
                    </g>
                  ))}

                  {/* Unified Outer Perimeter Glow */}
                  <g
                    style={{
                      filter: isActive
                        ? `drop-shadow(0 0 8px ${course.accent.primary})`
                        : undefined,
                    }}
                  >
                    {geom.outerEdges.map((edge, eIdx) => (
                      <line
                        key={eIdx}
                        x1={edge.x1}
                        y1={edge.y1}
                        x2={edge.x2}
                        y2={edge.y2}
                        stroke={
                          isActive
                            ? course.accent.primary
                            : course.accent.borderTint
                        }
                        strokeWidth={isActive ? 2.6 : 1.4}
                        strokeLinecap="round"
                        strokeDasharray={isActive ? undefined : "4 4"}
                      />
                    ))}
                  </g>
                </svg>

                {/* Macro View Center Label */}
                <AnimatePresence>
                  {!showMicroNodes && (
                    <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.88 }}
                        transition={{ duration: 0.22 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (didDragRef.current) return;
                          focusIsland(course);
                        }}
                        className="flex flex-col items-center gap-1.5 text-center pointer-events-auto focus:outline-none group"
                      >
                        <span
                          className={`rounded-2xl px-3.5 py-2 backdrop-blur-md border shadow-xl transition-transform group-hover:scale-105 ${
                            isActive
                              ? "bg-obsidian-bg/85 border-white/15"
                              : "bg-obsidian-bg/70 border-white/10"
                          }`}
                        >
                          <span
                            className="block text-sm font-bold tracking-tight whitespace-nowrap"
                            style={{
                              color: isActive ? "#F9FAFB" : "#9CA3AF",
                            }}
                          >
                            {course.shortTitle}
                          </span>
                          {isActive ? (
                            <span className="mt-0.5 flex items-center justify-center gap-1.5 text-[11px] font-mono">
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: course.accent.primary }}
                              />
                              <span style={{ color: course.accent.secondary }}>
                                {stats.completedLessons}/{stats.totalLessons} done
                              </span>
                            </span>
                          ) : (
                            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                              <Lock className="h-2.5 w-2.5" />
                              Coming Soon
                            </span>
                          )}
                        </span>
                      </motion.button>
                    </div>
                  )}
                </AnimatePresence>

                {/* Micro View (> 1.35x): Island Header + Sub-Topic Hex Nodes */}
                <AnimatePresence>
                  {showMicroNodes && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 26,
                      }}
                      className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    >
                      {/* Island Header -> Opens Course Pathway */}
                      <Link
                        href={`/course/${course.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (didDragRef.current) {
                            e.preventDefault();
                          }
                        }}
                        style={{
                          borderColor: course.accent.borderTint,
                          boxShadow: `0 8px 28px -6px ${course.accent.glow}`,
                        }}
                        className="pointer-events-auto cursor-pointer absolute -top-11 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border bg-obsidian-bg/95 px-3.5 py-1.5 text-xs font-semibold text-zinc-100 backdrop-blur-md hover:bg-obsidian-elevated transition active:scale-95 whitespace-nowrap z-20"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: course.accent.primary }}
                        />
                        <span>{course.shortTitle}</span>
                        <span className="font-mono text-[10px] text-zinc-400">
                          {stats.percentComplete}%
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          style={{ color: course.accent.secondary }}
                        />
                      </Link>

                      {/* Sub-Topic Module Hex Nodes */}
                      {course.modules.map((mod, mIdx) => {
                        const pos = axialToPixel(mod.hexCoord, MICRO_HEX_SPACING);
                        const modStats = getModuleStats(mod, progress);
                        const isPartial =
                          modStats.completedLessons > 0 && !modStats.isComplete;

                        return (
                          <div
                            key={mod.id}
                            style={{
                              left: `calc(50% + ${pos.x}px)`,
                              top: `calc(50% + ${pos.y}px)`,
                            }}
                            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-10"
                          >
                            <motion.div
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{
                                delay: mIdx * 0.04,
                                type: "spring",
                                stiffness: 340,
                                damping: 24,
                              }}
                              whileHover={{ scale: 1.07 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (didDragRef.current) return;
                                  onSelectModule(course, mod);
                                }}
                                aria-label={`Preview ${course.shortTitle}: ${mod.title}`}
                                className="pointer-events-auto cursor-pointer flex items-center justify-center focus:outline-none group"
                              >
                                <div className="pointer-events-none relative flex items-center justify-center">
                                  <svg
                                    width={MICRO_HEX_RADIUS * 2 + 16}
                                    height={MICRO_HEX_RADIUS * 2 + 16}
                                    viewBox={`-${MICRO_HEX_RADIUS + 8} -${
                                      MICRO_HEX_RADIUS + 8
                                    } ${(MICRO_HEX_RADIUS + 8) * 2} ${
                                      (MICRO_HEX_RADIUS + 8) * 2
                                    }`}
                                    className="overflow-visible"
                                  >
                                    {/* Glowing Completion Ring on Completed Hexes */}
                                    {modStats.isComplete && (
                                      <polygon
                                        points={hexPolygonPoints(
                                          0,
                                          0,
                                          MICRO_HEX_RADIUS + 4.5
                                        )}
                                        fill="none"
                                        stroke={course.accent.secondary}
                                        strokeWidth="2.5"
                                        style={{
                                          filter: `drop-shadow(0 0 8px ${course.accent.primary})`,
                                        }}
                                      />
                                    )}

                                    {/* Main Hex Node */}
                                    <polygon
                                      points={hexPolygonPoints(
                                        0,
                                        0,
                                        MICRO_HEX_RADIUS
                                      )}
                                      fill={
                                        modStats.isComplete
                                          ? course.accent.surfaceTint
                                          : "#181B21"
                                      }
                                      stroke={
                                        modStats.isComplete || isPartial
                                          ? course.accent.primary
                                          : "rgba(255,255,255,0.22)"
                                      }
                                      strokeWidth={modStats.isComplete ? 2 : 1.5}
                                      className="transition-colors group-hover:fill-[#222631]"
                                    />
                                  </svg>

                                  {/* Label inside Hex */}
                                  <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
                                    <span className="text-[9.5px] font-bold leading-tight text-zinc-100 whitespace-pre-line">
                                      {mod.shortLabel}
                                    </span>
                                    <span
                                      className="mt-1 inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.2 text-[8.5px] font-mono"
                                      style={{
                                        color: modStats.isComplete
                                          ? course.accent.secondary
                                          : "#9CA3AF",
                                      }}
                                    >
                                      {modStats.isComplete && (
                                        <Check className="h-2.5 w-2.5" />
                                      )}
                                      {modStats.completedLessons}/
                                      {modStats.totalLessons}
                                    </span>
                                  </div>
                                </div>
                              </button>
                            </motion.div>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Center Zoom Hint Pill */}
      <div className="pointer-events-none fixed inset-x-0 bottom-24 z-20 flex justify-center px-4">
        <AnimatePresence mode="wait">
          {!isMicroView ? (
            <motion.div
              key="macro-hint"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-obsidian-border bg-obsidian-surface/90 px-3.5 py-1.5 text-xs text-zinc-300 backdrop-blur-md shadow-lg"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>Pinch or tap an island to reveal sub-topics</span>
            </motion.div>
          ) : (
            <motion.button
              key="micro-hint"
              type="button"
              onClick={resetView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-obsidian-surface/95 px-3.5 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-md shadow-lg hover:bg-obsidian-elevated transition"
            >
              <Compass className="h-3.5 w-3.5 text-amber-400" />
              <span>Sub-topics revealed • Tap a hex or Zoom Out</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Coming Soon Toast */}
      <AnimatePresence>
        {comingSoonToast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="pointer-events-none fixed top-20 inset-x-0 z-30 flex justify-center px-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian-surface/95 px-4 py-2 text-xs font-medium text-zinc-200 backdrop-blur-md shadow-xl">
              <Lock className="h-3.5 w-3.5 text-zinc-400" />
              {comingSoonToast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fallback + / - / Reset Zoom Controls */}
      <div className="fixed right-4 bottom-24 z-20 flex flex-col items-center gap-1.5 rounded-2xl border border-obsidian-border bg-obsidian-surface/90 p-1.5 backdrop-blur-md shadow-xl">
        <button
          type="button"
          onClick={() => zoomToPoint(targetScale.get() + 0.3)}
          aria-label="Zoom in"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-zinc-200 hover:bg-white/10 transition active:scale-95"
        >
          <Plus className="h-4 w-4" />
        </button>
        <span className="font-mono text-[10px] text-zinc-400 px-1">
          {displayScale.toFixed(1)}x
        </span>
        <button
          type="button"
          onClick={() => zoomToPoint(targetScale.get() - 0.3)}
          aria-label="Zoom out"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-zinc-200 hover:bg-white/10 transition active:scale-95"
        >
          <Minus className="h-4 w-4" />
        </button>
        <div className="h-px w-5 bg-obsidian-border my-0.5" />
        <button
          type="button"
          onClick={resetView}
          aria-label="Reset zoom"
          title="Reset view"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-zinc-300 hover:bg-white/10 transition active:scale-95"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
