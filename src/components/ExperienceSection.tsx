import React, { useRef } from 'react';
import { Award, ExternalLink, GraduationCap, Users } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  AWARDS_VOLUNTEERING,
  CAMPUS_LEADERSHIP,
  EDUCATION_CERTS,
  type ExperienceItem,
} from '../data/portfolio';
import {
  EXPO_EASE,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

function ExperienceRow({ item }: { item: ExperienceItem }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4">
      <div className="min-w-0">
        <h4 className="text-[15px] sm:text-base font-semibold text-white">
          {item.role}
        </h4>
        <p className="text-sm text-[#A3A3A3] mt-0.5">{item.organization}</p>
        {item.detail && (
          <p className="text-xs sm:text-[13px] text-[#A3A3A3] mt-1.5 leading-relaxed">
            {item.detail}
          </p>
        )}
        {item.linkUrl && (
          <a
            href={item.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#FF5A1F] hover:text-[#E04E18] mt-2 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded"
          >
            <span>{item.linkLabel || 'View Credential'}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        )}
      </div>

      <span className="text-xs sm:text-[13px] text-[#FF5A1F] font-medium font-mono-tabular whitespace-nowrap shrink-0">
        {item.period}
      </span>
    </div>
  );
}

interface TimelineCardProps {
  title: string;
  Icon: React.ComponentType<{ className?: string }>;
  items: ExperienceItem[];
  cardDelay?: number;
}

function TimelineCard({
  title,
  Icon,
  items,
  cardDelay = 0,
}: TimelineCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 88%', 'center 52%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      ref={cardRef}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.5, delay: cardDelay, ease: EXPO_EASE }}
      className="glass-surface rounded-2xl p-6 sm:p-7"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
          <Icon className="w-4 h-4" aria-hidden="true" />
        </div>
        <h3 className="font-display text-lg font-bold text-white">{title}</h3>
      </div>

      <div className="relative pl-5 sm:pl-6">
        {/* Static 1px muted track */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-1.5 bottom-1.5 w-px bg-white/[0.08]"
        />
        {/* Scroll-linked 1px timeline progress line */}
        <motion.div
          data-testid="experience-timeline-line"
          aria-hidden="true"
          style={{ scaleY: shouldReduceMotion ? 1 : lineScaleY }}
          className="absolute left-0 top-1.5 bottom-1.5 w-px origin-top bg-[#FF5A1F]"
        />

        <div>
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.45,
                delay: idx * 0.075,
                ease: EXPO_EASE,
              }}
              className="relative py-4 first:pt-0 last:pb-0 border-b border-white/[0.08] last:border-b-0"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[22.5px] sm:-left-[26.5px] w-1.5 h-1.5 rounded-full bg-[#FF5A1F] ring-4 ring-[#0D0D0D] ${
                  idx === 0 ? 'top-[0.42rem]' : 'top-[1.42rem]'
                }`}
              />
              <ExperienceRow item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#080808] py-24 sm:py-28 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeadingReveal
          kicker="BACKGROUND"
          whiteText="Leadership"
          mutedText="and milestones."
          copy="The people, projects, and progress shaping how I work."
          className="max-w-2xl mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left Column: Leadership + Awards & Volunteering */}
          <div className="space-y-6">
            <TimelineCard
              title="Campus Involvement & Leadership"
              Icon={Users}
              items={CAMPUS_LEADERSHIP}
            />

            <TimelineCard
              title="Awards & Volunteering"
              Icon={Award}
              items={AWARDS_VOLUNTEERING}
              cardDelay={0.075}
            />
          </div>

          {/* Right Column: Education & Certifications */}
          <TimelineCard
            title="Education & Certifications"
            Icon={GraduationCap}
            items={EDUCATION_CERTS}
            cardDelay={0.1}
          />
        </div>
      </div>
    </section>
  );
}
