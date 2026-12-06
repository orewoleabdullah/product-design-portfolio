import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../data/projects';
import {
  formatProjectMetadata,
  formatSlideCounter,
  getProjectImages,
} from '../utils/portfolioLogic';
import { BrowserShowcaseFrame } from './BrowserShowcaseFrame';
import { SPRING_UI } from './MotionPrimitives';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const images = project ? getProjectImages(project) : [];
  const hasMultipleSlides = images.length > 1;

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (images.length <= 1) return;
      const wrappedIndex =
        ((targetIndex % images.length) + images.length) % images.length;
      setActiveSlide(wrappedIndex);

      const container = carouselRef.current;
      if (container) {
        const targetSlide = container.children[wrappedIndex] as
          | HTMLElement
          | undefined;
        const targetLeft = targetSlide
          ? targetSlide.offsetLeft
          : wrappedIndex * container.clientWidth;

        programmaticTargetRef.current = wrappedIndex;
        if (programmaticTimerRef.current !== null) {
          window.clearTimeout(programmaticTimerRef.current);
        }
        container.style.scrollSnapType = 'none';
        programmaticTimerRef.current = window.setTimeout(() => {
          programmaticTargetRef.current = null;
          programmaticTimerRef.current = null;
          if (carouselRef.current) {
            carouselRef.current.style.scrollSnapType = 'x mandatory';
          }
        }, 600);

        container.scrollTo({
          left: targetLeft,
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
        });
      }
    },
    [images.length, shouldReduceMotion]
  );

  useEffect(() => {
    setActiveSlide(0);
    setFailedSlides({});
    programmaticTargetRef.current = null;
    if (programmaticTimerRef.current !== null) {
      window.clearTimeout(programmaticTimerRef.current);
      programmaticTimerRef.current = null;
    }
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 0;
    }
  }, [project?.id]);

  useEffect(() => {
    return () => {
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasMultipleSlides) {
        event.preventDefault();
        goToSlide(activeSlide - 1);
      } else if (event.key === 'ArrowRight' && hasMultipleSlides) {
        event.preventDefault();
        goToSlide(activeSlide + 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose, hasMultipleSlides, activeSlide, goToSlide]);

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container || container.clientWidth <= 0) return;

    if (programmaticTargetRef.current !== null) {
      const targetSlide = container.children[programmaticTargetRef.current] as
        | HTMLElement
        | undefined;
      const targetLeft = targetSlide
        ? targetSlide.offsetLeft
        : programmaticTargetRef.current * container.clientWidth;
      if (Math.abs(container.scrollLeft - targetLeft) <= 2) {
        programmaticTargetRef.current = null;
        container.style.scrollSnapType = 'x mandatory';
      }
      return;
    }

    const nextIndex = Math.round(container.scrollLeft / container.clientWidth);
    const clamped = Math.max(0, Math.min(images.length - 1, nextIndex));
    if (clamped !== activeSlide) {
      setActiveSlide(clamped);
    }
  };

  const isVideoWalkthrough = Boolean(
    project?.primaryLabel?.toLowerCase().includes('video')
  );

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          data-testid="project-detail-modal"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            data-lenis-prevent
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 12 }
            }
            transition={SPRING_UI}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0D0D0D] border border-white/[0.12] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-white/[0.12]">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#FF5A1F] truncate">
                  {formatProjectMetadata(project)}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-lg sm:text-2xl font-bold text-white mt-0.5 truncate"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.12] bg-transparent hover:border-[#FF5A1F]/60 text-white transition-colors duration-150 ease-out shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {/* Interactive Multi-Image Snap-Scroll & Swipeable Showcase */}
              <div className="space-y-3">
                <div className="relative rounded-xl border border-white/[0.12] bg-[#050505] overflow-hidden">
                  {hasMultipleSlides && (
                    <div
                      data-testid="modal-slide-counter"
                      className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#080808]/85 backdrop-blur-md px-3 py-1 font-mono text-[11px] font-medium text-white tabular-nums"
                    >
                      <span>{formatSlideCounter(activeSlide, images.length)}</span>
                    </div>
                  )}

                  <div
                    ref={carouselRef}
                    data-testid="modal-image-carousel"
                    onScroll={handleCarouselScroll}
                    tabIndex={hasMultipleSlides ? 0 : undefined}
                    aria-label={
                      hasMultipleSlides
                        ? `${project.title} slide gallery, use left and right arrows or swipe`
                        : `${project.title} preview`
                    }
                    className="flex w-full h-[260px] sm:h-[400px] md:h-[470px] max-h-[62vh] overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5A1F]"
                  >
                    {images.map((imageSrc, idx) => {
                      const slideFailed = Boolean(failedSlides[idx]);
                      return (
                        <div
                          key={`${project.id}-slide-${idx}`}
                          data-testid={`modal-slide-${idx}`}
                          className={`relative w-full h-full shrink-0 snap-center flex items-center justify-center bg-[#050505] ${
                            project.showcaseVariant === 'browser' ||
                            project.showcaseVariant === 'dual-phone'
                              ? 'p-0'
                              : 'p-2 sm:p-4'
                          }`}
                        >
                          {!slideFailed ? (
                            project.showcaseVariant === 'browser' ? (
                              <BrowserShowcaseFrame
                                variant="modal"
                                imageSrc={imageSrc}
                                imageAlt={`${project.title} — slide ${idx + 1} of ${images.length}`}
                                urlLabel={project.browserUrl}
                                cropScrollbarEdge={project.browserCropScrollbar}
                                viewportBgClass={project.browserViewportBgClass}
                                onImageError={() =>
                                  setFailedSlides((prev) => ({
                                    ...prev,
                                    [idx]: true,
                                  }))
                                }
                              />
                            ) : project.showcaseVariant === 'dual-phone' ? (
                              <div
                                style={{
                                  background:
                                    'radial-gradient(circle at 75% 25%, rgba(255, 90, 31, 0.15), transparent 65%), #080808',
                                }}
                                className="w-full h-full flex items-center justify-center p-3 sm:p-5"
                              >
                                <div className="h-full max-h-full aspect-[576/1280] rounded-[24px] border border-white/[0.16] bg-[#121212] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden">
                                  <img
                                    src={imageSrc}
                                    alt={`${project.title} — ${idx === 0 ? 'Dark Mode' : 'Light Mode'} (${idx + 1} of ${images.length})`}
                                    referrerPolicy="no-referrer"
                                    onError={() =>
                                      setFailedSlides((prev) => ({
                                        ...prev,
                                        [idx]: true,
                                      }))
                                    }
                                    className="w-full h-full object-cover object-top rounded-[18px] select-none"
                                  />
                                </div>
                              </div>
                            ) : (
                              <img
                                src={imageSrc}
                                alt={`${project.title} — slide ${idx + 1} of ${images.length}`}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedSlides((prev) => ({
                                    ...prev,
                                    [idx]: true,
                                  }))
                                }
                                className="max-h-full max-w-full w-auto h-auto object-contain rounded-lg select-none"
                              />
                            )
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#080808]">
                              <Layers
                                className="w-10 h-10 text-[#FF5A1F] mb-3"
                                aria-hidden="true"
                              />
                              <p className="font-display text-lg font-bold text-white">
                                {project.title}
                              </p>
                              <p className="text-xs text-[#A3A3A3] mt-1">
                                Slide {idx + 1} · {project.tools.join(' · ')}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop Left/Right Arrow Controls */}
                  {hasMultipleSlides && (
                    <>
                      <button
                        type="button"
                        data-testid="modal-prev-slide"
                        onClick={() => goToSlide(activeSlide - 1)}
                        aria-label="Previous slide"
                        className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.16] bg-[#080808]/80 backdrop-blur-md hover:border-[#FF5A1F] hover:bg-[#FF5A1F] text-white transition-colors duration-150 ease-out absolute left-3 top-1/2 -translate-y-1/2 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                      >
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        data-testid="modal-next-slide"
                        onClick={() => goToSlide(activeSlide + 1)}
                        aria-label="Next slide"
                        className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.16] bg-[#080808]/80 backdrop-blur-md hover:border-[#FF5A1F] hover:bg-[#FF5A1F] text-white transition-colors duration-150 ease-out absolute right-3 top-1/2 -translate-y-1/2 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                      >
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                {/* Per-Slide Context Caption */}
                {project.slideCaptions?.[activeSlide] && (
                  <div
                    data-testid="modal-slide-caption"
                    className="flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 text-xs sm:text-[13px] font-medium text-white/90"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A1F]"
                    />
                    <span>{project.slideCaptions[activeSlide]}</span>
                  </div>
                )}

                {/* Interactive Thumbnail Filmstrip & Slide Counter */}
                {hasMultipleSlides && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <div
                      data-testid="modal-thumbnail-strip"
                      className="flex items-center gap-2.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                      {images.map((thumbSrc, idx) => {
                        const isActive = idx === activeSlide;
                        return (
                          <button
                            key={`${project.id}-thumb-${idx}`}
                            type="button"
                            data-testid={`modal-thumb-${idx}`}
                            onClick={() => goToSlide(idx)}
                            aria-label={`Jump to slide ${idx + 1} of ${images.length}`}
                            aria-current={isActive ? 'true' : undefined}
                            className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden border bg-[#050505] shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] ${
                              isActive
                                ? 'border-[#FF5A1F] ring-1 ring-[#FF5A1F] opacity-100'
                                : 'border-white/[0.12] opacity-55 hover:opacity-100 hover:border-white/30'
                            }`}
                          >
                            <img
                              src={thumbSrc}
                              alt=""
                              referrerPolicy="no-referrer"
                              className={`w-full h-full ${
                                project.imageFitClass?.includes('object-contain')
                                  ? 'object-contain bg-[#080808] p-0.5'
                                  : 'object-cover'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <span className="font-mono text-xs text-[#A3A3A3] tabular-nums">
                        {formatSlideCounter(activeSlide, images.length)}
                      </span>
                      <div className="flex sm:hidden items-center gap-2">
                        <button
                          type="button"
                          onClick={() => goToSlide(activeSlide - 1)}
                          aria-label="Previous slide"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/[0.14] bg-[#080808] text-white"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => goToSlide(activeSlide + 1)}
                          aria-label="Next slide"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/[0.14] bg-[#080808] text-white"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Structured Project Info Below Viewer */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3A3A3]">
                  <span className="font-mono uppercase tracking-[0.1em] text-[#FF5A1F]">
                    {project.category}
                  </span>
                  {project.date && (
                    <>
                      <span aria-hidden="true" className="text-[#525252]">
                        ·
                      </span>
                      <span>{project.date}</span>
                    </>
                  )}
                  {project.deliverable && (
                    <>
                      <span aria-hidden="true" className="text-[#525252]">
                        ·
                      </span>
                      <span>{project.deliverable}</span>
                    </>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
                  {project.summary}
                </p>

                <p className="text-sm sm:text-[15px] text-[#A3A3A3] leading-relaxed">
                  {project.details}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-[#A3A3A3] whitespace-nowrap"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="border-t border-white/[0.12] pt-5">
                  <h4 className="text-sm font-semibold text-white mb-3">
                    Key Highlights &amp; Deliverables
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#A3A3A3] leading-relaxed">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF5A1F] shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Conditional External Action Buttons */}
              {(project.primaryUrl ||
                project.secondaryUrl ||
                project.figmaUrl) && (
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.12] pt-5">
                  <span className="text-xs sm:text-sm text-[#A3A3A3]">
                    {project.deliverable ? (
                      <>
                        Deliverable:{' '}
                        <strong className="text-white">
                          {project.deliverable}
                        </strong>
                      </>
                    ) : (
                      project.category
                    )}
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.secondaryUrl &&
                      project.secondaryUrl !== project.primaryUrl &&
                      project.secondaryLabel && (
                        <a
                          href={project.secondaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.12] bg-transparent hover:border-[#FF5A1F]/50 text-sm font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                        >
                          <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{project.secondaryLabel}</span>
                        </a>
                      )}

                    {project.figmaUrl &&
                      project.figmaUrl !== project.primaryUrl && (
                        <a
                          href={project.figmaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-transparent px-5 py-2.5 text-sm font-medium text-[#A3A3A3] transition-colors duration-150 ease-out whitespace-nowrap hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                        >
                          <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Figma Prototype</span>
                        </a>
                      )}

                    {project.primaryUrl && project.primaryLabel && (
                      <a
                        href={project.primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        {isVideoWalkthrough && (
                          <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                        )}
                        <span>{project.primaryLabel}</span>
                        <ExternalLink
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
