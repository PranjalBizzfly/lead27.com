"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { publicPath } from "@/content/urls";
import { todayIso, useLiveOffers } from "@/content/offers";
import { openBookDemo } from "@/lib/demo";
import { engine } from "@/lib/ask/engine";
import { PRIMARY_TOPICS, TOPIC_BY_ID } from "@/lib/ask/topics";
import type { ChatLink, Reply, Suggestion } from "@/lib/ask/types";

/* The "Ask Me" chat popup. It is not an AI: it gives instant answers written from what the site already publishes
   (see lib/ask/topics.ts), matched to the question by keywords (lib/ask/match.ts), and hands anything else to the team.
   Prices, plans and offers are read from their data files, so answers follow the pricing page. */

type Msg = { from: "bot" | "me"; text: string; links?: ChatLink[]; suggest?: Suggestion[] };

const GREETING: Msg = { from: "bot", text: "Hi, I am the Lead27 assistant. Ask me about what Lead27 does, platforms, features, pricing, offers or demos, or pick a question below.", suggest: [] };

export function AskChat({ open, onClose }: { open: boolean; onClose: () => void }) {
  useLiveOffers(); // starts the live feed so offer answers are current
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => { if (open) { const t = window.setTimeout(() => input.current?.focus(), 80); return () => window.clearTimeout(t); } }, [open]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, typing]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open, onClose]);

  const ask = (q: string, topicId?: string) => {
    const clean = q.trim();
    if (!clean || typing) return;
    setMsgs((m) => [...m.map((x) => (x.suggest?.length ? { ...x, suggest: [] } : x)), { from: "me", text: clean }]);
    setTyping(true);
    const ctx = { today: todayIso() };
    const topic = topicId ? TOPIC_BY_ID.get(topicId) : undefined;
    const direct: Reply | undefined = topic?.answer(ctx);
    const res = direct ? { reply: direct, suggestions: (direct.followups ?? []).map((id) => TOPIC_BY_ID.get(id)).filter((t) => !!t).map((t) => ({ id: t!.id, chip: t!.chip })) } : engine.answer(clean, ctx);
    timer.current = window.setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { from: "bot", text: res.reply.text, links: res.reply.links, suggest: res.suggestions }]); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); ask(text); setText(""); };

  return (
    <section className="chat" data-open={open} role="dialog" aria-label="Ask Lead27" aria-hidden={!open} inert={!open}>
      <header className="chat-head">
        <span className="chat-av" aria-hidden="true">L</span>
        <div><b>Ask Lead27</b><small><i aria-hidden="true" />Instant answers from this website</small></div>
        <button type="button" className="chat-x" onClick={onClose} aria-label="Close chat"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
      </header>
      <div className="chat-body" role="log" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className="chat-msg" data-from={m.from}>
            <p>{m.text}</p>
            {m.links && <div className="chat-links">{m.links.map((l) => l.demo ? <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); onClose(); openBookDemo(); }}>{l.label} →</a> : <Link key={l.href} href={l.href.startsWith("#") ? l.href : publicPath(l.href.split("#")[0]) + (l.href.includes("#") ? "#" + l.href.split("#")[1] : "")} onClick={onClose}>{l.label} →</Link>)}</div>}
            {m.suggest && m.suggest.length > 0 && <div className="chat-quick" aria-label="Suggested questions">{m.suggest.map((x) => <button key={x.id} type="button" onClick={() => ask(x.chip, x.id)}>{x.chip}</button>)}</div>}
          </div>
        ))}
        {typing && <div className="chat-msg" data-from="bot"><p className="chat-typing" aria-label="Typing"><i /><i /><i /></p></div>}
        <div ref={end} />
      </div>
      <div className="chat-chips">
        {PRIMARY_TOPICS.map((t) => <button key={t.id} type="button" onClick={() => ask(t.chip, t.id)}>{t.chip}</button>)}
      </div>
      <form className="chat-form" onSubmit={submit}>
        <input ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question" aria-label="Type your question" maxLength={200} />
        <button type="submit" aria-label="Send" disabled={!text.trim()}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" /></svg></button>
      </form>
    </section>
  );
}
