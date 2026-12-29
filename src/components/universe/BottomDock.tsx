"use client";

import Link from "next/link";
import { BookOpen, Compass, Library, Zap } from "lucide-react";

interface BottomDockProps {
  activeTab: "universe" | "books";
  continueHref: string;
  onOpenBank?: () => void;
  lightSurface?: boolean;
}

export function BottomDock({
  activeTab,
  continueHref,
  onOpenBank,
  lightSurface = false,
}: BottomDockProps) {
  const isBooks = activeTab === "books";
  const isUniverse = activeTab === "universe";

  return (
    <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-5 pt-2">
      <div
        className={`pointer-events-auto flex w-full max-w-md items-center gap-1.5 sm:gap-2 rounded-3xl border p-2 backdrop-blur-xl shadow-2xl ${
          lightSurface
            ? "border-black/10 bg-[#1B1D22]/95 text-white"
            : "border-obsidian-border bg-obsidian-surface/95 text-white"
        }`}
      >
        {isUniverse && onOpenBank ? (
          <button
            type="button"
            onClick={onOpenBank}
            className="flex flex-col items-center justify-center gap-0.5 rounded-2xl px-2.5 sm:px-3 py-2 text-zinc-300 hover:bg-white/5 hover:text-white transition active:scale-95 shrink-0 min-h-[44px]"
          >
            <Library className="h-4 w-4" />
            <span className="text-[10px] font-medium whitespace-nowrap">
              Knowledge Bank
            </span>
          </button>
        ) : (
          <Link
            href="/"
            className={`relative flex flex-col items-center justify-center gap-0.5 rounded-2xl px-3 py-2 transition active:scale-95 shrink-0 min-h-[44px] ${
              isUniverse
                ? "text-white bg-white/10"
                : "text-zinc-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Compass className="h-4 w-4" />
            <span className="text-[10px] font-medium whitespace-nowrap">
              Universe
            </span>
            {isUniverse && (
              <span className="absolute bottom-1 h-1 w-4 rounded-full bg-coral" />
            )}
          </Link>
        )}

        <Link
          href="/books"
          className={`relative flex flex-col items-center justify-center gap-0.5 rounded-2xl px-3 py-2 transition active:scale-95 shrink-0 min-h-[44px] ${
            isBooks
              ? "text-white bg-white/12"
              : "text-zinc-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span className="text-[10px] font-medium whitespace-nowrap">
            Books
          </span>
          {isBooks && (
            <span className="absolute bottom-1 h-1 w-4 rounded-full bg-coral" />
          )}
        </Link>

        <Link
          href={continueHref}
          className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2 rounded-2xl bg-coral px-4 sm:px-5 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-coral/25 hover:bg-coral-hover transition active:scale-[0.98] min-w-0 min-h-[44px]"
        >
          <Zap className="h-4 w-4 fill-current shrink-0" />
          <span className="truncate">Continue Learning</span>
        </Link>
      </div>
    </footer>
  );
}
