import type { Reply } from "./types";

/* Small talk for Ask Me (greetings, thanks, goodbyes, "who are you"...). It runs BEFORE the topic matcher and only fires when the
   WHOLE message is small talk, so "help with pricing" or "thanks, how much is the Pro plan?" still go to the real answers.
   English, Hindi and Marathi phrases (Devanagari and Roman spelling). Replies state no facts about Lead27 beyond what the topics
   already publish, and never claim to be an AI. */

export type SmallTalk = { id: string; triggers: string[]; reply: Reply; followups?: string[] };

const CONTACT = { href: "/product/contact", label: "Contact the team" };
const DEMO = { href: "#book-demo", label: "Book a demo", demo: true };

export const SMALL_TALK: SmallTalk[] = [
  { id: "greeting", followups: ["overview", "pricing", "demo"],
    triggers: ["hi", "hii", "hiii", "hello", "helo", "hey", "heya", "hey there", "yo", "good morning", "good afternoon", "good evening", "good day", "morning", "evening", "namaste", "namaskar", "namaskaram", "नमस्कार", "नमस्ते", "हाय", "हॅलो", "हेलो", "सुप्रभात", "शुभ प्रभात", "शुभ संध्या"],
    reply: { text: "Hello! I am the Lead27 assistant. I can tell you what Lead27 does, which platforms it covers, plans and prices, offers, the Fair Pricing and how to book a demo. What would you like to know?" } },
  { id: "checkin", followups: ["overview", "pricing", "demo"],
    triggers: ["how are you", "how are you doing", "how r u", "how are u", "how do you do", "hows it going", "how is it going", "whats up", "sup", "wassup", "kaise ho", "kaise hain aap", "kya haal hai", "kya hal hai", "kasa ahes", "kasa aahes", "kay chal ahe", "kay challay", "कैसे हो", "कैसे हैं आप", "क्या हाल है", "कसा आहेस", "कसे आहात", "काय चाललंय", "काय चाललय"],
    reply: { text: "I am doing well, thank you for asking. How can I help you with Lead27 today?" } },
  { id: "thanks", followups: ["pricing", "features"],
    triggers: ["thanks", "thank you", "thank you so much", "thanks a lot", "thanks so much", "thx", "ty", "tysm", "many thanks", "much appreciated", "appreciate it", "great thanks", "ok thanks", "okay thanks", "dhanyavad", "dhanyavaad", "dhanyawad", "shukriya", "shukria", "aabhar", "abhar", "धन्यवाद", "शुक्रिया", "आभार", "आभारी आहे", "थँक्स", "थैंक्स"],
    reply: { text: "You are welcome! If anything else comes to mind, just ask. You can also book a demo whenever you are ready.", links: [DEMO] } },
  { id: "farewell", triggers: ["bye", "bye bye", "goodbye", "good bye", "see you", "see you later", "see ya", "cya", "take care", "good night", "gn", "alvida", "phir milenge", "pudhchya veli bhetu", "अलविदा", "फिर मिलेंगे", "बाय", "शुभ रात्रि", "पुन्हा भेटू"],
    reply: { text: "Goodbye, and thanks for stopping by. The team is here whenever you need them.", links: [CONTACT] } },
  { id: "apology", followups: ["overview", "pricing"],
    triggers: ["sorry", "my bad", "apologies", "i am sorry", "im sorry", "sorry about that", "oops", "maaf kijiye", "maaf karo", "kshama kara", "माफ़ कीजिए", "माफ करा", "क्षमा करा", "सॉरी"],
    reply: { text: "No problem at all. What would you like to know about Lead27?" } },
  { id: "confirmation", followups: ["overview", "pricing", "demo"],
    triggers: ["ok", "okay", "okk", "k", "kk", "alright", "all right", "fine", "cool", "got it", "i see", "understood", "sure", "yes", "yep", "yeah", "right", "theek hai", "thik hai", "thik ahe", "ठीक है", "ठीक आहे", "ओके", "हो", "हां", "हाँ"],
    reply: { text: "Great. Let me know what you would like to ask next, or pick one of the buttons below." } },
  { id: "help", followups: ["overview", "pricing", "offers"],
    triggers: ["help", "help me", "can you help", "can you help me", "i need help", "need help", "what can you do", "what do you do", "who are you", "who r u", "what are you", "are you a bot", "are you a robot", "are you human", "are you ai", "are you real", "your name", "what is your name", "whats your name", "madad", "madad chahiye", "mala madat hawi", "मदद", "मदद चाहिए", "मदत", "मला मदत हवी", "तुम कौन हो", "तुम्ही कोण आहात"],
    reply: { text: "I am the Lead27 assistant on this website. I am not a person and not an AI model: I answer from what Lead27 publishes, such as what it does, platforms, features, AI lead scoring, plans and prices, offers, the Fair Pricing, demos and contact. For anything else the team will help.", links: [CONTACT] } },
  { id: "humor", followups: ["overview", "pricing"],
    triggers: ["tell me a joke", "joke", "say a joke", "make me laugh", "lol", "haha", "hahaha", "lmao", "funny", "mazak", "chutkula", "चुटकुला", "जोक", "मज़ाक"],
    reply: { text: "I will keep to what I know best, which is Lead27. Ask me about finding leads, plans or offers, and I will do my best." } },
  { id: "test", followups: ["overview", "pricing"],
    triggers: ["test", "testing", "test test", "testing testing", "check", "ping", "is anyone there", "anyone there", "anybody there", "are you there", "hello are you there", "hello is anyone there", "टेस्ट"],
    reply: { text: "Yes, I am here and working. Ask me about Lead27 whenever you like." } },
  { id: "handoff", triggers: ["talk to a human", "talk to human", "talk to a person", "talk to someone", "speak to a human", "speak to a person", "speak to someone", "speak to an agent", "talk to an agent", "human please", "real person", "customer care", "customer support", "contact support", "contact team", "contact us", "contact", "call me", "manusya se baat", "insaan se baat karni hai", "kisi se baat karni hai", "माणसाशी बोलायचं आहे", "इंसान से बात करनी है", "किसी से बात करनी है", "संपर्क"],
    reply: { text: "Of course. The team will be glad to help. You can send them a message or book a demo and they will reply.", links: [CONTACT, DEMO] } },
];

/** Words that may surround a trigger without changing its meaning ("hello team", "thanks again", "hi lead27"). */
const SOFT = new Set(["there", "team", "bot", "lead27", "lead", "again", "so", "much", "very", "sir", "madam", "mam", "ji", "friend", "buddy", "assistant", "please", "pls", "all", "everyone"]);
/** More than this many words is a question, never small talk. */
const MAX_WORDS = 7;

/** Lower case, drop punctuation and emoji (keeps letters and digits in any script, e.g. Devanagari), collapse spaces. */
export function normalizeTalk(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const INDEX = new Map<string, SmallTalk>();
for (const t of SMALL_TALK) for (const trig of t.triggers) { const k = normalizeTalk(trig); if (k && !INDEX.has(k)) INDEX.set(k, t); }

/** The small-talk entry for a message, or null when the message is a real question. Only whole messages match. */
export function matchSmallTalk(message: string): SmallTalk | null {
  const norm = normalizeTalk(message);
  if (!norm) return null;
  const words = norm.split(" ");
  if (words.length > MAX_WORDS) return null;
  const direct = INDEX.get(norm);
  if (direct) return direct;
  // Allow harmless filler around the phrase, but nothing that carries meaning: "hello team" yes, "help with pricing" no.
  const core = words.filter((w) => !SOFT.has(w)).join(" ");
  return core && core !== norm ? INDEX.get(core) ?? null : null;
}
