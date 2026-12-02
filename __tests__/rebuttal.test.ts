import { keywords, scoreRebuttal, splitLimitations } from '@/lib/rebuttal';

const LIMITS =
  'The cited source is a pilot report, not a peer-reviewed paper. Results vary by industry and are difficult for 24/7 operations. Long-term effects beyond 12 months less studied.';

describe('rebuttal scoring', () => {
  it('splits limitations into sentences with enough content words', () => {
    expect(splitLimitations(LIMITS)).toHaveLength(3);
    expect(splitLimitations('Too short. Ok.')).toHaveLength(0);
  });

  it('drops stopwords and short words from keywords', () => {
    expect(keywords('This is the pilot report with industries')).toEqual(
      expect.arrayContaining(['pilot', 'report'])
    );
    expect(keywords('this with that')).toEqual([]);
  });

  it('marks a limitation addressed when the reply covers its terms', () => {
    const s = scoreRebuttal(
      'A pilot report is weaker than a peer-reviewed paper, so I accept that point, but results vary by industry.',
      LIMITS
    );
    expect(s.total).toBe(3);
    expect(s.addressed).toBe(2);
    expect(s.checks[2].addressed).toBe(false);
    expect(s.tooShort).toBe(false);
  });

  it('scores a very short reply as zero and flags it', () => {
    const s = scoreRebuttal('I disagree.', LIMITS);
    expect(s.addressed).toBe(0);
    expect(s.tooShort).toBe(true);
  });

  it('handles an argument with no limitations', () => {
    const s = scoreRebuttal('A long enough reply about nothing in particular here.', '');
    expect(s.total).toBe(0);
    expect(s.addressed).toBe(0);
  });
});
