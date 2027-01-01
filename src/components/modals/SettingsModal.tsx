"use client";

import { ChangeEvent, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  RotateCcw,
  Upload,
  X,
  Database,
  AlertTriangle,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { formatDurationCompact } from "@/lib/curriculum";
import { useOverlayDismiss } from "@/hooks/useOverlayDismiss";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  completedCount: number;
  bookmarkCount: number;
  totalSecondsLearned: number;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
}

export function SettingsModal({
  open,
  onClose,
  completedCount,
  bookmarkCount,
  totalSecondsLearned,
  exportProgressJson,
  importProgressJson,
  resetProgress,
}: SettingsModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useOverlayDismiss(open, onClose, { containerRef: dialogRef });

  const handleDownloadJson = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const dateTag = new Date().toISOString().slice(0, 10);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${BRAND_CONFIG.name.toLowerCase()}-progress-${dateTag}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ type: "ok", text: "Progress JSON downloaded." });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportProgressJson());
      setCopied(true);
      setStatusMsg({ type: "ok", text: "Copied progress JSON to clipboard." });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatusMsg({ type: "err", text: "Clipboard access denied." });
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const result = importProgressJson(text);
    if (result.ok) {
      setStatusMsg({ type: "ok", text: "Progress restored successfully!" });
    } else {
      setStatusMsg({
        type: "err",
        text: result.error ?? "Failed to import JSON.",
      });
    }
    e.target.value = "";
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Settings and data backup"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-obsidian-border bg-obsidian-surface p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  <Database className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-zinc-100">
                    {BRAND_CONFIG.name} Settings & Data
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Local-first persistence • Zero cloud lock-in
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close settings"
                className="rounded-xl p-2 text-zinc-400 hover:bg-white/5 hover:text-zinc-200 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-5">
              <div className="rounded-2xl border border-obsidian-border bg-obsidian-bg/70 p-3">
                <div className="font-mono text-lg font-semibold text-zinc-100">
                  {completedCount}
                </div>
                <div className="text-[11px] text-zinc-400">Lessons Done</div>
              </div>
              <div className="rounded-2xl border border-obsidian-border bg-obsidian-bg/70 p-3">
                <div className="font-mono text-lg font-semibold text-amber-400">
                  {formatDurationCompact(totalSecondsLearned)}
                </div>
                <div className="text-[11px] text-zinc-400">Time Learned</div>
              </div>
              <div className="rounded-2xl border border-obsidian-border bg-obsidian-bg/70 p-3">
                <div className="font-mono text-lg font-semibold text-emerald-400">
                  {bookmarkCount}
                </div>
                <div className="text-[11px] text-zinc-400">Bookmarks</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-obsidian-border bg-obsidian-elevated/60 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                  Backup & Transfer (JSON)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    onClick={handleDownloadJson}
                    className="flex items-center justify-center gap-2 rounded-xl bg-zinc-100 px-3.5 py-2.5 text-xs font-semibold text-zinc-900 hover:bg-white transition active:scale-[0.98]"
                  >
                    <Download className="h-4 w-4" />
                    Export JSON
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center justify-center gap-2 rounded-xl border border-obsidian-border bg-obsidian-surface px-3.5 py-2.5 text-xs font-semibold text-zinc-100 hover:bg-white/5 transition active:scale-[0.98]"
                  >
                    <Upload className="h-4 w-4" />
                    Import JSON
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
                <button
                  onClick={handleCopyJson}
                  className="mt-2.5 w-full flex items-center justify-center gap-1.5 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 text-xs text-zinc-300 hover:bg-white/[0.06] transition"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied JSON Snapshot
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Progress JSON to Clipboard
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4">
                {!confirmReset ? (
                  <button
                    onClick={() => setConfirmReset(true)}
                    className="flex items-center gap-2 text-xs font-medium text-rose-300 hover:text-rose-200 transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset All Local Learning Progress
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-1.5 text-xs text-rose-200">
                      <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />
                      Erase all local progress?
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setConfirmReset(false)}
                        className="rounded-lg px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/5"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          resetProgress();
                          setConfirmReset(false);
                          setStatusMsg({
                            type: "ok",
                            text: "All local progress cleared.",
                          });
                        }}
                        className="rounded-lg bg-rose-500 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-400"
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {statusMsg && (
                <div
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
                    statusMsg.type === "ok"
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                      : "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
