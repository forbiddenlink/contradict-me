'use client';

import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Argument } from '@/lib/types';
import { isUnverifiedSource } from '@/lib/source-status';
import ConfidenceBar from '../ui/ConfidenceBar';
import EvidenceBadge from '../ui/EvidenceBadge';
import SourceCredibilityBadge from '../ui/SourceCredibilityBadge';
import CitationTooltip from '../ui/CitationTooltip';

interface ArgumentCardEnhancedProps {
  argument: Argument;
  index?: number;
}

export default function ArgumentCardEnhanced({ argument, index = 0 }: ArgumentCardEnhancedProps) {
  const [showLimitations, setShowLimitations] = useState(false);
  const [showFullSource, setShowFullSource] = useState(false);
  const [showSupportingPoints, setShowSupportingPoints] = useState(true);

  // Extract snippet from evidence for citation tooltip
  const evidenceSnippet = argument.evidence.split('.')[0] + '.';

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      className="argument-card-enhanced group"
    >
      {/* Header Section */}
      <div className="flex items-start justify-between gap-4 mb-4">
        {/* Position Badge */}
        <div className="flex-shrink-0">
          <m.div
            className={`position-badge ${
              argument.position === 'against'
                ? 'position-badge-counterargument'
                : 'position-badge-supporting'
            }`}
          >
            <span className="position-icon">{argument.position === 'against' ? '⚡' : '✓'}</span>
            <span className="position-text">
              {argument.position === 'against' ? 'Challenge' : 'Support'}
            </span>
          </m.div>
        </div>

        {/* Evidence Badge */}
        <div className="flex-shrink-0">
          <EvidenceBadge
            strength={argument.metadata.strength}
            type={argument.metadata.argumentType}
            animated={true}
          />
        </div>
      </div>

      {/* Main Claim with Citation */}
      <h3 className="argument-claim">
        {argument.mainClaim}
        <CitationTooltip source={argument.sourceMetadata} index={1} snippet={evidenceSnippet} />
      </h3>

      {/* Evidence */}
      <div className="mt-4 mb-5">
        <p className="argument-evidence">{argument.evidence}</p>
      </div>

      {/* Quality Metrics - Horizontal Bars */}
      <div className="quality-metrics-section">
        <ConfidenceBar
          score={argument.qualityScore}
          label="Quality Score"
          size="md"
          animated={true}
        />
        <ConfidenceBar
          score={argument.sourceCredibility}
          label="Source Credibility"
          size="sm"
          showNumeric={false}
          animated={true}
        />
        <ConfidenceBar
          score={argument.evidenceStrength}
          label="Evidence Strength"
          size="sm"
          showNumeric={false}
          animated={true}
        />
      </div>

      {/* Supporting Points - Collapsible */}
      {argument.supportingPoints && argument.supportingPoints.length > 0 && (
        <div className="mt-5">
          <button
            onClick={() => setShowSupportingPoints(!showSupportingPoints)}
            className="collapsible-trigger"
            aria-expanded={showSupportingPoints}
          >
            <span className="collapsible-icon">
              <m.span
                animate={{ rotate: showSupportingPoints ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="inline-block"
              >
                ▼
              </m.span>
            </span>
            <span className="collapsible-title">
              Key Supporting Points ({argument.supportingPoints.length})
            </span>
          </button>

          <AnimatePresence>
            {showSupportingPoints && (
              <m.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <ul className="supporting-points-list">
                  {argument.supportingPoints.map((point, idx) => (
                    <m.li
                      key={idx}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="supporting-point-item"
                    >
                      <span className="supporting-point-bullet">●</span>
                      <span className="supporting-point-text">{point}</span>
                    </m.li>
                  ))}
                </ul>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Source Metadata - Collapsible */}
      <div className="mt-5 pt-5 border-t border-slate-200/50 dark:border-slate-700/50">
        <button
          onClick={() => setShowFullSource(!showFullSource)}
          className="collapsible-trigger mb-3"
          aria-expanded={showFullSource}
        >
          <span className="collapsible-icon">
            <m.span
              animate={{ rotate: showFullSource ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              ▼
            </m.span>
          </span>
          <span className="collapsible-title">Source Details</span>
        </button>

        {/* Compact source preview (always visible) */}
        {!showFullSource && (
          <div className="source-preview">
            <SourceCredibilityBadge
              source={argument.sourceMetadata}
              score={argument.sourceCredibility}
              compact={true}
            />
            <p className="source-preview-text">
              {isUnverifiedSource(argument.sourceMetadata) ? (
                'Source not verified'
              ) : (
                <>
                  {argument.sourceMetadata.authors?.slice(0, 2).join(', ')}
                  {argument.sourceMetadata.authors &&
                    argument.sourceMetadata.authors.length > 2 &&
                    ' et al.'}
                  {' • '}
                  {argument.sourceMetadata.institution}
                  {argument.sourceMetadata.yearPublished &&
                    ` • ${argument.sourceMetadata.yearPublished}`}
                </>
              )}
            </p>
          </div>
        )}

        {/* Full source details */}
        <AnimatePresence>
          {showFullSource && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <SourceCredibilityBadge
                source={argument.sourceMetadata}
                score={argument.sourceCredibility}
                compact={false}
              />
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tags */}
      {argument.tags && argument.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {argument.tags.slice(0, 4).map((tag, idx) => (
            <m.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 + 0.3 }}
              className="argument-tag"
            >
              {tag}
            </m.span>
          ))}
        </div>
      )}

      {/* Limitations - Collapsible Warning Section */}
      {argument.limitations && (
        <div className="mt-5 pt-5 border-t border-amber-200/50 dark:border-amber-700/30">
          <button
            onClick={() => setShowLimitations(!showLimitations)}
            className="collapsible-trigger-warning"
            aria-expanded={showLimitations}
          >
            <span className="warning-icon">⚠️</span>
            <span className="collapsible-title">Limitations & Context</span>
            <span className="collapsible-icon">
              <m.span
                animate={{ rotate: showLimitations ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="inline-block"
              >
                ▼
              </m.span>
            </span>
          </button>

          <AnimatePresence>
            {showLimitations && (
              <m.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                className="limitations-content"
              >
                {argument.limitations}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <style jsx>{`
        .argument-card-enhanced {
          position: relative;
          padding: 1.5rem;
          background: var(--sheet);
          border: 1px solid var(--rule);
          border-left: 2px solid var(--margin);
          border-radius: 0;
        }
        .position-badge {
          display: inline-flex;
          align-items: center;
          padding: 3px 7px 2px;
          border: 2px solid currentColor;
          border-radius: 2px;
          font-family: var(--font-display), system-ui, sans-serif;
          font-size: 0.9375rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          line-height: 1;
          transform: rotate(-1.5deg);
        }
        .position-badge-counterargument {
          color: var(--stamp);
        }
        .position-badge-supporting {
          color: var(--ink-muted);
        }
        .position-icon {
          display: none;
        }
        .argument-claim {
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 1.5rem;
          color: var(--ink);
        }
        .argument-evidence {
          font-family: var(--font-mono), monospace;
          font-size: 1rem;
          line-height: 1.5rem;
          color: var(--ink);
        }
        .quality-metrics-section {
          display: grid;
          gap: 0.75rem;
          padding: 1rem 0;
          border-top: 1px solid var(--rule);
          border-bottom: 1px solid var(--rule);
        }
        .collapsible-trigger,
        .collapsible-trigger-warning {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          width: 100%;
          min-height: 44px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--ink);
          cursor: pointer;
        }
        .collapsible-trigger-warning {
          color: var(--margin-text);
        }
        .collapsible-trigger:hover,
        .collapsible-trigger-warning:hover {
          text-decoration: underline;
        }
        .collapsible-icon {
          color: var(--ink-muted);
          margin-left: auto;
        }
        .collapsible-title {
          flex-grow: 1;
          text-align: left;
        }
        .warning-icon {
          display: none;
        }
        .supporting-points-list {
          margin-top: 0.75rem;
          display: grid;
          gap: 0.5rem;
        }
        .supporting-point-item {
          display: flex;
          gap: 0.5rem;
          font-size: 0.875rem;
          line-height: 1.5rem;
          color: var(--ink);
        }
        .supporting-point-bullet {
          flex-shrink: 0;
          color: var(--margin-text);
        }
        .supporting-point-text {
          flex-grow: 1;
        }
        .source-preview {
          display: grid;
          gap: 0.5rem;
        }
        .source-preview-text {
          font-size: 0.8125rem;
          line-height: 1.25rem;
          color: var(--ink-muted);
        }
        .argument-tag {
          display: inline-flex;
          align-items: center;
          padding: 2px 8px;
          border: 1px solid var(--rule);
          border-radius: 2px;
          font-size: 0.75rem;
          color: var(--ink-muted);
        }
        .limitations-content {
          margin-top: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          line-height: 1.5rem;
          color: var(--ink);
          border-left: 2px solid var(--margin);
          overflow: hidden;
        }
      `}</style>
    </m.div>
  );
}
