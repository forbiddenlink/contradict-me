import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import ChipRow from '@/components/home/ChipRow';
import PadSheet from '@/components/home/PadSheet';
import { getHomeExample } from '@/lib/homeExample';
import { DEFAULT_AUTHOR, SITE_NAME, SITE_URL } from '@/lib/site';

const homePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: `${SITE_NAME} Home`,
  url: `${SITE_URL}/`,
  author: {
    '@type': 'Organization',
    name: DEFAULT_AUTHOR,
  },
};

const example = getHomeExample();

const FEATURES: Array<[string, string]> = [
  [
    'Evidence-Based',
    'Each argument names a checked source or is marked “Source not verified”.',
  ],
  ['Steel-Manned', 'The strongest form of opposing arguments, not weak straw-man versions.'],
  [
    'Respectful',
    'Never condescending. Honest about limitations. Promotes thinking, not “winning.”',
  ],
];

const FOOTER_LINKS: Array<[string, string]> = [
  ['/about', 'About'],
  ['/chat', 'Chat'],
  ['/debate', 'Debate Arena'],
  ['/learn', 'Learn'],
  ['/question-lab', 'Question Lab'],
  ['/coach', 'Socratic Coach'],
  ['/contact', 'Contact'],
  ['/privacy-policy', 'Privacy'],
];

const textLink = 'inline-flex items-center min-h-6 underline underline-offset-2';

export default function Home() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-[color:var(--pad)] text-[color:var(--ink)] relative"
      role="main"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageSchema).replaceAll('<', String.raw`<`),
        }}
      />

      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="max-w-[1040px] mx-auto px-4 sm:px-8 pt-16 sm:pt-20">
        <header className="mb-8 sm:mb-10">
          <p className="caption mb-2">Debate trainer</p>
          <h1 className="font-display text-[34px] sm:text-[56px] leading-[48px] sm:leading-[56px] uppercase tracking-[0.01em] text-balance max-w-3xl">
            An AI that disagrees with you
          </h1>
          <p className="mt-4 text-lg leading-7 max-w-2xl">
            Challenge your beliefs with the strongest counterarguments, backed by research. Fight
            echo chambers. Think critically.
          </p>
          <p className="mt-3 text-sm text-[color:var(--ink-muted)]">
            By{' '}
            <a
              href="/about"
              rel="author"
              itemProp="author"
              itemScope
              itemType="https://schema.org/Person"
              className={textLink}
            >
              <span itemProp="name">{DEFAULT_AUTHOR}</span>
            </a>
            . No account. Your history stays in this browser.
          </p>
        </header>

        <PadSheet example={example} />

        <section className="mt-12 sm:mt-[72px]" aria-labelledby="try-heading">
          <h2 id="try-heading" className="caption mb-3">
            Try a belief
          </h2>
          <ChipRow />
        </section>

        <section
          className="mt-12 sm:mt-[72px] grid md:grid-cols-3 gap-y-8 gap-x-8"
          aria-labelledby="features-heading"
        >
          <h2 id="features-heading" className="sr-only">
            Key Features
          </h2>
          {FEATURES.map(([title, copy]) => (
            <div key={title} className="border-t-2 border-[color:var(--ink)] pt-3">
              <h3 className="font-display text-2xl uppercase tracking-[0.04em] mb-2">{title}</h3>
              <p className="text-base leading-6 text-[color:var(--ink-muted)]">{copy}</p>
            </div>
          ))}
        </section>

        <section
          className="mt-12 sm:mt-[72px] max-w-3xl border-l-2 border-[color:var(--margin)] pl-5"
          aria-labelledby="why-heading"
        >
          <h2
            id="why-heading"
            className="font-display text-4xl uppercase tracking-[0.02em] mb-4 leading-tight"
          >
            Why ContradictMe matters
          </h2>
          <p className="text-lg leading-7 mb-4">
            Most feeds reward agreement and outrage. That pushes people toward familiar takes, not
            stronger reasoning. ContradictMe is built to reverse that pattern by presenting the
            strongest case against your position, including evidence quality, sample size, and
            limits of each source. The goal is not to force a conclusion. The goal is to help you
            make better decisions after seeing what your current view may be missing.
          </p>
          <p className="text-lg leading-7">
            Use it to pressure-test an argument before a debate, evaluate policy tradeoffs, or
            prepare for high-stakes conversations at work and school. If you want details on the
            project mission, trust standards, or how to get in touch, visit our{' '}
            <Link href="/about" className={`${textLink} font-medium`}>
              About page
            </Link>
            ,{' '}
            <Link href="/contact" className={`${textLink} font-medium`}>
              Contact page
            </Link>
            , and{' '}
            <Link href="/privacy-policy" className={`${textLink} font-medium`}>
              Privacy Policy
            </Link>
            .
          </p>
          <p className="text-lg leading-7 mt-4">
            Good reasoning is rarely about finding one perfect argument. It is about understanding
            the strongest objections, updating beliefs when warranted, and separating facts from
            narratives. ContradictMe is designed as a practical thinking tool for that process.
          </p>
        </section>
      </div>

      <footer className="mt-16 sm:mt-[72px] border-t-2 border-[color:var(--ink)] py-8">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-8">
          <nav className="mb-4 flex flex-wrap gap-x-6 gap-y-1 text-sm" aria-label="Footer links">
            {FOOTER_LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="inline-flex items-center min-h-11 underline-offset-2 hover:underline"
              >
                {label}
              </Link>
            ))}
          </nav>
          <p className="font-mono text-sm leading-6 text-[color:var(--ink-muted)]">
            Algolia Agent Studio Challenge entry. 26 arguments indexed.
          </p>
          <p className="text-sm leading-6 text-[color:var(--ink-muted)]">
            Built with{' '}
            <a
              href="https://www.algolia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${textLink} font-medium`}
            >
              Algolia Agent Studio
            </a>
            . Making AI that challenges us to think better.
          </p>
        </div>
      </footer>
    </main>
  );
}
