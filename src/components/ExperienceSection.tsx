import React, { useRef } from 'react';
import { Award, ExternalLink, GraduationCap, Trophy, Users } from 'lucide-react';
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ACHIEVEMENT_HIGHLIGHTS,
  COMMUNITY_LEADERSHIP,
  EDUCATION_TIMELINE,
  type ExperienceItem,
} from '../data/portfolio';
import { computeTimelineDotThreshold } from '../utils/portfolioLogic';
import {
  EXPO_EASE,
  ScrubbedDivider,
  SectionHeadingReveal,
  SPRING_UI,
  useResponsiveSlideOffset,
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
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 py-2 sm:py-1 -my-1 text-xs font-medium text-[#FF5A1F] hover:text-[#E04E18] mt-1.5 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded"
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

interface TimelineMilestoneDotProps {
  index: number;
  total: number;
  lineScaleY: MotionValue<number>;
  reducedMotion: boolean;
}

function TimelineMilestoneDot({
  index,
  total,
  lineScaleY,
  reducedMotion,
}: TimelineMilestoneDotProps) {
  const threshold = computeTimelineDotThreshold(index, total);
  const start = Math.max(0, threshold - 0.08);
  const end = Math.min(1, threshold + 0.04);
  const litOpacity = useTransform(lineScaleY, [start, end], [0, 1]);
  const litScale = useTransform(lineScaleY, [start, end], [0.75, 1.15]);

  const topClass = index === 0 ? 'top-[0.42rem]' : 'top-[1.42rem]';

  return (
    <span
      aria-hidden="true"
      className={`absolute -left-[22.5px] sm:-left-[26.5px] w-1.5 h-1.5 rounded-full bg-[#262626] ring-4 ring-[#0D0D0D] ${topClass}`}
    >
      <motion.span
        data-testid={`timeline-dot-active-${index}`}
        style={
          reducedMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: litOpacity, scale: litScale }
        }
        className="block w-full h-full rounded-full bg-[#FF5A1F]"
      />
    </span>
  );
}

interface TimelineCardProps {
  title: string;
  Icon: React.ComponentType<{ className?: string }>;
  items: ExperienceItem[];
  slideX: number;
  cardDelay?: number;
}

function TimelineCard({
  title,
  Icon,
  items,
  slideX,
  cardDelay = 0,
}: TimelineCardProps) {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 86%', 'end 58%'],
  });

  return (
    <motion.div
      initial={
        shouldReduceMotion ? false : { opacity: 0, x: slideX, y: 12 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, delay: cardDelay, ease: EXPO_EASE }}
      className="glass-surface rounded-[20px] p-6 sm:p-7 md:p-8 h-full flex flex-col justify-between"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
          <Icon className="w-4 h-4" aria-hidden="true" />
        </div>
        <h3 className="font-display text-lg font-bold text-white">{title}</h3>
      </div>

      <div ref={timelineRef} className="relative pl-5 sm:pl-6">
        {/* Static 1px muted track */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-1.5 bottom-1.5 w-px bg-white/[0.08]"
        />
        {/* Real-time scrubbed 1px #FF5A1F timeline progress rail */}
        <motion.div
          data-testid="experience-timeline-line"
          aria-hidden="true"
          style={{ scaleY: shouldReduceMotion ? 1 : scrollYProgress }}
          className="absolute left-0 top-1.5 bottom-1.5 w-px origin-top bg-[#FF5A1F]"
        />

        <motion.div
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.065,
              },
            },
          }}
        >
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={{
                hidden: { opacity: 0, x: slideX < 0 ? -10 : 10 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.42, ease: EXPO_EASE },
                },
              }}
              className="relative py-4 first:pt-0 last:pb-0 border-b border-white/[0.08] last:border-b-0"
            >
              <TimelineMilestoneDot
                index={idx}
                total={items.length}
                lineScaleY={scrollYProgress}
                reducedMotion={Boolean(shouldReduceMotion)}
              />
              <ExperienceRow item={item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();
  const slideOffset = useResponsiveSlideOffset(18, 12);

  return (
    <section
      id="experience"
      className="relative bg-[#080808] py-16 sm:py-20 md:py-28"
    >
      <ScrubbedDivider className="absolute top-0 inset-x-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        <SectionHeadingReveal
          kicker="RECOGNITION & LEADERSHIP"
          whiteText="Achievements,"
          mutedText="community & milestones."
          copy="National competitions, engineering challenges, campus tech community, and ongoing education."
          className="max-w-2xl mb-10 sm:mb-12"
        />

        {/* Achievements & Recognition Grid (3 Highlight Cards) */}
        <div
          data-testid="achievements-highlight-grid"
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 mb-10 sm:mb-12"
        >
          {ACHIEVEMENT_HIGHLIGHTS.map((highlight, index) => {
            const directionalX =
              index === 0 ? -slideOffset : index === 2 ? slideOffset : 0;
            const directionalY = index === 1 ? 18 : 8;

            return (
              <motion.article
                key={highlight.id}
                data-testid={`achievement-card-${highlight.id}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        x: directionalX,
                        y: directionalY,
                        scale: 0.98,
                      }
                }
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ ...SPRING_UI, delay: index * 0.07 }}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                className="glass-surface rounded-[20px] p-6 sm:p-7 md:p-8 hover:border-[#FF5A1F]/40 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#FF5A1F] font-semibold">
                        {highlight.date}
                      </span>
                      <span aria-hidden="true" className="text-[#737373] text-[11px]">
                        ·
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#737373]">
                        {highlight.meta}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.1] flex items-center justify-center text-[#FF5A1F] shrink-0">
                      {index === 0 ? (
                        <Trophy className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Award className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {highlight.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-[#A3A3A3] leading-relaxed">
                  {highlight.summary}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Community, Leadership & Education Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
          <TimelineCard
            title="Community & Leadership"
            Icon={Users}
            items={COMMUNITY_LEADERSHIP}
            slideX={-slideOffset}
          />

          <TimelineCard
            title="Education & Certifications"
            Icon={GraduationCap}
            items={EDUCATION_TIMELINE}
            slideX={slideOffset}
            cardDelay={0.08}
          />
        </div>
      </div>
    </section>
  );
}
