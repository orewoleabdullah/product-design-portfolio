import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  Images,
  Layers,
} from 'lucide-react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import {
  filterProjects,
  formatProjectMetadata,
  getProjectImages,
} from '../utils/portfolioLogic';
import { FooterSection } from './FooterSection';
import { BrowserShowcaseFrame } from './BrowserShowcaseFrame';
import { DualPhoneShowcaseFrame } from './DualPhoneShowcaseFrame';
import { EXPO_EASE, MagneticWrapper, SPRING_UI } from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';

interface ProjectsArchivePageProps {
  onBackHome: (sectionId?: string) => void;
  onHireMe: () => void;
}

export function ProjectsArchivePage({
  onBackHome,
  onHireMe,
}: ProjectsArchivePageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = filterProjects(PROJECTS, activeCategory);

  const handleBackClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onBackHome();
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#080808] overflow-x-clip">
      {/* Sticky Glassmorphic Archive Navbar */}
      <motion.header
        initial={shouldReduceMotion ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: EXPO_EASE }}
        className="sticky top-0 z-40 w-full bg-[#080808]/90 backdrop-blur-md border-b border-white/[0.08]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12 lg:px-20 h-16 md:h-20 flex items-center justify-between gap-3">
          <a
            href="/"
            data-testid="archive-back-home"
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 min-h-[44px] px-3 sm:px-4 py-2 rounded-full border border-white/[0.12] bg-white/[0.03] hover:border-[#FF5A1F]/60 text-xs sm:text-sm font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF5A1F]" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <a
            href="/"
            onClick={handleBackClick}
            className="inline-flex items-center min-h-[44px] font-display text-lg sm:text-xl lg:text-2xl font-extrabold tracking-[-0.03em] text-white hover:text-[#FF5A1F] transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] rounded-md px-1"
          >
            {PERSONAL_INFO.brand}
          </a>

          <MagneticWrapper>
            <button
              type="button"
              data-testid="archive-hire-me"
              onClick={onHireMe}
              className="inline-flex items-center justify-center min-h-[44px] px-4 sm:px-6 py-2 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-xs sm:text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Hire Me
            </button>
          </MagneticWrapper>
        </div>
      </motion.header>

      <main className="flex-1">
        <section className="relative bg-[#080808] pt-12 pb-20 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
            {/* Editorial Page Header */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EXPO_EASE }}
              className="max-w-3xl"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF5A1F] mb-3">
                COMPLETE ARCHIVE · ORIONDEV
              </p>
              <h1 className="font-display text-[clamp(2rem,5.5vw,3.35rem)] font-extrabold tracking-[-0.035em] leading-[1.08] text-balance">
                <span className="text-white">All shipped work,</span>{' '}
                <span className="text-[#737373]">interfaces &amp; visuals.</span>
              </h1>
              <p className="section-copy mt-4">
                A curated index of web applications, Android builds, UI/UX product concepts, and multi-slide brand &amp; graphic design projects.
              </p>
            </motion.div>

            {/* Interactive Category Filter Bar (Animated Pill Tabs) */}
            <div className="mt-8 sm:mt-10">
              <LayoutGroup id="archive-project-categories">
                <div
                  role="group"
                  aria-label="Filter archive projects by category"
                  data-testid="archive-filter-bar"
                  className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full glass-pill max-w-full"
                >
                  {PROJECT_CATEGORIES.map((category) => {
                    const isSelected = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        aria-pressed={isSelected}
                        data-testid={`archive-filter-${category}`}
                        className={`relative inline-flex items-center justify-center min-h-[40px] sm:min-h-[38px] px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] ${
                          isSelected
                            ? 'text-white'
                            : 'text-[#A3A3A3] hover:text-white'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="activeProjectFilter"
                            transition={SPRING_UI}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-[#FF5A1F]"
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
            </div>

            {/* 3-Column Responsive Gallery Grid */}
            <div
              data-testid="archive-projects-grid"
              className={`mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 ${
                filteredProjects.length === 2 ? '' : 'lg:grid-cols-3'
              }`}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredProjects.map((project, index) => {
                  const slides = getProjectImages(project);
                  const isMultiSlide = slides.length > 1;
                  const hasImageError = Boolean(failedImages[project.id]);

                  return (
                    <motion.article
                      key={project.id}
                      layout
                      data-cursor-hover
                      data-testid={`archive-card-${project.id}`}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 20 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.96 }
                      }
                      transition={{
                        duration: 0.4,
                        delay: Math.min(index, 5) * 0.05,
                        ease: EXPO_EASE,
                      }}
                      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                      className="project-card group h-full flex flex-col justify-start overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#0D0D0D] hover:border-[rgba(255,90,31,0.35)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
                    >
                        {/* Cover Thumbnail */}
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`Open ${project.title} ${isMultiSlide ? 'gallery' : 'details'}`}
                          className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-white/[0.1] bg-[#080808] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5A1F]"
                        >
                          {isMultiSlide && (
                            <span
                              data-testid={`archive-slide-badge-${project.id}`}
                              className="pointer-events-none absolute top-3 right-3 z-30 inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-[#080808]/85 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] font-medium text-white"
                            >
                              <Images
                                className="w-3.5 h-3.5 text-[#FF5A1F]"
                                aria-hidden="true"
                              />
                              <span>1 / {slides.length} Slides</span>
                            </span>
                          )}

                          {!hasImageError ? (
                            project.showcaseVariant === 'browser' ? (
                              <BrowserShowcaseFrame
                                imageSrc={project.coverImage}
                                imageAlt={`${project.title} preview`}
                                urlLabel={project.browserUrl}
                                cropScrollbarEdge={project.browserCropScrollbar}
                                viewportBgClass={project.browserViewportBgClass}
                                onImageError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [project.id]: true,
                                  }))
                                }
                              />
                            ) : project.showcaseVariant === 'dual-phone' &&
                              slides.length >= 2 ? (
                              <DualPhoneShowcaseFrame
                                darkImageSrc={slides[0]}
                                lightImageSrc={slides[1]}
                                altTitle={project.title}
                                onImageError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [project.id]: true,
                                  }))
                                }
                              />
                            ) : (
                              <>
                                <img
                                  src={project.coverImage}
                                  alt={`${project.title} preview`}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setFailedImages((prev) => ({
                                      ...prev,
                                      [project.id]: true,
                                    }))
                                  }
                                  className={`w-full h-full transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] ${
                                    project.imageFitClass ?? 'object-cover'
                                  } ${project.imageCropClass ?? ''}`}
                                />
                                {project.maskCornerWatermark && (
                                  <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute top-0 right-0 w-60 h-20 bg-[radial-gradient(ellipse_at_top_right,#0d1421_0%,#0b111c_62%,transparent_90%)]"
                                  />
                                )}
                              </>
                            )
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0D0D0D]">
                              <Layers
                                className="w-8 h-8 text-[#FF5A1F] mb-2"
                                aria-hidden="true"
                              />
                              <span className="font-display font-bold text-white">
                                {project.title}
                              </span>
                            </div>
                          )}
                        </button>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-start p-6 sm:p-7">
                        <div>
                          <p className="project-metadata text-[#FF5A1F]">
                            {formatProjectMetadata(project)}
                          </p>
                          <h2 className="mt-2 font-display text-lg sm:text-xl font-bold text-white leading-snug">
                            {project.title}
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                            {project.summary}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-1.5">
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

                        {/* Actions Pinned at Bottom */}
                        <div className="mt-auto pt-5">
                          <div className="flex items-center justify-between gap-3 border-t border-white/[0.1] pt-4">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="project-action-primary cursor-pointer"
                            >
                              {isMultiSlide ? (
                                <Images className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              ) : (
                                <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              )}
                              <span>
                                {isMultiSlide ? 'View Gallery' : 'View Details'}
                              </span>
                            </button>

                            {project.primaryUrl && (
                              <a
                                href={project.primaryUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.primaryLabel ?? 'Open'} ${project.title}`}
                                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/[0.14] bg-[#080808] text-[#A3A3A3] hover:border-white/30 hover:text-white transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                              >
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      <FooterSection onNavigate={(sectionId) => onBackHome(sectionId)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
