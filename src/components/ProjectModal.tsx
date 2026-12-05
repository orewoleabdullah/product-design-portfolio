import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Layers, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../data/portfolio';
import { formatProjectMetadata } from '../utils/portfolioLogic';
import { SPRING_UI } from './MotionPrimitives';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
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
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0D0D] border border-white/[0.12]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-white/[0.12]">
              <div>
                <p className="text-xs font-medium text-[#FF5A1F]">
                  {formatProjectMetadata(project)}
                </p>
            <h3
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.12] bg-transparent hover:border-[#FF5A1F]/50 text-white transition-colors duration-150 ease-out shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/[0.12] bg-[#080808]">
            {!imgError ? (
              <>
                <img
                  src={project.imageUrl}
                  alt={`${project.title} preview`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`w-full h-full ${project.imageFitClass ?? 'object-cover'} ${
                    project.imageCropClass ?? ''
                  }`}
                />
                {project.maskCornerWatermark && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 w-60 h-20 bg-[radial-gradient(ellipse_at_top_right,#0d1421_0%,#0b111c_62%,transparent_90%)]"
                  />
                )}
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#080808]">
                <Layers className="w-10 h-10 text-[#FF5A1F] mb-3" aria-hidden="true" />
                <p className="font-display text-lg font-bold text-white">
                  {project.title}
                </p>
                <p className="text-xs text-[#A3A3A3] mt-1">{project.designTokens}</p>
              </div>
            )}
          </div>

          <div>
            <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
              {project.tagline}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-[#A3A3A3] whitespace-nowrap"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/[0.12] pt-5">
            <h4 className="text-sm font-semibold text-white mb-3">
              Design &amp; Engineering Highlights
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

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.12] pt-5">
            <span className="text-xs sm:text-sm text-[#A3A3A3]">
              Deliverable: <strong className="text-white">{project.deliverable}</strong>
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

              {project.figmaUrl && project.figmaUrl !== project.primaryUrl && (
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-transparent px-5 py-2.5 text-sm font-medium text-[#A3A3A3] transition-colors duration-150 ease-out whitespace-nowrap hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                >
                  <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Figma File</span>
                </a>
              )}

              <a
                href={project.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{project.primaryLabel}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
