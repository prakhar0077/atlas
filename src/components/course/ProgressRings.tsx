"use client";

import { motion } from "framer-motion";

interface RingItemProps {
  valueLabel: string;
  caption: string;
  ratio: number; // 0 to 1
  color: string;
}

function SingleRing({ valueLabel, caption, ratio, color }: RingItemProps) {
  const size = 84;
  const strokeWidth = 5.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, ratio));
  const dashOffset = circumference * (1 - clamped);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative flex h-[84px] w-[84px] items-center justify-center">
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#242730"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="absolute font-mono text-sm font-bold text-zinc-100 text-center px-1">
          {valueLabel}
        </span>
      </div>
      <span className="text-xs font-medium text-zinc-400">{caption}</span>
    </div>
  );
}

interface ProgressRingsProps {
  percentComplete: number;
  completedLessons: number;
  totalLessons: number;
  timeLearnedLabel: string;
  secondsLearned: number;
  estimatedTotalSeconds: number;
  accentPrimary: string;
}

export function ProgressRings({
  percentComplete,
  completedLessons,
  totalLessons,
  timeLearnedLabel,
  secondsLearned,
  estimatedTotalSeconds,
  accentPrimary,
}: ProgressRingsProps) {
  const lessonRatio = totalLessons > 0 ? completedLessons / totalLessons : 0;
  const timeRatio =
    estimatedTotalSeconds > 0
      ? Math.min(1, secondsLearned / estimatedTotalSeconds)
      : 0;

  return (
    <div className="grid grid-cols-3 gap-2 rounded-3xl border border-obsidian-border bg-obsidian-surface/80 px-3 py-4 sm:px-6">
      <SingleRing
        valueLabel={`${percentComplete}%`}
        caption="Complete"
        ratio={percentComplete / 100}
        color="#E5E7EB"
      />
      <SingleRing
        valueLabel={`${completedLessons}/${totalLessons}`}
        caption="Lessons"
        ratio={lessonRatio}
        color="#34D399"
      />
      <SingleRing
        valueLabel={timeLearnedLabel}
        caption="Learned"
        ratio={timeRatio > 0 ? Math.max(0.08, timeRatio) : 0}
        color={accentPrimary}
      />
    </div>
  );
}
