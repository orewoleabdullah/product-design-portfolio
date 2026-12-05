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

const WORKSPACE_EXPERIMENTS = [
  {
    title: 'ChargeVault',
    description: 'Solar-powered smart hostel locker prototype.',
    metadata: 'WEB · HARDWARE · PROTOTYPE',
  },
  {
    title: 'OAU Campus Systems',
    description: 'Embedded and web utilities for campus workflows.',
    metadata: 'EMBEDDED · WEB · UTILITIES',
  },
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(PROJECTS, activeCategory);

  return (
    <section id="projects" className="bg-[#080808] py-24 sm:py-28 border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal
          variant="heading"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-md">
            <p className="section-kicker mb-3">
              FEATURED WORK
            </p>
            <h2 className="section-heading font-display text-3xl sm:text-4xl lg:text-5xl">
              <span>What&apos;s shipped</span>{' '}
              <span className="section-heading-muted">and prototyped.</span>
            </h2>
            <p className="section-copy mt-4">
              A selection of useful products and ideas brought to life.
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
                <article
                  data-cursor-hover
                  className="project-card group flex w-full flex-col overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#0D0D0D]"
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
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  {/* Unboxed quiet metadata line */}
                  <p className="project-metadata">
                    {formatProjectMetadata(project)}
                  </p>

                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-white/90">
                    {project.tagline}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 text-xs leading-relaxed text-[#A3A3A3] sm:text-[13px]">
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

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/[0.1] pt-5">
                    <a
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-primary"
                    >
                      <span>{project.primaryLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>

                    {project.secondaryUrl && project.secondaryLabel && (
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
                    {project.figmaUrl && (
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
                    {!project.secondaryUrl && !project.figmaUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Preview ${project.title} case study`}
                        className="project-action-secondary"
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

        <div className="mt-20 sm:mt-24">
          <div className="mb-7 max-w-xl">
            <p className="section-kicker mb-3">SMALL BUILDS & SIDE QUESTS</p>
            <h3 className="font-display text-2xl font-bold tracking-[-0.035em] text-white sm:text-3xl">
              More from my workspace
            </h3>
            <p className="section-copy mt-3">
              Campus-minded experiments across software and hardware.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {WORKSPACE_EXPERIMENTS.map((experiment, index) => (
              <article
                key={experiment.title}
                data-cursor-hover
                className="workspace-card rounded-[20px] border border-white/[0.1] bg-[#0D0D0D] p-6 sm:p-7"
              >
                <p className="project-metadata">{experiment.metadata}</p>
                <div className="mt-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 font-mono text-xs text-[#FF5A1F]">
                      0{index + 1}
                    </p>
                    <h4 className="font-display text-xl font-bold text-white">
                      {experiment.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                      {experiment.description}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mb-1 h-2 w-2 shrink-0 rounded-full bg-[#FF5A1F]"
                  />
                </div>
              </article>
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
