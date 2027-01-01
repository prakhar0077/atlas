"use client";

import { RefObject, useEffect } from "react";

let bodyLockCount = 0;
let savedBodyOverflow = "";

interface UseOverlayDismissOptions {
  initialFocusRef?: RefObject<HTMLElement | null>;
  containerRef?: RefObject<HTMLElement | null>;
}

/**
 * Shared overlay behavior:
 * - Closes on Escape key
 * - Locks document.body scroll (safe with nested overlays)
 * - Moves initial focus inside the overlay and restores previous focus on close
 */
export function useOverlayDismiss(
  open: boolean,
  onClose: () => void,
  options?: UseOverlayDismissOptions
) {
  const initialFocusRef = options?.initialFocusRef;
  const containerRef = options?.containerRef;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      typeof document !== "undefined"
        ? (document.activeElement as HTMLElement | null)
        : null;

    if (bodyLockCount === 0) {
      savedBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    bodyLockCount += 1;

    const focusTimer = window.setTimeout(() => {
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
        return;
      }
      const container = containerRef?.current;
      if (!container) return;
      const focusable = container.querySelector<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable) {
        focusable.focus();
      } else {
        container.focus();
      }
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);

      bodyLockCount = Math.max(0, bodyLockCount - 1);
      if (bodyLockCount === 0) {
        document.body.style.overflow = savedBodyOverflow;
      }

      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, [open, onClose, initialFocusRef, containerRef]);
}
