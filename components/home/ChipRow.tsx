'use client';

import { useRouter } from 'next/navigation';

const TOPICS: Array<[string, string]> = [
  ['Remote work productivity', 'Remote work is always better for productivity'],
  ['AI job displacement', 'AI is going to take my job'],
  ['Nuclear energy', 'Nuclear energy is too dangerous'],
  ['College ROI', 'College is always worth it'],
  ['AI & Jobs', 'AI will cause mass unemployment'],
  ['Universal basic income', 'UBI makes people lazy'],
  ['Electric vehicles', 'EVs are always better for the environment'],
];

export default function ChipRow() {
  const router = useRouter();
  return (
    <div className="flex flex-wrap gap-2" aria-label="Example topics to challenge">
      {TOPICS.map(([label, belief]) => (
        <button
          key={label}
          type="button"
          onClick={() => router.push(`/chat?message=${encodeURIComponent(belief)}`)}
          className="min-h-11 px-3 border-2 border-[color:var(--ink)] font-display text-lg uppercase tracking-[0.06em] rounded-[2px] hover:bg-[color:var(--ink)] hover:text-[color:var(--sheet)] transition-colors"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
