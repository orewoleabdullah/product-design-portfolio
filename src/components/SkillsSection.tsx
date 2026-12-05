import React from 'react';
import { Code2, Cpu, Database, PenTool } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolio';
import { BRAND_TOOL_ICONS } from './BrandToolIcons';
import {
  EXPO_EASE,
  SectionHeadingReveal,
  SPRING_UI,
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
      className="relative bg-[#080808] py-24 sm:py-28 border-t border-white/[0.08]"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeadingReveal
          kicker="CAPABILITIES"
          whiteText="Technical stack"
          mutedText="and core craft."
          copy="Product design systems, responsive frontend code, native Android, and applied AI workflows."
          className="max-w-2xl mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] || Code2;

            return (
              <motion.div
                key={group.id}
                data-testid={`skill-card-${group.id}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 22, scale: 0.97 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ ...SPRING_UI, delay: index * 0.065 }}
                className="flex"
              >
                <div className="glass-surface rounded-[20px] p-6 sm:p-7 w-full">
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

                  <ul
                    data-testid={`skill-pills-${group.id}`}
                    className="flex flex-wrap gap-2.5"
                  >
                    {group.items.map((item) => {
                      const ToolIcon = BRAND_TOOL_ICONS[item.name];
                      return (
                        <motion.li
                          key={item.name}
                          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                          transition={{ duration: 0.16, ease: EXPO_EASE }}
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
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
