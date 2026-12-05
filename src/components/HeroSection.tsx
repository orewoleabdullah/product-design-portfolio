import React, { useRef, useState } from 'react';
import { Award, Mail } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio';
import { computeOrbitPosition } from '../utils/portfolioLogic';
import {
  HeroBottomLeft3DAccent,
  HeroTopRight3DAccent,
} from './HeroEdgeAccents';
import { EXPO_EASE, MagneticWrapper } from './MotionPrimitives';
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

interface HeroSectionProps {
  onGetToKnowMe: () => void;
}

const ORBIT_BADGES = [
  { id: 'figma', label: 'Figma', Icon: FigmaBadgeIcon },
  { id: 'html5', label: 'HTML5', Icon: Html5BadgeIcon },
  { id: 'css3', label: 'CSS3', Icon: Css3BadgeIcon },
  { id: 'javascript', label: 'JavaScript', Icon: JavaScriptBadgeIcon },
  { id: 'python', label: 'Python', Icon: PythonBadgeIcon },
  { id: 'kotlin', label: 'Kotlin', Icon: KotlinBadgeIcon },
  { id: 'java', label: 'Java', Icon: JavaBadgeIcon },
  { id: 'git', label: 'Git', Icon: GitBadgeIcon },
];

export function HeroSection({ onGetToKnowMe }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [badgeImgFailed, setBadgeImgFailed] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const topChevronY = useTransform(scrollYProgress, [0, 1], [-30, 60]);
  const topChevronRotate = useTransform(scrollYProgress, [0, 1], [0, 3]);
  const bottomChevronY = useTransform(scrollYProgress, [0, 1], [40, -50]);
  const bottomChevronRotate = useTransform(scrollYProgress, [0, 1], [0, -3]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-visible bg-[#080808] pt-28 pb-16 sm:pt-32 sm:pb-20 md:py-28 lg:pt-20 lg:pb-28"
    >
      {/* Clipped Hero right-side radial glow and top-right 3D edge accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_76%_54%,rgba(255,90,31,0.22)_0%,rgba(74,25,5,0.44)_36%,transparent_72%)]" />
        <motion.div
          data-testid="hero-parallax-top"
          style={{
            top: '12px',
            right: '-24px',
            y: shouldReduceMotion ? -30 : topChevronY,
            rotate: shouldReduceMotion ? 0 : topChevronRotate,
          }}
          className="pointer-events-none select-none absolute z-[1] w-[220px] h-[220px] sm:w-[240px] sm:h-[240px] lg:w-[280px] lg:h-[280px]"
        >
          <div className="w-full h-full origin-top-right scale-[0.45] md:scale-100 opacity-75 md:opacity-100">
            <HeroTopRight3DAccent className="w-full h-full" />
          </div>
        </motion.div>
      </div>

      {/* Cross-section bottom-left 3D glossy accent bridging Hero quote card into About */}
      <motion.div
        data-testid="hero-parallax-bottom"
        aria-hidden="true"
        style={{
          y: shouldReduceMotion ? 40 : bottomChevronY,
          rotate: shouldReduceMotion ? 0 : bottomChevronRotate,
        }}
        className="pointer-events-none select-none absolute z-[1] -bottom-[82px] -left-[22px] w-[190px] h-[190px] sm:-bottom-[116px] sm:-left-[24px] sm:w-[210px] sm:h-[210px] lg:-bottom-[144px] lg:-left-[28px] lg:w-[265px] lg:h-[265px]"
      >
        <div className="w-full h-full origin-bottom-left scale-[0.55] md:scale-100 opacity-75 md:opacity-100">
          <HeroBottomLeft3DAccent className="w-full h-full" />
        </div>
      </motion.div>

      <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Orchestrated Mask & Staggered Entrance */}
          <div className="relative z-20 lg:col-span-6 flex flex-col items-start text-left">
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { clipPath: 'inset(0 0 100% 0)', y: 12, opacity: 0 }
              }
              animate={{ clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1 }}
              transition={{ duration: 0.46, delay: 0.08, ease: EXPO_EASE }}
              className="flex flex-wrap items-center gap-2.5 mb-3.5"
            >
              <p className="text-lg sm:text-xl font-medium text-white/90 tracking-normal">
                <span>{PERSONAL_INFO.greetingPrefix} </span>
                <span className="text-[#FF5A1F] font-bold">
                  {PERSONAL_INFO.firstName}
                </span>
              </p>
              <span
                data-testid="hero-oriondev-badge"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/[0.12] bg-white/[0.03] text-xs font-medium text-[#A3A3A3] whitespace-nowrap"
              >
                <span className="text-white font-semibold">
                  {PERSONAL_INFO.studioName}
                </span>
                <span aria-hidden="true" className="text-[#FF5A1F]">
                  ·
                </span>
                <span>{PERSONAL_INFO.philosophyTagline}</span>
              </span>
            </motion.div>

            <motion.h1
              initial={
                shouldReduceMotion
                  ? false
                  : { clipPath: 'inset(0 0 100% 0)', y: 20, opacity: 0 }
              }
              animate={{ clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1 }}
              transition={{ duration: 0.54, delay: 0.16, ease: EXPO_EASE }}
              className="font-display text-[clamp(2.15rem,7.2vw,3.35rem)] font-extrabold tracking-[-0.03em] leading-[1.08] max-w-xl text-balance"
            >
              <span className="block text-white">{PERSONAL_INFO.roleWhite}</span>
              <span className="block section-heading-muted">
                {PERSONAL_INFO.roleMuted}
              </span>
            </motion.h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.26, ease: EXPO_EASE }}
              className="w-full"
            >
              {/* CTA Row */}
              <div className="mt-7 flex items-center gap-3.5">
                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={onGetToKnowMe}
                    className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-sm sm:text-base font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Get to Know Me
                  </button>
                </MagneticWrapper>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label={`Email Abdullah at ${PERSONAL_INFO.email}`}
                  title={PERSONAL_INFO.email}
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/20 bg-transparent hover:border-[#FF5A1F]/50 text-white transition-colors duration-150 ease-out shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                >
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Subtle horizontal divider + Featured Achievement / Quote Card */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EXPO_EASE }}
              className="w-full"
            >
              <div className="w-full max-w-md border-t border-white/[0.12] my-8" />

              <div className="glass-surface rounded-2xl p-6 sm:p-7 max-w-md w-full">
                <div className="text-white mb-3" aria-hidden="true">
                  <svg viewBox="0 0 32 24" className="w-7 h-5 fill-current">
                    <path d="M11.6 0L7.2 11.4H13V24H0V11.8L5.4 0H11.6ZM30.6 0L26.2 11.4H32V24H19V11.8L24.4 0H30.6Z" />
                  </svg>
                </div>

                <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed">
                  {PERSONAL_INFO.achievementQuote}
                </p>

                <div className="mt-5 flex items-center gap-3.5">
                  <div
                    data-testid="hero-quote-portrait"
                    className="w-11 h-11 rounded-full overflow-hidden border border-white/[0.12] bg-[#080808] shrink-0 flex items-center justify-center"
                  >
                    {!badgeImgFailed ? (
                      <img
                        src={PERSONAL_INFO.badgePortraitUrl}
                        alt={PERSONAL_INFO.fullName}
                        referrerPolicy="no-referrer"
                        onError={() => setBadgeImgFailed(true)}
                        className="w-full h-full object-cover object-[50%_20%] scale-[1.22] -translate-x-[9.5%] translate-y-[9.5%] select-none"
                      />
                    ) : (
                      <Award className="w-5 h-5 text-[#FF5A1F]" aria-hidden="true" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                      <Award className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0" aria-hidden="true" />
                      <span>{PERSONAL_INFO.fullName}</span>
                    </div>
                    <p className="text-xs text-[#A3A3A3] leading-snug mt-0.5">
                      {PERSONAL_INFO.educationBadge}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Portrait Avatar + Concentric Orbital Rings + Revolving Tech Badges */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.62, delay: 0.14, ease: EXPO_EASE }}
            className="relative z-20 lg:col-span-6 mt-2 sm:mt-4 lg:mt-0 flex items-center justify-center"
          >
            <motion.div
              data-testid="hero-portrait-parallax"
              style={
                shouldReduceMotion
                  ? undefined
                  : { y: portraitY, scale: portraitScale }
              }
              className="flex items-center justify-center"
            >
              <div
                data-testid="hero-orbit-stage"
                className="orbit-stage relative w-[304px] sm:w-[460px] md:w-[500px] lg:w-[448px] xl:w-[510px] aspect-square flex items-center justify-center"
              >
                {/* Warm burnt-orange glow strictly behind the character */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.36)_0%,rgba(74,25,5,0.42)_44%,transparent_72%)]"
                />

                {/* Concentric Orbital Rings behind foreground portrait */}
                <div
                  aria-hidden="true"
                  className="absolute inset-[1.5%] z-10 rounded-full border border-white/[0.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-[6%] z-10 rounded-full border border-white/[0.12]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-[11%] z-10 rounded-full border border-white/[0.08]"
                />

                {/* Foreground Central Hero Avatar (strict 1:1 circle, 228px on mobile -> 368px on xl) */}
                <div
                  data-testid="hero-avatar-frame"
                  className="relative z-20 w-[228px] sm:w-[320px] md:w-[350px] lg:w-[310px] xl:w-[368px] aspect-square rounded-full overflow-hidden border border-white/[0.18] bg-[#080808] flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,0.65)]"
                >
                  {!heroImgFailed ? (
                    <img
                      src={PERSONAL_INFO.heroAvatarUrl}
                      alt="Portrait of Abdullah Maruf Orewole"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover object-[50%_20%] scale-[1.22] -translate-x-[9.5%] translate-y-[9.5%] select-none"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center p-6">
                      <span className="font-display text-4xl font-extrabold text-[#FF5A1F]">
                        AO
                      </span>
                      <span className="mt-2 text-sm text-[#A3A3A3]">
                        Product Designer &amp; Frontend Developer
                      </span>
                    </div>
                  )}
                </div>

                {/* Continuously Revolving Orbital Ring of Tech Stack Badges */}
                <div
                  data-testid="hero-orbit-ring"
                  className="orbit-spin pointer-events-none absolute inset-0 z-30"
                >
                  {ORBIT_BADGES.map(({ id, label, Icon }, index) => {
                    const { leftPercent, topPercent } = computeOrbitPosition(
                      index,
                      ORBIT_BADGES.length,
                      44.4
                    );
                    return (
                      <div
                        key={id}
                        style={{ left: `${leftPercent}%`, top: `${topPercent}%` }}
                        className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                      >
                        <div
                          data-testid={`orbit-badge-${id}`}
                          className="orbit-counter-spin"
                        >
                          <div
                            title={label}
                            className="orbit-badge group flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/[0.12] hover:border-[#FF5A1F]/60 hover:scale-[1.12] transition-[transform,border-color] duration-200 ease-out cursor-default"
                          >
                            <Icon />
                            <span className="sr-only">{label}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
