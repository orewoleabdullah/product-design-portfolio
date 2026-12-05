import React from 'react';
import {
  MARQUEE_BOTTOM_ROW_NAMES,
  MARQUEE_TOP_ROW_NAMES,
} from '../data/portfolio';
import { BRAND_TOOL_ICONS } from './BrandToolIcons';

interface MarqueeRowProps {
  toolNames: readonly string[];
  direction: 'left' | 'right';
  testId: string;
}

function MarqueeRow({ toolNames, direction, testId }: MarqueeRowProps) {
  return (
    <div
      data-testid={testId}
      data-direction={direction}
      className="tool-ticker-row"
    >
      <div
        className={`tool-ticker-track ${
          direction === 'left'
            ? 'tool-ticker-track--left'
            : 'tool-ticker-track--right'
        }`}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="tool-ticker-group"
          >
            {toolNames.map((name) => {
              const Icon = BRAND_TOOL_ICONS[name];
              return (
                <li key={`${copy}-${name}`} className="tool-ticker-item">
                  {Icon && (
                    <span className="tool-ticker-icon">
                      <Icon className="h-5 w-5" />
                    </span>
                  )}
                  <span>{name}</span>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function ToolTicker() {
  return (
    <section
      aria-label="Tools used to design and build"
      className="overflow-hidden border-y border-white/[0.08] bg-[#080808] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="section-kicker mb-6 text-center">
          BUILT WITH THE TOOLS I SHIP ON
        </p>

        <div className="tool-ticker-viewport space-y-5 sm:space-y-6">
          <MarqueeRow
            toolNames={MARQUEE_TOP_ROW_NAMES}
            direction="left"
            testId="tool-ticker-row-top"
          />
          <MarqueeRow
            toolNames={MARQUEE_BOTTOM_ROW_NAMES}
            direction="right"
            testId="tool-ticker-row-bottom"
          />
        </div>
      </div>
    </section>
  );
}
