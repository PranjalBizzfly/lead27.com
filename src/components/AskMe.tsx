"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AskChat } from "./AskChat";

/* Bottom-right floating dock: "Ask Me" (opens the chat popup) above the scroll-up and scroll-down arrows.
   The arrows show only when they can do something: up after scrolling down, down until the page end. */
export function AskMe() {
  const path = usePathname();
  const [pos, setPos] = useState({ up: false, down: false });
  const [chat, setChat] = useState(false);
  const closeChat = useCallback(() => setChat(false), []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY || doc.scrollTop;
      const next = { up: y > 300, down: max > 200 && max - y > 200 };
      setPos((s) => (s.up === next.up && s.down === next.down ? s : next));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); ro.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [path]);

  const go = (top: number) => window.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const arrow = (up: boolean) => (
    <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={up ? "M12 19V5M6 11l6-6 6 6" : "M12 5v14M6 13l6 6 6-6"} /></svg>
  );

  return (
    <>
    <AskChat open={chat} onClose={closeChat} />
    <div className="float-dock" data-chat={chat}>
      <button type="button" className="ask-me" aria-label="Ask Me: open the chat" aria-expanded={chat} onClick={() => setChat(true)}>
        <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16v11H9l-5 4z" /><path d="M9 10h6" /></svg>
        <span className="ask-me-t">Ask Me</span>
      </button>
      <button type="button" className="dock-arrow" data-show={pos.up} aria-label="Scroll to top" title="Scroll to top" tabIndex={pos.up ? 0 : -1} aria-hidden={!pos.up} onClick={() => go(0)}>{arrow(true)}</button>
      <button type="button" className="dock-arrow" data-show={pos.down} aria-label="Scroll to bottom" title="Scroll to bottom" tabIndex={pos.down ? 0 : -1} aria-hidden={!pos.down} onClick={() => go(document.documentElement.scrollHeight)}>{arrow(false)}</button>
    </div>
    </>
  );
}
