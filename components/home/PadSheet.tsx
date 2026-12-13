'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { HomeExample } from '@/lib/homeExample';

interface PadSheetProps {
  example: HomeExample;
}

/** Signature object: one legal pad. Line 1 is the live input; a real argument is typed beneath it. */
export default function PadSheet({ example }: PadSheetProps) {
  const router = useRouter();
  const [input, setInput] = useState('');

  const challenge = () => {
    const q = input.trim();
    router.push(q ? `/chat?message=${encodeURIComponent(q)}` : '/chat');
  };

  const [before, after] = example.userClaim.split(example.struck);
  const chars = example.evidence.length + example.mainClaim.length;
  const lines = Math.max(3, Math.ceil(chars / 52));

  return (
    <section
      aria-labelledby="pad-heading"
      className="pad-ruled pad-gutter border border-[color:var(--rule)] text-[color:var(--ink)]"
    >
      <div className="pl-[4.25rem] pr-4 sm:pl-[5.25rem] sm:pr-10 pt-6 pb-6">
        {/* Line 1: the live input */}
        <div className="pad-row">
          <form
            className="flex flex-wrap items-center gap-x-3 gap-y-2"
            onSubmit={(e) => {
              e.preventDefault();
              challenge();
            }}
          >
            <label
              htmlFor="challenge-input"
              className="font-display text-xl tracking-[0.06em] uppercase"
            >
              My position:
            </label>
            <input
              id="challenge-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-11 flex-1 min-w-[12rem] bg-transparent border-0 border-b-2 border-[color:var(--ink)] px-1 text-lg outline-none placeholder:text-[color:var(--ink-muted)] placeholder:text-[13px] sm:placeholder:text-lg placeholder:text-ellipsis focus:border-[color:var(--stamp)]"
              placeholder="Tell me something you believe strongly..."
              aria-label="Tell me something you believe strongly"
            />
            <button
              type="submit"
              className="min-h-11 px-5 bg-[color:var(--ink)] text-[color:var(--sheet)] font-display text-xl tracking-[0.08em] uppercase rounded-[2px] hover:bg-[color:var(--stamp)] hover:text-white transition-colors"
              aria-label="Challenge Me"
            >
              Challenge Me
            </button>
          </form>
        </div>

        <h2 id="pad-heading" className="sr-only">
          Example: a real argument from the index
        </h2>

        {/* Ledger: You | Objection */}
        <div className="mt-6 grid gap-x-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="pad-row">
            <div className="caption">You</div>
            <p className="text-xl leading-[48px] sm:text-2xl">
              {before}
              <span className="strike">{example.struck}</span>
              {after}
            </p>
            <div className="pad-line mt-1">
              <span className="stamp">Contested</span>
            </div>
          </div>

          <div className="pad-row mt-6 md:mt-0">
            <div className="caption">Objection</div>
            <div
              className="typed-lines font-mono text-base"
              style={{ ['--chars' as string]: chars, ['--lines' as string]: lines }}
            >
              <p className="font-sans text-xl font-semibold leading-[24px] mb-[24px]">
                {example.mainClaim}
              </p>
              <p className="leading-[24px]">{example.evidence}</p>
            </div>
            <p className="mt-[24px] leading-[24px] font-mono text-base">
              <span className="caption mr-2">Limit</span>
              {example.limitation}
            </p>
            <div className="mt-[24px] flex flex-wrap items-center gap-x-3 gap-y-2 pad-line">
              <span className="stamp">Evidence {example.evidenceStrength}</span>
              <span className="stamp">Source {example.sourceCredibility}</span>
              <span className="stamp">Quality {example.qualityScore}</span>
              {example.unsourced && <span className="stamp stamp-margin">Unsourced</span>}
            </div>
            <p className="mt-[24px] leading-[24px] text-sm text-[color:var(--ink-muted)]">
              Real record from the index:{' '}
              {example.sourceUrl ? (
                <a
                  href={example.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 inline-block py-1"
                >
                  {example.sourceLine}
                </a>
              ) : (
                example.sourceLine
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
