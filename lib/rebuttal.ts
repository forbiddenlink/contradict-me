/**
 * Scores a user's rebuttal against the limitations listed on an argument.
 * Keyword overlap only: it shows which stated limits the reply touches, not
 * whether the reply is correct.
 */

const STOPWORDS = new Set(
  (
    'about above after again also been being between both cannot could does doing during each ' +
    'from have having here into more most much must only other over same should some such than ' +
    'that their them then there these they this those through under until very were what when ' +
    'where which while will with within without would your yours'
  ).split(' ')
);

export interface LimitationCheck {
  limitation: string;
  addressed: boolean;
}

export interface RebuttalScore {
  total: number;
  addressed: number;
  checks: LimitationCheck[];
  tooShort: boolean;
}

export const MIN_REPLY_WORDS = 6;

function stem(word: string): string {
  return word.replace(/(ing|ed|es|s)$/, '');
}

export function keywords(text: string): string[] {
  const out = new Set<string>();
  for (const raw of text.toLowerCase().split(/[^a-z0-9]+/)) {
    if (raw.length < 4 || STOPWORDS.has(raw)) continue;
    out.add(stem(raw));
  }
  return [...out];
}

export function splitLimitations(text: string): string[] {
  return text
    .split(/(?<=[.;!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => keywords(s).length >= 2);
}

export function scoreRebuttal(reply: string, limitationsText: string): RebuttalScore {
  const limitations = splitLimitations(limitationsText);
  const wordCount = reply.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount < MIN_REPLY_WORDS) {
    return {
      total: limitations.length,
      addressed: 0,
      checks: limitations.map((limitation) => ({ limitation, addressed: false })),
      tooShort: true,
    };
  }
  const replyWords = new Set(keywords(reply));
  const checks = limitations.map((limitation) => {
    const needed = keywords(limitation);
    const hits = needed.filter((w) => replyWords.has(w)).length;
    return { limitation, addressed: hits >= Math.max(2, Math.ceil(needed.length * 0.34)) };
  });
  return {
    total: checks.length,
    addressed: checks.filter((c) => c.addressed).length,
    checks,
    tooShort: false,
  };
}
