import type {
  ProjectCategory,
  ProjectItem,
  SkillGroup,
} from '../data/portfolio';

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

export function formatProjectMetadata(project: ProjectItem): string {
  if (project.metadataLine) {
    return project.metadataLine;
  }
  return `${project.category} · ${project.date} · ${project.deliverable}`;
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
  missingFromDevCard: string[];
  duplicatedDesignTools: string[];
}

export function checkSkillMarqueeAlignment(
  marqueeTools: readonly string[],
  skillGroups: readonly SkillGroup[]
): SkillMarqueeAlignmentResult {
  const designGroup = skillGroups.find((g) => g.id === 'design-prototyping');
  const devGroup = skillGroups.find((g) => g.id === 'languages-development');

  const designSet = new Set((designGroup?.items ?? []).map((item) => item.name));
  const devSet = new Set((devGroup?.items ?? []).map((item) => item.name));

  const uniqueMarqueeTools = Array.from(new Set(marqueeTools));
  const missingFromDevCard = uniqueMarqueeTools.filter(
    (tool) => !designSet.has(tool) && !devSet.has(tool)
  );
  const duplicatedDesignTools = uniqueMarqueeTools.filter(
    (tool) => designSet.has(tool) && devSet.has(tool)
  );

  return {
    isAligned:
      missingFromDevCard.length === 0 && duplicatedDesignTools.length === 0,
    missingFromDevCard,
    duplicatedDesignTools,
  };
}

