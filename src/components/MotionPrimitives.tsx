import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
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
  amount: 0.18,
} as const;

export function useResponsiveSlideOffset(
  desktopOffset = 18,
  mobileOffset = 12
): number {
  const [offset, setOffset] = useState(mobileOffset);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const syncOffset = () => {
      setOffset(mediaQuery.matches ? desktopOffset : mobileOffset);
    };
    syncOffset();
    mediaQuery.addEventListener('change', syncOffset);
    return () => mediaQuery.removeEventListener('change', syncOffset);
  }, [desktopOffset, mobileOffset]);

  return offset;
}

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

interface ScrubbedDividerProps {
  className?: string;
}

export function ScrubbedDivider({ className = '' }: ScrubbedDividerProps) {
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ruleRef,
    offset: ['start 96%', 'start 66%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });
  const scaleX = useTransform(smoothProgress, [0, 1], [0.2, 1]);

  return (
    <div
      ref={ruleRef}
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden ${className}`.trim()}
    >
      <motion.div
        data-testid="scrubbed-divider"
        style={{
          scaleX: shouldReduceMotion ? 1 : scaleX,
        }}
        className="h-px w-full origin-center bg-[rgba(255,255,255,0.1)]"
      />
    </div>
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
  headingClassName = 'text-[clamp(1.85rem,5vw,3rem)]',
  copyClassName = 'mt-4',
  className = '',
  centered = false,
}: SectionHeadingRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.08 });
  const shouldReduceMotion = useReducedMotion();
  const revealed = Boolean(shouldReduceMotion) || isInView;

  return (
    <div ref={containerRef} className={className}>
      {kicker && (
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.45, ease: EXPO_EASE }}
          className="section-kicker mb-3"
        >
          {kicker}
        </motion.p>
      )}

      <h2 className={`section-heading font-display ${headingClassName}`}>
        <motion.span
          className="inline-block"
          initial={
            shouldReduceMotion
              ? false
              : { clipPath: 'inset(0% 0% 100% 0%)', y: 26, opacity: 0 }
          }
          animate={
            revealed
              ? { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1 }
              : { clipPath: 'inset(0% 0% 100% 0%)', y: 26, opacity: 0 }
          }
          transition={{ duration: 0.65, ease: EXPO_EASE }}
        >
          {whiteText}
        </motion.span>{' '}
        <motion.span
          className="section-heading-muted inline-block"
          initial={
            shouldReduceMotion
              ? false
              : { clipPath: 'inset(0% 0% 100% 0%)', y: 26, opacity: 0 }
          }
          animate={
            revealed
              ? { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1 }
              : { clipPath: 'inset(0% 0% 100% 0%)', y: 26, opacity: 0 }
          }
          transition={{ duration: 0.65, delay: 0.09, ease: EXPO_EASE }}
        >
          {mutedText}
        </motion.span>
      </h2>

      {copy && (
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.5, delay: 0.16, ease: EXPO_EASE }}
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
