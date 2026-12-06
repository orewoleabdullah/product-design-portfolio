import type { SkillGroup } from '../data/portfolio';
import type { ProjectCategory, ProjectItem } from '../data/projects';

export interface ContactFormValues {
  name: string;
  email: string;
  subject?: string;
  message: string;
  botcheck?: boolean;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

export const FORMSUBMIT_ENDPOINT =
  'https://formsubmit.co/ajax/orewoleabdullah@gmail.com';

export interface FormSubmitPayload {
  name: string;
  email: string;
  _replyto: string;
  _subject: string;
  project_type?: string;
  message: string;
  _honey: string;
  _template: 'table';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getFlagshipProjects(projects: ProjectItem[]): ProjectItem[] {
  return projects.filter((project) => project.featured).slice(0, 4);
}

export function getVisibleProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  showAll: boolean
): ProjectItem[] {
  const filtered = filterProjects(projects, category);
  if (category !== 'All' || showAll) {
    return filtered;
  }
  return getFlagshipProjects(filtered);
}

export function getProjectImages(project: ProjectItem): string[] {
  if (Array.isArray(project.images) && project.images.length > 0) {
    return project.images;
  }
  return [project.coverImage];
}

export function formatSlideCounter(currentIndex: number, total: number): string {
  const safeTotal = Math.max(1, total);
  const safeIndex = Math.max(0, Math.min(safeTotal - 1, currentIndex));
  return `${String(safeIndex + 1).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}

export function formatProjectMetadata(project: ProjectItem): string {
  if (project.metadataLine) {
    return project.metadataLine;
  }
  const parts = [project.category, project.date, project.deliverable].filter(
    (part): part is string => Boolean(part && part.trim().length > 0)
  );
  return parts.join(' · ');
}

export function validateContactForm(values: ContactFormValues): ValidationResult {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildFormSubmitPayload(
  values: ContactFormValues
): FormSubmitPayload {
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject?.trim();
  const trimmedMessage = values.message.trim();

  const payload: FormSubmitPayload = {
    name: trimmedName,
    email: trimmedEmail,
    _replyto: trimmedEmail,
    _subject: `New Portfolio Inquiry from ${trimmedName}`,
    message: trimmedMessage,
    _honey: values.botcheck ? 'spam' : '',
    _template: 'table',
  };

  if (trimmedSubject) {
    payload.project_type = trimmedSubject;
  }

  return payload;
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = encodeURIComponent(
    `Portfolio Inquiry from ${values.name.trim() || 'Visitor'}`
  );
  const body = encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export interface OrbitPosition {
  leftPercent: number;
  topPercent: number;
}

export function computeOrbitPosition(
  index: number,
  total: number,
  radiusPercent = 42,
  startAngleDeg = -90
): OrbitPosition {
  const angleDeg = startAngleDeg + (index * 360) / total;
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    leftPercent: Number((50 + radiusPercent * Math.cos(angleRad)).toFixed(3)),
    topPercent: Number((50 + radiusPercent * Math.sin(angleRad)).toFixed(3)),
  };
}

export interface MagneticOffset {
  x: number;
  y: number;
}

export function computeMagneticOffset(
  pointerX: number,
  pointerY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxOffset = 4
): MagneticOffset {
  if (rect.width <= 0 || rect.height <= 0 || maxOffset <= 0) {
    return { x: 0, y: 0 };
  }
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const normalizedX = Math.max(-1, Math.min(1, (pointerX - centerX) / (rect.width / 2)));
  const normalizedY = Math.max(-1, Math.min(1, (pointerY - centerY) / (rect.height / 2)));
  return {
    x: Number((normalizedX * maxOffset).toFixed(2)),
    y: Number((normalizedY * maxOffset).toFixed(2)),
  };
}

export interface SkillMarqueeAlignmentResult {
  isAligned: boolean;
  missingFromSkillCards: string[];
}

export function checkSkillMarqueeAlignment(
  marqueeTools: readonly string[],
  skillGroups: readonly SkillGroup[]
): SkillMarqueeAlignmentResult {
  const allSkillNames = new Set(
    skillGroups.flatMap((group) => group.items.map((item) => item.name))
  );
  const uniqueMarqueeTools = Array.from(new Set(marqueeTools));
  const missingFromSkillCards = uniqueMarqueeTools.filter(
    (tool) => !allSkillNames.has(tool)
  );

  return {
    isAligned: missingFromSkillCards.length === 0,
    missingFromSkillCards,
  };
}

export function stepMarqueeProgress(
  currentPercent: number,
  direction: 'left' | 'right',
  deltaMs: number,
  durationSeconds: number,
  velocityBoost = 0
): number {
  if (durationSeconds <= 0 || deltaMs <= 0) {
    return currentPercent;
  }

  const clampedDeltaSec = Math.min(Math.max(deltaMs, 0), 50) / 1000;
  const clampedBoost = Math.max(0, Math.min(3.5, velocityBoost));
  const step = (50 / durationSeconds) * clampedDeltaSec * (1 + clampedBoost);

  let next =
    direction === 'left' ? currentPercent - step : currentPercent + step;

  if (direction === 'left') {
    while (next <= -50) next += 50;
    while (next > 0) next -= 50;
  } else {
    while (next >= 0) next -= 50;
    while (next < -50) next += 50;
  }

  return Number(next.toFixed(4));
}

export function computeTimelineDotThreshold(
  index: number,
  total: number
): number {
  if (total <= 1) return 0.12;
  const clampedIndex = Math.max(0, Math.min(total - 1, index));
  return Number((0.08 + (clampedIndex / (total - 1)) * 0.76).toFixed(3));
}

export interface ProcessCardGeometry {
  top: number;
  height: number;
}

export function computeActiveProcessCardIndex(
  cards: readonly ProcessCardGeometry[],
  viewportHeight: number
): number | null {
  if (cards.length === 0 || viewportHeight <= 0) {
    return null;
  }

  const viewportCenter = viewportHeight / 2;
  const visibleEntries = cards
    .map((card, index) => {
      const bottom = card.top + card.height;
      const center = card.top + card.height / 2;
      return {
        index,
        top: card.top,
        bottom,
        center,
        distance: Math.abs(center - viewportCenter),
      };
    })
    .filter(
      (entry) =>
        entry.bottom > viewportHeight * 0.14 &&
        entry.top < viewportHeight * 0.86
    );

  if (visibleEntries.length === 0) {
    return null;
  }

  let minDistance = Infinity;
  for (const entry of visibleEntries) {
    if (entry.distance < minDistance) {
      minDistance = entry.distance;
    }
  }

  if (minDistance > viewportHeight * 0.44) {
    return null;
  }

  const activeRow = visibleEntries.filter(
    (entry) => Math.abs(entry.distance - minDistance) <= 12
  );

  if (activeRow.length === 1) {
    return activeRow[0].index;
  }

  const rowCenter = activeRow[0].center;
  const bandStart = viewportHeight * 0.82;
  const bandEnd = viewportHeight * 0.18;
  const progress = Math.max(
    0,
    Math.min(0.9999, (bandStart - rowCenter) / (bandStart - bandEnd))
  );
  const slot = Math.floor(progress * activeRow.length);
  return activeRow[slot]?.index ?? activeRow[0].index;
}

export type AppRoute = '/' | '/projects' | '/story';

export function resolveAppRoute(pathname: string): AppRoute {
  const normalized = pathname.trim().replace(/\/+$/, '') || '/';
  if (normalized === '/projects' || normalized.startsWith('/projects/')) {
    return '/projects';
  }
  if (normalized === '/story' || normalized.startsWith('/story/')) {
    return '/story';
  }
  return '/';
}

export interface StoryChapterOffset {
  id: string;
  top: number;
}

export function computeActiveStoryChapter(
  chapters: readonly StoryChapterOffset[],
  activationOffsetPx = 150
): string {
  if (chapters.length === 0) return '';
  let activeId = chapters[0].id;
  for (const chapter of chapters) {
    if (chapter.top <= activationOffsetPx) {
      activeId = chapter.id;
    } else {
      break;
    }
  }
  return activeId;
}

