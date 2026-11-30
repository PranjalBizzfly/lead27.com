"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

const noop = () => () => {};

/**
 * Right-side mobile drawer (85% wide, max 360px) with a dimmed backdrop.
 * Rendered in a portal so ancestors with backdrop-filter/transform cannot clip it.
 * Backdrop tap or Esc closes; body scroll is locked while open; focus moves in and is restored on close.
 */
export function MobileDrawer({ open, onClose, id, label, className = "", children }: { open: boolean; onClose: () => void; id: string; label: string; className?: string; children: ReactNode }) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = html.style.overflow;
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])') ?? []);
    (focusables()[0] ?? panel)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
      } else if (e.key === "Tab" && panel) {
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      html.style.overflow = prevHtmlOverflow;
      prevFocus?.focus?.();
    };
  }, [open]);

  if (!mounted || !open) return null;
  return createPortal(
    <div className="mobile-drawer-root" data-drawer-root style={{ position: "fixed", inset: 0, zIndex: 90 }}>
      <div className="mobile-drawer-backdrop" aria-hidden onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgb(2 6 23 / 0.35)" }} />
      <div ref={panelRef} id={id} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} className={`mobile-drawer-panel ${className}`} style={{ position: "absolute", top: 12, right: 12, bottom: "auto", width: "calc(100% - 24px)", maxWidth: 340, maxHeight: "calc(100dvh - 24px)", borderRadius: 16, display: "flex", flexDirection: "column", overflowY: "auto", overscrollBehavior: "contain" }}>
        {children}
      </div>
    </div>,
    document.body,
  );
}
