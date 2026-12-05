import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { computeMagneticOffset } from '../utils/portfolioLogic';

export const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

export const SPRING_UI = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 24,
  mass: 0.9,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      data-testid="scroll-progress-bar"
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-[#FF5A1F]"
      style={{ scaleX }}
    />
  );
}

interface SectionHeadingRevealProps {
  kicker?: string;
  whiteText: string;
  mutedText: string;
  copy?: string;
  headingClassName?: string;
  copyClassName?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeadingReveal({
  kicker,
  whiteText,
  mutedText,
  copy,
  headingClassName = 'text-3xl sm:text-4xl lg:text-5xl',
  copyClassName = 'mt-4',
  className = '',
  centered = false,
}: SectionHeadingRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={className}>
      {kicker && (
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.42, ease: EXPO_EASE }}
          className="section-kicker mb-3"
        >
          {kicker}
        </motion.p>
      )}

      <h2 className={`section-heading font-display ${headingClassName}`}>
        <span className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={shouldReduceMotion ? false : { y: 28, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EXPO_EASE }}
          >
            {whiteText}
          </motion.span>
        </span>{' '}
        <span className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="section-heading-muted inline-block"
            initial={shouldReduceMotion ? false : { y: 28, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.08, ease: EXPO_EASE }}
          >
            {mutedText}
          </motion.span>
        </span>
      </h2>

      {copy && (
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.48, delay: 0.14, ease: EXPO_EASE }}
          className={`section-copy ${centered ? 'mx-auto' : ''} ${copyClassName}`.trim()}
        >
          {copy}
        </motion.p>
      )}
    </div>
  );
}

interface MagneticWrapperProps {
  children: React.ReactNode;
  maxOffset?: number;
  className?: string;
}

export function MagneticWrapper({
  children,
  maxOffset = 4,
  className = 'inline-flex',
}: MagneticWrapperProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_UI);
  const y = useSpring(rawY, SPRING_UI);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return;
    const el = containerRef.current;
    if (!el) return;
    const next = computeMagneticOffset(
      event.clientX,
      event.clientY,
      el.getBoundingClientRect(),
      maxOffset
    );
    rawX.set(next.x);
    rawY.set(next.y);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      style={shouldReduceMotion ? undefined : { x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      transition={SPRING_UI}
      className={className}
    >
      {children}
    </motion.div>
  );
}
