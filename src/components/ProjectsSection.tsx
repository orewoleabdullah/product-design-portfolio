import React, { useState } from 'react';
import { ArrowUpRight, Eye, Github, Layers } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { filterProjects, formatProjectMetadata } from '../utils/portfolioLogic';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Frontend Development',
  'Fintech',
  'E-Commerce',
  'Productivity',
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(PROJECTS, activeCategory);

  return (
    <section id="projects" className="bg-[#080808] py-20 sm:py-24 border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal
          variant="heading"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-md">
            <p className="text-sm font-semibold text-[#FF5A1F] mb-2">
              Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
              Featured Projects
            </h2>
            <p className="mt-3 text-[#A3A3A3] text-base leading-relaxed">
              Responsive frontend web applications alongside UI/UX design systems and interactive Figma prototypes built for students and growing businesses.
            </p>
          </div>

          {/* Interactive category filter segmented control */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 rounded-2xl sm:rounded-full glass-pill self-start lg:self-auto shrink-0"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isSelected}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] ${
                    isSelected
                      ? 'bg-[#FF5A1F] text-white'
                      : 'text-[#A3A3A3] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project Cards Grid (2x2 balanced layout for 4 projects) */}
        <div
          data-testid="projects-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {visibleProjects.map((project, index) => {
            const hasImageError = Boolean(failedImages[project.id]);
            return (
              <Reveal
                key={project.id}
                variant="project"
                delayMs={index * 100}
                className="flex"
              >
                <article className="group glass-surface rounded-2xl overflow-hidden flex flex-col w-full">
                {/* Showcase Visual */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} project details`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D0D] border-b border-white/[0.12] block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5A1F]"
                >
                  {!hasImageError ? (
                    <>
                      <img
                        src={project.imageUrl}
                        alt={`${project.title} preview`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className={`w-full h-full transition-transform duration-200 ease-out group-hover:scale-[1.02] ${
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
                <div className="p-6 flex flex-col flex-1">
                  {/* Unboxed quiet metadata line */}
                  <p className="text-xs font-medium text-[#A3A3A3] font-mono-tabular">
                    {formatProjectMetadata(project)}
                  </p>

                  <h3 className="font-display text-xl font-bold text-white mt-2">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-white/90 leading-relaxed">
                    {project.tagline}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs sm:text-[13px] text-[#A3A3A3] leading-relaxed flex-1">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FF5A1F] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-white/[0.12] flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-xs font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>{project.primaryLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>

                    {project.secondaryUrl && project.secondaryLabel ? (
                      <a
                        href={project.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/[0.12] bg-transparent hover:border-[#FF5A1F]/50 hover:text-white text-xs font-medium text-[#A3A3A3] transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                      >
                        <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{project.secondaryLabel}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Preview ${project.title} case study`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/[0.12] bg-transparent hover:border-[#FF5A1F]/50 hover:text-white text-xs font-medium text-[#A3A3A3] transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Details</span>
                      </button>
                    )}
                  </div>
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
