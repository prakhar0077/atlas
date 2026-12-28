"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Layers, X, Zap } from "lucide-react";
import { Course, LearningProgressState, Module } from "@/types/curriculum";
import { getModuleStats } from "@/lib/curriculum";

interface ModulePreviewDrawerProps {
  course: Course | null;
  module: Module | null;
  progress: LearningProgressState;
  onClose: () => void;
}

function RathChakraFallbackEmblem() {
  return (
    <div
      className="flex h-28 w-28 items-center justify-center bg-[#181B21] p-1"
      style={{
        clipPath: "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className="h-20 w-20"
        aria-label="Golden chariot wheel emblem"
      >
        <defs>
          <linearGradient id="chakraGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>
        {/* Outer Chariot Wheel Rim */}
        <circle
          cx="50"
          cy="50"
          r="34"
          fill="none"
          stroke="url(#chakraGold)"
          strokeWidth="6"
        />
        <circle
          cx="50"
          cy="50"
          r="25"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        {/* 8 Spokes */}
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="50"
            y1="16"
            x2="50"
            y2="84"
            stroke="url(#chakraGold)"
            strokeWidth="2.8"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        {/* Center Hub */}
        <circle
          cx="50"
          cy="50"
          r="9"
          fill="#181B21"
          stroke="url(#chakraGold)"
          strokeWidth="3.5"
        />
        {/* Crossed Arrow */}
        <line
          x1="14"
          y1="82"
          x2="86"
          y2="18"
          stroke="#FEF3C7"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <polygon points="88,16 76,18 82,28" fill="#FEF3C7" />
        <line
          x1="14"
          y1="82"
          x2="8"
          y2="80"
          stroke="#FEF3C7"
          strokeWidth="2"
        />
        <line
          x1="14"
          y1="82"
          x2="16"
          y2="88"
          stroke="#FEF3C7"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export function ModulePreviewDrawer({
  course,
  module: mod,
  progress,
  onClose,
}: ModulePreviewDrawerProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [mod?.id, mod?.emblemImage]);

  useEffect(() => {
    if (!mod) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mod, onClose]);

  const isOpen = Boolean(course && mod);
  const stats = mod ? getModuleStats(mod, progress) : null;

  const nextLesson = mod
    ? mod.lessons.find((l) => !progress.lessons[l.id]?.completed) ??
      mod.lessons[0]
    : undefined;

  const isKurukshetra = course?.id === "forging-kurukshetra";
  const showImage = Boolean(mod?.emblemImage && !imgFailed);

  return (
    <AnimatePresence>
      {isOpen && course && mod && stats && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/65 backdrop-blur-sm px-3 pb-4 sm:pb-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 70, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md pt-14 overflow-visible"
          >
            {/* Floating Emblem Overlapping the Angled Peak */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.06,
                type: "spring",
                stiffness: 340,
                damping: 22,
              }}
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-20"
            >
              <div className="relative flex h-28 w-28 items-center justify-center drop-shadow-[0_16px_26px_rgba(0,0,0,0.55)]">
                {showImage ? (
                  <div
                    className="h-28 w-28 bg-[#181B21] p-1"
                    style={{
                      clipPath:
                        "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={mod.emblemImage}
                      alt={mod.title}
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover"
                      style={{
                        clipPath:
                          "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
                      }}
                    />
                  </div>
                ) : isKurukshetra ? (
                  <RathChakraFallbackEmblem />
                ) : (
                  <div
                    className="flex h-24 w-24 flex-col items-center justify-center bg-[#181B21] text-white"
                    style={{
                      clipPath:
                        "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
                    }}
                  >
                    <Layers
                      className="h-7 w-7 mb-0.5"
                      style={{ color: course.accent.secondary }}
                    />
                    <span className="font-mono text-[10px] font-bold opacity-80">
                      0{mod.order}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Hexagonal-Peaked Color-Blocked Card */}
            <div
              className="relative rounded-b-3xl px-6 pt-16 pb-6 shadow-2xl"
              style={{
                clipPath:
                  "polygon(0 44px, 50% 0, 100% 44px, 100% 100%, 0 100%)",
                background: `linear-gradient(165deg, ${course.accent.secondary} 0%, ${course.accent.primary} 100%)`,
                color: course.accent.textOnPrimary,
              }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close module preview"
                className="absolute top-12 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/15 hover:bg-black/25 transition active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                  {course.shortTitle} • {mod.era}
                </span>

                <h2 className="mt-3 text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                  {mod.title}
                </h2>

                <p className="mt-2 text-xs sm:text-sm font-medium leading-relaxed opacity-85 line-clamp-2">
                  {mod.hookLine ?? mod.description}
                </p>
              </div>

              <div className="mt-5 rounded-2xl bg-black/12 p-3.5">
                <div className="flex items-center justify-between font-mono text-[11px] font-bold mb-1.5">
                  <span>MODULE PROGRESS</span>
                  <span>
                    {stats.completedLessons}/{stats.totalLessons} Lessons
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-black/20 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#111215] transition-all duration-500"
                    style={{ width: `${stats.percentComplete}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {nextLesson && (
                  <Link
                    href={`/course/${course.id}/lesson/${nextLesson.id}`}
                    onClick={onClose}
                    className="min-h-[50px] w-full flex items-center justify-center gap-2 rounded-full bg-[#111215] px-5 py-3.5 text-sm font-bold text-white shadow-xl hover:bg-black transition active:scale-[0.98]"
                  >
                    <Zap className="h-4 w-4 fill-current shrink-0" />
                    <span>
                      {stats.completedLessons > 0
                        ? "Continue this Module"
                        : "Start this Module"}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                )}

                <Link
                  href={`/course/${course.id}?module=${mod.id}`}
                  onClick={onClose}
                  className="min-h-[44px] w-full flex items-center justify-center gap-1.5 rounded-full bg-black/12 px-4 py-2.5 text-xs font-bold hover:bg-black/20 transition"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>View All Lessons ({mod.lessons.length})</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
