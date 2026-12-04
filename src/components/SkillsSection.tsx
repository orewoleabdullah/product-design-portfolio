import React from 'react';
import { Code2, Globe2, Layers, PenTool } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'core-disciplines': Layers,
  'design-prototyping': PenTool,
  'languages-development': Code2,
  'spoken-languages': Globe2,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative bg-[#080808] py-20 sm:py-24 border-t border-white/[0.08]">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal variant="heading" className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#FF5A1F] mb-2">
            Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
            Skills &amp; Tools
          </h2>
          <p className="mt-3 text-[#A3A3A3] text-base leading-relaxed">
            Bridging user-centered product design in Figma with clean front-end implementation and core computer science foundations.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] || Layers;
            return (
              <Reveal
                key={group.id}
                variant="skill"
                delayMs={index * 80}
                className="flex"
              >
                <div className="glass-surface rounded-2xl p-6 sm:p-7 w-full">
                  <div className="flex items-start gap-3.5 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {group.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A3A3A3] mt-0.5">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="divide-y divide-white/[0.08]">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                      >
                        <span className="text-sm sm:text-[15px] font-semibold text-white">
                          {item.name}
                        </span>
                        {item.detail && (
                          <span className="text-xs sm:text-sm text-[#A3A3A3] text-right">
                            {item.detail}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
