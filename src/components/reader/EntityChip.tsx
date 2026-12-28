"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EntityReference } from "@/types/curriculum";
import { useReader } from "@/components/reader/ReaderContext";

export function EntityChip({
  entityId,
  label,
}: {
  entityId: string;
  label: string;
}) {
  const { entities, darkInk, reduceMotion, accentPrimary } = useReader();
  const entity = entities[entityId];
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onOutside);
    window.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  if (!entity) {
    return <span>{label}</span>;
  }

  return (
    <span ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        onMouseEnter={() => {
          if (window.matchMedia("(hover: hover)").matches) setOpen(true);
        }}
        onMouseLeave={() => {
          if (window.matchMedia("(hover: hover)").matches) setOpen(false);
        }}
        aria-expanded={open}
        style={{
          borderBottomColor: accentPrimary,
          textDecorationColor: accentPrimary,
        }}
        className={`inline border-b-2 border-dotted font-medium transition-colors py-1 -my-1 px-0.5 rounded-sm ${
          darkInk ? "hover:bg-white/10" : "hover:bg-black/5"
        }`}
      >
        {label}
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Mobile backdrop for bottom sheet */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[1px] sm:hidden"
            />

            <motion.div
              initial={
                reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }
              }
              transition={{ duration: reduceMotion ? 0.08 : 0.18 }}
              role="dialog"
              aria-label={entity.name}
              onClick={(e) => e.stopPropagation()}
              className={`fixed inset-x-3 bottom-4 z-50 sm:absolute sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:bottom-full sm:mb-2.5 sm:w-[320px] rounded-2xl border p-4 shadow-2xl text-left font-sans ${
                darkInk
                  ? "border-obsidian-border bg-[#1E2027] text-zinc-100"
                  : "border-[#E0D9CA] bg-[#FFFDF9] text-[#1A1A1A]"
              }`}
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-current/20 sm:hidden" />
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-dotted text-xs font-bold text-white"
                    style={{
                      backgroundColor: entity.accentColor,
                      borderColor: darkInk ? "#FAF8F4" : "#1A1A1A",
                    }}
                  >
                    {entity.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold leading-tight">
                      {entity.name}
                    </div>
                    <div className="font-mono text-[11px] opacity-70 mt-0.5">
                      {entity.dates}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close bio card"
                  className="flex h-9 w-9 items-center justify-center rounded-full opacity-60 hover:opacity-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div
                className="mt-2 text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: accentPrimary }}
              >
                {entity.role}
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed opacity-85">
                {entity.bio}
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </span>
  );
}

export function MarginEntityPeek({ entity }: { entity: EntityReference }) {
  const { darkInk, reduceMotion } = useReader();

  return (
    <motion.aside
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35 }}
      className="hidden lg:flex flex-col items-end text-right w-36 shrink-0 pt-1 select-none"
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dotted text-xs font-bold text-white shadow-sm"
        style={{
          backgroundColor: entity.accentColor,
          borderColor: darkInk
            ? "rgba(255,255,255,0.45)"
            : "rgba(26,26,26,0.45)",
        }}
      >
        {entity.initials}
      </div>
      <div className="mt-1.5 text-xs font-semibold leading-tight">
        {entity.name}
      </div>
      <div className="font-mono text-[10px] opacity-60">{entity.dates}</div>
    </motion.aside>
  );
}
