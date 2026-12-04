import type { ProjectCategory, ProjectItem } from '../data/portfolio';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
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

