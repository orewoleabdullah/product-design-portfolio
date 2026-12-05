import React from 'react';
import {
  Css3BadgeIcon,
  FigmaBadgeIcon,
  GitBadgeIcon,
  Html5BadgeIcon,
  JavaBadgeIcon,
  JavaScriptBadgeIcon,
  KotlinBadgeIcon,
  PythonBadgeIcon,
} from './TechOrbitIcons';

const TOOL_ITEMS = [
  { name: 'Figma', Icon: FigmaBadgeIcon },
  { name: 'HTML5', Icon: Html5BadgeIcon },
  { name: 'CSS3', Icon: Css3BadgeIcon },
  { name: 'JavaScript', Icon: JavaScriptBadgeIcon },
  { name: 'Python', Icon: PythonBadgeIcon },
  { name: 'Kotlin', Icon: KotlinBadgeIcon },
  { name: 'Java', Icon: JavaBadgeIcon },
  { name: 'Git', Icon: GitBadgeIcon },
];

function VercelMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true">
      <path d="M12 2 23 21H1L12 2Z" fill="currentColor" />
    </svg>
  );
}

const ALL_TOOLS = [...TOOL_ITEMS, { name: 'Vercel', Icon: VercelMark }];

export function ToolTicker() {
  return (
    <section
      aria-label="Tools used to design and build"
      className="overflow-hidden border-y border-white/[0.08] bg-[#080808] py-7 sm:py-8"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="section-kicker mb-5 text-center">
          BUILT WITH THE TOOLS I SHIP ON
        </p>
        <div className="tool-ticker-viewport">
          <div className="tool-ticker-track">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="tool-ticker-group"
              >
                {ALL_TOOLS.map(({ name, Icon }) => (
                  <li key={name} className="tool-ticker-item">
                    <span className="tool-ticker-icon">
                      <Icon />
                    </span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
