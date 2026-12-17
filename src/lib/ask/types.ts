/* Ask Me: shared types. The chat UI only knows `AnswerEngine`; today that is the rule-based engine in ./engine.ts.
   A real AI engine can be added later by implementing the same interface (see engine.ts). */
export type ChatLink = { href: string; label: string; demo?: boolean };

export type Reply = {
  text: string;
  links?: ChatLink[];
  /** Topic ids offered as quick replies after this answer. */
  followups?: string[];
};

export type AnswerContext = { today: string };

export type Key = string | [phrase: string, weight: number];

export type Topic = {
  id: string;
  /** Short label for the quick-reply button. */
  chip: string;
  /** Show in the main chip row when the chat opens. */
  primary?: boolean;
  /** Words and phrases that point to this topic; [phrase, weight] to count more. Matched after normalising (see match.ts). */
  keys: Key[];
  answer: (ctx: AnswerContext) => Reply;
};

export type Suggestion = { id: string; chip: string };
export type Result = { reply: Reply; topicId: string | null; suggestions: Suggestion[] };

/** The seam for a future AI integration: same input, same Reply out. */
export interface AnswerEngine {
  answer(question: string, ctx: AnswerContext): Result;
}
