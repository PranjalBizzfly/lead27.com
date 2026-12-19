import { test } from "node:test";
import assert from "node:assert/strict";
import { matchSmallTalk, normalizeTalk, SMALL_TALK } from "../src/lib/ask/smalltalk.ts";

const id = (m: string) => matchSmallTalk(m)?.id ?? null;

test("normalises case, punctuation, emoji and spacing but keeps Devanagari", () => {
  assert.equal(normalizeTalk("  Hello!!!  "), "hello");
  assert.equal(normalizeTalk("What's   up?"), "whats up");
  assert.equal(normalizeTalk("Thanks 🙏."), "thanks");
  assert.equal(normalizeTalk("नमस्कार!"), "नमस्कार");
});

test("greetings, check-ins, thanks, farewells in English, Hindi and Marathi", () => {
  for (const m of ["hi", "Hello!", "HEY", "good morning", "Good Evening.", "namaste", "नमस्कार", "हाय", "नमस्ते"]) assert.equal(id(m), "greeting", m);
  for (const m of ["how are you?", "how r u", "kaise ho", "kasa ahes", "कैसे हो", "कसा आहेस"]) assert.equal(id(m), "checkin", m);
  for (const m of ["thanks", "Thank you!", "thx", "dhanyavad", "धन्यवाद", "आभार", "ok thanks"]) assert.equal(id(m), "thanks", m);
  for (const m of ["bye", "Goodbye!", "see you later", "good night", "अलविदा"]) assert.equal(id(m), "farewell", m);
});

test("apologies, confirmations, help, humour, tests and hand-offs", () => {
  assert.equal(id("sorry"), "apology");
  for (const m of ["ok", "okay", "got it", "theek hai", "ठीक आहे"]) assert.equal(id(m), "confirmation", m);
  for (const m of ["help", "what can you do", "who are you?", "are you a bot", "मदत"]) assert.equal(id(m), "help", m);
  assert.equal(id("tell me a joke"), "humor");
  for (const m of ["test", "testing", "are you there?"]) assert.equal(id(m), "test", m);
  for (const m of ["talk to a human", "speak to someone", "contact support", "किसी से बात करनी है"]) assert.equal(id(m), "handoff", m);
});

test("harmless filler around a phrase still counts as small talk", () => {
  assert.equal(id("hello team"), "greeting");
  assert.equal(id("hi there!"), "greeting");
  assert.equal(id("thank you so much"), "thanks");
  assert.equal(id("thanks again"), "thanks");
});

test("real questions that merely contain a small-talk word are NOT small talk", () => {
  for (const m of [
    "help with pricing", "test export", "thanks, how much is the Pro plan?", "hello, can I book a demo for tomorrow",
    "ok what platforms do you cover", "I need help finding leads on LinkedIn", "how are you different from other lead tools",
    "contact list export", "is there a free trial", "what is the Fair Pricing", "bye bye rules for refunds and cancellation please",
  ]) assert.equal(matchSmallTalk(m), null, m);
});

test("empty and punctuation-only messages are not small talk", () => {
  assert.equal(matchSmallTalk(""), null);
  assert.equal(matchSmallTalk("   ?!  "), null);
});

test("every entry has a reply, no trigger is claimed twice, and no entry claims to be an AI or invents offers", () => {
  const seen = new Map<string, string>();
  for (const t of SMALL_TALK) {
    assert.ok(t.reply.text.length > 10, t.id);
    for (const trig of t.triggers) {
      const k = normalizeTalk(trig);
      assert.ok(k, `${t.id}: empty trigger`);
      assert.equal(seen.get(k) ?? t.id, t.id, `"${trig}" is in both ${seen.get(k)} and ${t.id}`);
      seen.set(k, t.id);
    }
    assert.doesNotMatch(t.reply.text, /\b(\d+%|discount code|powered by ai)\b/i, t.id);
  }
});
