'use client';

import { useState } from 'react';
import type { Argument } from '@/lib/types';
import { scoreRebuttal, type RebuttalScore } from '@/lib/rebuttal';

interface RebuttalBoxProps {
  arguments: Argument[];
}

/**
 * "Your best reply": scores a rebuttal against the limitations listed on the
 * arguments above. Runs in the browser; nothing is sent anywhere.
 */
export default function RebuttalBox({ arguments: args }: RebuttalBoxProps) {
  const [reply, setReply] = useState('');
  const [score, setScore] = useState<RebuttalScore | null>(null);

  const limitationsText = args.map((a) => a.limitations).filter(Boolean).join(' ');
  if (!limitationsText) return null;

  const id = `rebuttal-${args[0]?.objectID ?? 'x'}`;

  return (
    <section
      aria-labelledby={`${id}-label`}
      className="mt-4 border border-[color:var(--rule)] border-l-2 border-l-[color:var(--stamp)] bg-[color:var(--sheet)] p-4"
    >
      <label id={`${id}-label`} htmlFor={id} className="caption block">
        Your best reply
      </label>
      <p className="text-sm text-[color:var(--ink-muted)] mb-2">
        Answer the limits listed above. The check matches your wording to each limit; it does not
        judge whether you are right.
      </p>
      <textarea
        id={id}
        value={reply}
        onChange={(e) => {
          setReply(e.target.value);
          setScore(null);
        }}
        rows={3}
        className="w-full bg-transparent border border-[color:var(--ink)] p-2 font-mono text-base text-[color:var(--ink)] outline-none focus:border-[color:var(--stamp)]"
      />
      <button
        type="button"
        onClick={() => setScore(scoreRebuttal(reply, limitationsText))}
        className="mt-2 min-h-11 px-4 bg-[color:var(--ink)] text-[color:var(--sheet)] font-display text-lg uppercase tracking-[0.08em] rounded-[2px]"
      >
        Score my reply
      </button>

      {score && (
        <div className="mt-3" role="status">
          {score.tooShort ? (
            <p className="text-sm">Write at least a sentence before scoring.</p>
          ) : (
            <>
              <p className="font-display text-xl uppercase tracking-[0.06em]">
                {score.addressed} of {score.total} limits addressed
              </p>
              <ul className="mt-2 space-y-2 text-sm">
                {score.checks.map((c) => (
                  <li key={c.limitation} className="flex gap-2 items-start">
                    <span
                      className={`stamp shrink-0 ${c.addressed ? '' : 'stamp-margin'}`}
                      aria-label={c.addressed ? 'Addressed' : 'Not addressed'}
                    >
                      {c.addressed ? 'Conceded' : 'Open'}
                    </span>
                    <span className={c.addressed ? '' : 'strike'}>{c.limitation}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </section>
  );
}
