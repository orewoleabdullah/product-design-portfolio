import React from 'react';
import { Code2, Cpu, Database, PenTool } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolio';
import { BRAND_TOOL_ICONS } from './BrandToolIcons';
import {
  EXPO_EASE,
  ScrubbedDivider,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'product-design-ux': PenTool,
  'frontend-frameworks': Code2,
  'programming-mobile': Cpu,
  'backend-tools-aiml': Database,
};

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative bg-[#080808] py-16 sm:py-20 md:py-28"
    >
      <ScrubbedDivider className="absolute top-0 inset-x-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        <SectionHeadingReveal
          kicker="CAPABILITIES"
          whiteText="Technical stack"
          mutedText="and core craft."
          copy="Product design systems, responsive frontend code, native Android, and applied AI workflows."
          className="max-w-2xl mb-10 sm:mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            const cardDelay = index * 0.075;

            return (
              <motion.div
                key={group.id}
                data-testid={`skill-card-${group.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  delay: cardDelay,
                  ease: EXPO_EASE,
                }}
                className="flex h-full"
              >
                <div className="glass-surface rounded-[20px] p-6 sm:p-7 md:p-8 w-full h-full flex flex-col justify-between">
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

                  <motion.ul
                    data-testid={`skill-pills-${group.id}`}
                    initial={shouldReduceMotion ? 'visible' : 'hidden'}
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    variants={{
                      hidden: {},
                      visible: {
                        transition: {
                          delayChildren: shouldReduceMotion ? 0 : cardDelay + 0.12,
                          staggerChildren: shouldReduceMotion ? 0 : 0.03,
                        },
                      },
                    }}
                    className="flex flex-wrap gap-2.5"
                  >
                    {group.items.map((item) => {
                      const ToolIcon = BRAND_TOOL_ICONS[item.name];
                      return (
                        <motion.li
                          key={item.name}
                          variants={{
                            hidden: { opacity: 0, y: 10 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.36, ease: EXPO_EASE },
                            },
                          }}
                          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                          className="group/pill rounded-xl border border-white/[0.06] bg-white/[0.015] px-3.5 py-2.5 inline-flex items-center gap-2.5 transition-colors duration-150 hover:border-[#FF5A1F]/70 cursor-default"
                        >
                          {ToolIcon && (
                            <span className="shrink-0 text-[#d4d4d4] transition-colors duration-150 group-hover/pill:text-[#FF5A1F]">
                              <ToolIcon className="h-4 w-4" />
                            </span>
                          )}
                          <span className="text-[13px] sm:text-sm font-semibold text-white whitespace-nowrap">
                            {item.name}
                          </span>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
