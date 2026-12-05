import React, { useRef } from 'react';
import {
  motion,
  type MotionValue,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import {
  MARQUEE_BOTTOM_ROW_NAMES,
  MARQUEE_TOP_ROW_NAMES,
} from '../data/portfolio';
import { stepMarqueeProgress } from '../utils/portfolioLogic';
import { BRAND_TOOL_ICONS } from './BrandToolIcons';
import { ScrubbedDivider } from './MotionPrimitives';

interface MarqueeRowProps {
  toolNames: readonly string[];
  direction: 'left' | 'right';
  durationSeconds: number;
  velocityFactor: MotionValue<number>;
  testId: string;
}

function MarqueeRow({
  toolNames,
  direction,
  durationSeconds,
  velocityFactor,
  testId,
}: MarqueeRowProps) {
  const shouldReduceMotion = useReducedMotion();
  const isHoveredRef = useRef(false);
  const progressRef = useRef(direction === 'left' ? 0 : -50);
  const xPercent = useMotionValue(
    direction === 'left' ? '0%' : '-50%'
  );

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || isHoveredRef.current) return;
    const boost = Math.abs(velocityFactor.get());
    const next = stepMarqueeProgress(
      progressRef.current,
      direction,
      delta,
      durationSeconds,
      boost
    );
    progressRef.current = next;
    xPercent.set(`${next}%`);
  });

  return (
    <div
      data-testid={testId}
      data-direction={direction}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="tool-ticker-row"
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { x: xPercent }}
        className="tool-ticker-track"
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
      </motion.div>
    </div>
  );
}

export function ToolTicker() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.2], {
    clamp: false,
  });

  return (
    <section
      aria-label="Tools used to design and build"
      className="relative overflow-hidden bg-[#080808] py-12 sm:py-16"
    >
      <ScrubbedDivider className="absolute top-0 inset-x-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        <p className="section-kicker mb-6 text-center">
          BUILT WITH THE TOOLS I SHIP ON
        </p>

        <div className="tool-ticker-viewport space-y-5 sm:space-y-6">
          <MarqueeRow
            toolNames={MARQUEE_TOP_ROW_NAMES}
            direction="left"
            durationSeconds={28}
            velocityFactor={velocityFactor}
            testId="tool-ticker-row-top"
          />
          <MarqueeRow
            toolNames={MARQUEE_BOTTOM_ROW_NAMES}
            direction="right"
            durationSeconds={32}
            velocityFactor={velocityFactor}
            testId="tool-ticker-row-bottom"
          />
        </div>
      </div>
    </section>
  );
}
