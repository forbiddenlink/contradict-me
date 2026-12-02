import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RebuttalBox from '@/components/chat/RebuttalBox';
import { getHomeExample } from '@/lib/homeExample';
import type { Argument } from '@/lib/types';

describe('home example', () => {
  it('uses real record data, no placeholders', () => {
    const ex = getHomeExample();
    expect(ex.sourceLine).not.toMatch(/\[Author name\]|\[Institution\]/);
    expect(ex.evidence.length).toBeGreaterThan(20);
  });
});

describe('RebuttalBox', () => {
  const arg = {
    objectID: 'a1',
    limitations: 'The cited source is a pilot report, not a peer-reviewed paper.',
  } as unknown as Argument;

  it('scores a reply against limitations', () => {
    render(<RebuttalBox arguments={[arg]} />);
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'The pilot report was not peer-reviewed, so I treat the paper as preliminary evidence.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /score my reply/i }));
    expect(screen.getByRole('status').textContent).toMatch(/of 1 limits addressed/);
  });
});
