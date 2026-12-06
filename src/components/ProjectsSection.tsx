import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Github,
  Images,
  Layers,
  Play,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import {
  formatProjectMetadata,
  getFlagshipProjects,
  getProjectImages,
} from '../utils/portfolioLogic';
import {
  EXPO_EASE,
  MagneticWrapper,
  ScrubbedDivider,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
} from './MotionPrimitives';
import { MORE_EXPLORATIONS } from '../data/portfolio';
import { BrowserShowcaseFrame } from './BrowserShowcaseFrame';
import { DualPhoneShowcaseFrame } from './DualPhoneShowcaseFrame';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  onOpenArchive: () => void;
}

export function ProjectsSection({ onOpenArchive }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const flagshipProjects = getFlagshipProjects(PROJECTS);

  const handleOpenArchiveClick = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    onOpenArchive();
  };

  return (
    <section id="projects" className="relative bg-[#080808] py-16 sm:py-20 md:py-28">
      <ScrubbedDivider className="absolute top-0 inset-x-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        <div className="mb-10 sm:mb-12">
          <SectionHeadingReveal
            kicker="SELECTED WORK"
            whiteText="What's shipped"
            mutedText="and prototyped."
            copy="Four flagship builds across web engineering, native Android, full-stack systems, and product design."
            className="max-w-xl"
          />
        </div>

        {/* Streamlined 2x2 Flagship Grid */}
        <div
          data-testid="projects-grid"
          style={{ perspective: '1000px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8"
        >
          {flagshipProjects.map((project, index) => {
            const hasImageError = Boolean(failedImages[project.id]);
            const isVideoWalkthrough = Boolean(
              project.primaryLabel?.toLowerCase().includes('video')
            );
            const slides = getProjectImages(project);

            return (
              <motion.article
                key={project.id}
                data-cursor-hover
                data-testid={`project-card-${project.id}`}
                style={{ transformPerspective: 1000 }}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 36, scale: 0.96, rotateX: 4 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index, 3) * 0.11,
                  ease: EXPO_EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="project-card group flex w-full flex-col overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#0D0D0D] hover:border-[rgba(255,90,31,0.35)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
              >
                {/* Showcase Visual */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} project details`}
                  className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-white/[0.1] bg-[#080808] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5A1F]"
                >
                  {slides.length > 1 && (
                    <span className="pointer-events-none absolute top-3 right-3 z-30 inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-[#080808]/85 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] font-medium text-white">
                      <Images className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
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
                      <span className="text-xs text-[#A3A3A3] mt-1">
                        {project.deliverable ?? project.category}
                      </span>
                    </div>
                  )}
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-start p-6 sm:p-7">
                  <div>
                    <p className="project-metadata">
                      {formatProjectMetadata(project)}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-white/90">
                      {project.summary}
                    </p>

                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#A3A3A3] sm:text-[13px]">
                        {project.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A1F]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tools / Stack Strip */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tools.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-[#A3A3A3] whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions pinned cleanly to card bottom */}
                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.1] pt-5">
                      {project.primaryUrl && project.primaryLabel && (
                        <a
                          href={project.primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-action-primary group/btn"
                        >
                          {isVideoWalkthrough && (
                            <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          <span>{project.primaryLabel}</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-[3px] group-hover/btn:-translate-y-[3px]"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {project.secondaryUrl &&
                        project.secondaryUrl !== project.primaryUrl &&
                        project.secondaryLabel && (
                          <a
                            href={project.secondaryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-action-secondary"
                          >
                            <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{project.secondaryLabel}</span>
                          </a>
                        )}

                      {project.figmaUrl &&
                        project.figmaUrl !== project.primaryUrl && (
                          <a
                            href={project.figmaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-action-secondary"
                          >
                            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Figma File</span>
                          </a>
                        )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Preview ${project.title} details`}
                        className="project-action-secondary cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Dedicated Archive CTA Button */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <MagneticWrapper>
            <a
              href="/projects"
              data-testid="explore-full-gallery-cta"
              onClick={handleOpenArchiveClick}
              className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-full border border-[rgba(255,255,255,0.16)] bg-[#0D0D0D] hover:bg-[#FF5A1F] hover:border-[#FF5A1F] text-sm sm:text-[15px] font-semibold text-white transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
            >
              <span>Explore Full Project Gallery</span>
              <ArrowRight
                className="w-4 h-4 text-[#FF5A1F] group-hover:text-white group-hover:translate-x-1 transition-all duration-200"
                aria-hidden="true"
              />
            </a>
          </MagneticWrapper>
        </div>

        {/* Secondary Compact Grid ("More Explorations") */}
        <div className="mt-16 sm:mt-20 md:mt-24">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EXPO_EASE }}
            className="mb-10 sm:mb-12 max-w-xl"
          >
            <p className="section-kicker mb-3">APPLIED R&amp;D &amp; STUDIES</p>
            <h3 className="font-display text-[clamp(1.6rem,4vw,2.1rem)] font-bold tracking-[-0.035em] text-white text-balance">
              More Explorations
            </h3>
            <p className="section-copy mt-3">
              Applied experimentation across practical AI systems, native Android experiences, and full-stack web architecture.
            </p>
          </motion.div>
          <div
            data-testid="more-explorations-grid"
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {MORE_EXPLORATIONS.map((exploration, index) => (
              <motion.article
                key={exploration.id}
                data-cursor-hover
                data-testid={`exploration-card-${exploration.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  delay: index * 0.085,
                  ease: EXPO_EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="workspace-card h-full flex flex-col justify-start rounded-[20px] border border-white/[0.1] bg-[#0D0D0D] p-6 sm:p-7 hover:border-[rgba(255,90,31,0.35)]"
              >
                <div>
                  <p className="project-metadata text-[#FF5A1F]">
                    {exploration.metadata}
                  </p>
                  <p className="mt-4 mb-2 font-mono text-xs text-[#FF5A1F]">
                    0{index + 1}
                  </p>
                  <h4 className="font-display text-xl font-bold text-white leading-snug">
                    {exploration.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                    {exploration.description}
                  </p>
                </div>

                {exploration.tags && exploration.tags.length > 0 && (
                  <div
                    data-testid={`exploration-tags-${exploration.id}`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {exploration.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-lg border border-[#FF5A1F]/30 bg-[#FF5A1F]/[0.07] px-3 py-1 font-mono text-[11px] font-medium text-[#FF5A1F] whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
