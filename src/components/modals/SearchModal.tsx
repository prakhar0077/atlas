"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Compass, Layers, Lock, Search, X } from "lucide-react";
import { searchCurriculum } from "@/lib/curriculum";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const hits = useMemo(() => searchCurriculum(query), [query]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleSelect = (href: string, status: "active" | "coming_soon") => {
    if (status === "coming_soon") return;
    onClose();
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-md px-4 pt-16 sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-obsidian-border px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses, eras, modules, or lessons..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-zinc-200 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {hits.length === 0 ? (
                <div className="py-12 text-center text-sm text-zinc-500">
                  No matching topics found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="space-y-1">
                  {hits.map((hit, idx) => {
                    const isLocked = hit.status === "coming_soon";
                    const TypeIcon =
                      hit.type === "course"
                        ? Compass
                        : hit.type === "module"
                        ? Layers
                        : BookOpen;

                    return (
                      <button
                        key={`${hit.type}-${hit.courseId}-${hit.moduleId ?? ""}-${hit.lessonId ?? idx}`}
                        onClick={() => handleSelect(hit.href, hit.status)}
                        disabled={isLocked}
                        className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                          isLocked
                            ? "opacity-55 cursor-not-allowed"
                            : "hover:bg-white/[0.05] active:scale-[0.99]"
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10"
                            style={{ backgroundColor: `${hit.accentColor}1A` }}
                          >
                            <TypeIcon
                              className="h-4 w-4"
                              style={{ color: hit.accentColor }}
                            />
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-sm font-medium text-zinc-100">
                                {hit.title}
                              </span>
                              <span className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-white/5 text-zinc-400">
                                {hit.type}
                              </span>
                            </div>
                            <p className="truncate text-xs text-zinc-400 mt-0.5">
                              {hit.courseTitle} • {hit.subtitle}
                            </p>
                          </div>
                        </div>
                        {isLocked ? (
                          <Lock className="h-4 w-4 text-zinc-500 shrink-0" />
                        ) : (
                          <ArrowRight className="h-4 w-4 text-zinc-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
