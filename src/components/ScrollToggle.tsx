"use client";

import { useEffect, useState } from "react";

/**
 * Floating bottom-right button. Near the top it scrolls to the bottom; once the
 * reader is past about half the page it flips and scrolls back to the top.
 * Hidden when the page is too short to scroll.
 */
export function ScrollToggle() {
  const [state, setState] = useState<{ visible: boolean; up: boolean }>({ visible: false, up: false });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY || doc.scrollTop;
      const next = { visible: max > 200, up: max > 0 && y > max / 2 };
      setState((s) => (s.visible === next.visible && s.up === next.up ? s : next));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const onClick = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = state.up ? 0 : document.documentElement.scrollHeight;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const label = state.up ? "Scroll To Top" : "Scroll To Bottom";
  return (
    <button type="button" className="scroll-toggle" data-visible={state.visible} data-up={state.up} aria-label={label} title={label} onClick={onClick} tabIndex={state.visible ? 0 : -1} aria-hidden={!state.visible} style={{ position: "fixed", zIndex: 70, right: 16, bottom: 16, width: 44, height: 44, borderRadius: 9999, display: "inline-flex", alignItems: "center", justifyContent: "center", opacity: state.visible ? 1 : 0, pointerEvents: state.visible ? "auto" : "none" }}>
      <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M6 13l6 6 6-6" />
      </svg>
    </button>
  );
}
