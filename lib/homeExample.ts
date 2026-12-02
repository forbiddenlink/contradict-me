import workweek from '@/data/arguments/4-day-workweek.json';

/**
 * The home page example comes straight from a real argument file, so every
 * figure, author and limit on the sheet is the data the chat uses.
 */
function sentences(text: string): string[] {
  return text.split(/(?<=\.)\s+(?=[A-Z0-9])/);
}

export interface HomeExample {
  userClaim: string;
  struck: string;
  topic: string;
  mainClaim: string;
  evidence: string;
  limitation: string;
  sourceLine: string;
  sourceUrl: string | undefined;
  evidenceStrength: number;
  sourceCredibility: number;
  qualityScore: number;
  unsourced: boolean;
}

export function getHomeExample(): HomeExample {
  const meta = workweek.sourceMetadata;
  const authors = meta.authors ?? [];
  const lead = authors.length > 1 ? `${authors[0]} et al.` : (authors[0] ?? '');
  return {
    userClaim: 'A four-day workweek would hurt productivity.',
    struck: 'would hurt productivity',
    topic: workweek.topic,
    mainClaim: workweek.mainClaim,
    evidence: sentences(workweek.evidence).slice(0, 2).join(' '),
    limitation: sentences(workweek.limitations)[0] ?? '',
    sourceLine: [lead, meta.institution, meta.yearPublished].filter(Boolean).join(', '),
    sourceUrl: meta.url,
    evidenceStrength: workweek.evidenceStrength,
    sourceCredibility: workweek.sourceCredibility,
    qualityScore: workweek.qualityScore,
    unsourced: meta.publicationType === 'unverified',
  };
}
