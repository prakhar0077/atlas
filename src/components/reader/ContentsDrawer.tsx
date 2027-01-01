"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, X } from "lucide-react";
import { useReader } from "@/components/reader/ReaderContext";
import { useOverlayDismiss } from "@/hooks/useOverlayDismiss";

export interface ChapterAnchorItem {
  id: string;
  anchorLabel: string;
  title: string;
}

interface ContentsDrawerProps {
  open: boolean;
  onClose: () => void;
  lessonTitle: string;
  anchors: ChapterAnchorItem[];
  activeAnchorId: string | null;
  onSelectAnchor: (id: string) => void;
}

export function ContentsDrawer({
  open,
  onClose,
  lessonTitle,
  anchors,
  activeAnchorId,
  onSelectAnchor,
}: ContentsDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const { darkInk, reduceMotion, accentPrimary, textOnAccent, artTheme } =
    useReader();

  useOverlayDismiss(open, onClose, { containerRef: drawerRef });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.08 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-start"
        >
          <motion.aside
            ref={drawerRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Lesson contents"
            initial={reduceMotion ? { opacity: 0 } : { x: "-100%" }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className={`h-full w-[86%] max-w-sm border-r p-5 flex flex-col shadow-2xl ${
              darkInk ? artTheme.canvasDarkClass : artTheme.canvasLightClass
            } border-current/15`}
          >
            <div className="flex items-center justify-between border-b pb-4 border-current/10">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4" style={{ color: accentPrimary }} />
                <span className="font-mono text-xs font-bold uppercase tracking-widest">
                  Contents
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contents"
                className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 mb-5">
              <div className="text-[11px] font-mono uppercase tracking-wider opacity-60">
                Active Story
              </div>
              <h2 className="mt-1 font-serif text-lg font-semibold leading-snug">
                {lessonTitle}
              </h2>
            </div>

            <nav className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {anchors.map((anchor) => {
                const isActive = activeAnchorId === anchor.id;
                return (
                  <button
                    key={anchor.id}
                    type="button"
                    onClick={() => {
                      onSelectAnchor(anchor.id);
                      onClose();
                    }}
                    className={`w-full min-h-[48px] flex items-start gap-3 rounded-2xl px-3.5 py-3 text-left transition ${
                      isActive
                        ? darkInk
                          ? "bg-white/10"
                          : "bg-black/[0.06]"
                        : darkInk
                        ? "hover:bg-white/5"
                        : "hover:bg-black/[0.03]"
                    }`}
                  >
                    <span
                      className="mt-0.5 shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold"
                      style={{
                        backgroundColor: isActive
                          ? accentPrimary
                          : `${accentPrimary}22`,
                        color: isActive ? textOnAccent : accentPrimary,
                      }}
                    >
                      {anchor.anchorLabel}
                    </span>
                    <span className="text-sm font-medium leading-snug">
                      {anchor.title}
                    </span>
                  </button>
                );
              })}
            </nav>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
