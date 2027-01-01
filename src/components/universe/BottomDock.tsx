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
    <footer data-chrome={lightSurface ? "light" : "dark"}
      className={`pointer-events-none ${isBooks ? "shrink-0 sm:fixed" : "fixed"} inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2`}>
      <div
        className="chrome-dock pointer-events-auto flex w-full max-w-md items-center gap-1.5 sm:gap-2 rounded-3xl p-2"
      >
        {isUniverse && onOpenBank ? (
          <button
            type="button"
            onClick={onOpenBank}
            className="flex flex-col items-center justify-center gap-0.5 rounded-2xl px-2.5 sm:px-3 py-2 chrome-secondary hover:bg-[var(--edge)] transition active:scale-95 shrink-0 min-h-[44px]"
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
                ? "bg-[var(--edge)]"
                : "chrome-secondary hover:bg-[var(--edge)]"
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
              ? "bg-[var(--edge)]"
              : "chrome-secondary hover:bg-[var(--edge)]"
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
          className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2 rounded-2xl bg-[#bf4028] px-2 sm:px-5 py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#a53420] transition active:scale-[0.98] min-w-0 min-h-[44px]"
        >
          <Zap className="h-4 w-4 fill-current shrink-0" />
          <span className="truncate">Continue Learning</span>
        </Link>
      </div>
    </footer>
  );
}
