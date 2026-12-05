import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Eye,
  Github,
  Layers,
  Play,
} from 'lucide-react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'motion/react';
import {
  MORE_EXPLORATIONS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import {
  formatProjectMetadata,
  getVisibleProjects,
} from '../utils/portfolioLogic';
import {
  EXPO_EASE,
  ScrubbedDivider,
  SectionHeadingReveal,
  SPRING_UI,
  VIEWPORT_ONCE,
} from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Web & Full-Stack',
  'Android',
  'Product Design & UI/UX',
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects = getVisibleProjects(
    PROJECTS,
    activeCategory,
    showAllProjects
  );
  const showToggle = activeCategory === 'All' && PROJECTS.length > 4;

  const handleCategoryChange = (category: ProjectCategory) => {
    setHasFiltered(true);
    setActiveCategory(category);
  };

  const handleToggleAll = () => {
    setHasFiltered(true);
    setShowAllProjects((prev) => !prev);
  };

  return (
    <section id="projects" className="relative bg-[#080808] py-16 sm:py-20 md:py-28">
      <ScrubbedDivider className="absolute top-0 inset-x-0" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeadingReveal
            kicker="FEATURED WORK"
            whiteText="What's shipped"
            mutedText="and prototyped."
            copy="Selected products across web engineering, native Android, full-stack systems, and UI/UX design."
            className="max-w-lg"
          />

          {/* Interactive category filter segmented control */}
          <LayoutGroup id="project-categories">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-1 p-1.5 rounded-2xl sm:rounded-full glass-pill self-start lg:self-auto shrink-0"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={isSelected}
                    className={`relative inline-flex items-center justify-center min-h-[44px] sm:min-h-[38px] px-3.5 py-2 sm:py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] ${
                      isSelected
                        ? 'text-white'
                        : 'text-[#A3A3A3] hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projectCategoryPill"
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

        {/* Tiered Project Cards Grid (4 Flagship by Default, Expandable to 6) */}
        <div
          data-testid="projects-grid"
          style={{ perspective: '1000px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8"
        >
          <AnimatePresence initial={false}>
            {visibleProjects.map((project, index) => {
              const hasImageError = Boolean(failedImages[project.id]);
              const isVideoWalkthrough = project.primaryLabel
                .toLowerCase()
                .includes('video');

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
                  animate={
                    hasFiltered
                      ? { opacity: 1, y: 0, scale: 1, rotateX: 0 }
                      : undefined
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  viewport={VIEWPORT_ONCE}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          y: 12,
                          transition: { duration: 0.18, ease: EXPO_EASE },
                        }
                  }
                  transition={{
                    duration: 0.6,
                    delay: hasFiltered
                      ? Math.min(index, 3) * 0.06
                      : Math.min(index, 3) * 0.11,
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
                    {!hasImageError ? (
                      <>
                        <img
                          src={project.imageUrl}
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
                          {project.deliverable}
                        </span>
                      </div>
                    )}
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 md:p-8">
                    <div>
                      <p className="project-metadata">
                        {formatProjectMetadata(project)}
                      </p>

                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-white/90">
                        {project.tagline}
                      </p>

                      <ul className="mt-5 space-y-2 text-xs leading-relaxed text-[#A3A3A3] sm:text-[13px]">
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
                    </div>

                    <div>
                      {/* Stack strip */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-[#A3A3A3] whitespace-nowrap"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.1] pt-5">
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
          </AnimatePresence>
        </div>

        {/* Centered Interactive "View All Projects (6)" / "Show Less" Toggle Button */}
        {showToggle && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              data-testid="toggle-all-projects"
              aria-expanded={showAllProjects}
              onClick={handleToggleAll}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full border border-white/[0.14] bg-[#0D0D0D] hover:border-[#FF5A1F]/70 hover:text-white text-sm font-semibold text-white/90 transition-colors duration-150 ease-out whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
            >
              <span>
                {showAllProjects
                  ? 'Show Less'
                  : `View All Projects (${PROJECTS.length})`}
              </span>
              {showAllProjects ? (
                <ChevronUp className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
              )}
            </button>
          </div>
        )}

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
                className="workspace-card h-full flex flex-col justify-between rounded-[20px] border border-white/[0.1] bg-[#0D0D0D] p-6 sm:p-7 hover:border-[rgba(255,90,31,0.35)]"
              >
                <div>
                  <p className="project-metadata text-[#FF5A1F]">
                    {exploration.metadata}
                  </p>
                  <p className="mt-5 mb-2 font-mono text-xs text-[#FF5A1F]">
                    0{index + 1}
                  </p>
                  <h4 className="font-display text-xl font-bold text-white leading-snug">
                    {exploration.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3A3A3]">
                    {exploration.description}
                  </p>
                </div>

                {exploration.tags && exploration.tags.length > 0 && (
                  <div
                    data-testid={`exploration-tags-${exploration.id}`}
                    className="mt-6 flex flex-wrap gap-2"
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
