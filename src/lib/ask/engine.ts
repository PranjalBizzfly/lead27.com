import { rank } from "./match";
import { matchSmallTalk } from "./smalltalk";
import { TOPICS, TOPIC_BY_ID } from "./topics";
import type { AnswerEngine, Reply, Result, Suggestion } from "./types";

/* The rule-based engine behind Ask Me. It is NOT an AI model: it matches the question against the topics in ./topics.ts and
   returns the written answer. No network calls, no keys.

   To add a real AI later, implement `AnswerEngine` (same Reply shape) in a new file, keep this engine as the offline fallback,
   and switch the export at the bottom of this file. The chat component does not need to change. */

const chipOf = (id: string): Suggestion | null => { const t = TOPIC_BY_ID.get(id); return t ? { id: t.id, chip: t.chip } : null; };
const toSuggestions = (ids: string[] | undefined) => (ids ?? []).map(chipOf).filter((x): x is Suggestion => !!x);

const GREETING = /^\s*(hi+|hello+|hey+|namaste|good (morning|afternoon|evening))\b/i;

const FALLBACK: Reply = {
  text: "I am not sure I have a confirmed answer to that, and I do not want to guess. I can help with what Lead27 does, platforms, features, AI lead scoring, plans and prices, offers, the Fair Pricing, demos and contact. For anything else the team will be glad to help.",
  links: [{ href: "/product/contact", label: "Contact the team" }, { href: "#book-demo", label: "Book a demo", demo: true }],
};

export const ruleEngine: AnswerEngine = {
  answer(question, ctx) {
    // Whole-message small talk (hi, thanks, bye, help, Hindi / Marathi phrases) is answered first; real questions fall through.
    const talk = matchSmallTalk(question);
    if (talk) return { reply: talk.reply, topicId: null, suggestions: toSuggestions(talk.followups) };
    const { best, others, empty } = rank(TOPICS, question);
    // A bare greeting is all filler words, so it never reaches the matcher.
    if (!best && empty && GREETING.test(question)) { const reply = TOPIC_BY_ID.get("hello")!.answer(ctx); return { reply, topicId: "hello", suggestions: toSuggestions(reply.followups) }; }
    if (best) {
      const reply = best.answer(ctx);
      return { reply, topicId: best.id, suggestions: toSuggestions(reply.followups) } satisfies Result;
    }
    // Nothing convincing: say so, and offer the closest topics (or the main ones) as quick replies.
    const near = others.filter((t) => t.id !== "hello" && t.id !== "thanks" && t.id !== "bye").slice(0, 3);
    const sug = near.length ? near.map((t) => ({ id: t.id, chip: t.chip })) : toSuggestions(["overview", "pricing", "offers"]);
    return { reply: empty ? { ...FALLBACK, text: "Type a question or pick one of the buttons below, and I will do my best to help." } : FALLBACK, topicId: null, suggestions: sug };
  },
};

/** The engine the chat uses. Swap this line (or wrap it) when an approved AI service becomes available. */
export const engine: AnswerEngine = ruleEngine;
