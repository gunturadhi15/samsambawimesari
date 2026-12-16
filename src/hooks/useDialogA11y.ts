"use client";

import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) =>
      !el.hasAttribute("disabled") &&
      el.getAttribute("aria-hidden") !== "true" &&
      (el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0)
  );
}

type UseDialogA11yOptions = {
  isOpen: boolean;
  onClose: () => void;
  containerRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  fallbackReturnFocusSelector?: string;
  lockScroll?: boolean;
};

/**
 * Mengelola perilaku aksesibilitas dialog/drawer: kunci scroll body, tutup via Escape,
 * jebak fokus Tab di dalam dialog, dan pulihkan fokus ke elemen pemicu saat ditutup.
 */
export function useDialogA11y({
  isOpen,
  onClose,
  containerRef,
  initialFocusRef,
  fallbackReturnFocusSelector,
  lockScroll = true,
}: UseDialogA11yOptions): void {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousActive =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    if (lockScroll) {
      document.body.style.overflow = "hidden";
    }

    const focusTimer = window.requestAnimationFrame(() => {
      const target = initialFocusRef?.current ?? containerRef.current;
      if (target) {
        target.focus({ preventScroll: true });
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;
      const container = containerRef.current;
      if (!container) return;

      const focusables = getFocusableElements(container);
      if (focusables.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !container.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !container.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      if (lockScroll) {
        document.body.style.overflow = prevOverflow;
      }

      if (previousActive && previousActive.isConnected) {
        previousActive.focus({ preventScroll: true });
      } else if (fallbackReturnFocusSelector) {
        const fallback = document.querySelector<HTMLElement>(
          fallbackReturnFocusSelector
        );
        if (fallback) {
          fallback.focus({ preventScroll: true });
        }
      }
    };
  }, [
    isOpen,
    containerRef,
    initialFocusRef,
    fallbackReturnFocusSelector,
    lockScroll,
  ]);
}
