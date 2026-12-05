import React from 'react';

export interface BrandToolIconProps {
  className?: string;
}

export function JavaMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12.6 2c1.2 1.4-.4 2.7-1.1 3.7-.7 1-.2 2.1.9 3-1.8-.6-2.7-1.9-1.9-3.4.6-1.2 1.8-2 2.1-3.3Zm2.4 2.2c.8 1-.3 1.9-.8 2.6-.4.7-.1 1.4.6 2-1.2-.4-1.8-1.3-1.3-2.3.4-.8 1.2-1.4 1.5-2.3Z"
        fill="currentColor"
      />
      <path
        d="M6.2 10.6h9.6v3.4c0 2.3-2.1 4-4.8 4s-4.8-1.7-4.8-4v-3.4Z"
        fill="currentColor"
      />
      <path
        d="M15.8 11.7h1.4a1.8 1.8 0 0 1 0 3.6h-1.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M4.6 19.3c3.8 1.3 9.4 1.3 13.2 0-3.3 1.7-9.9 1.7-13.2 0Zm-1.1 2.2c4.5 1.5 11 1.5 15.4 0-3.9 2-11.5 2-15.4 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GitMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M30.5 14.6 17.4 1.5a2 2 0 0 0-2.8 0l-2.7 2.7 3.4 3.4a2.4 2.4 0 0 1 3 3l3.3 3.3a2.4 2.4 0 1 1-1.4 1.4l-3.1-3.1v8.1a2.4 2.4 0 1 1-2-.1v-8.2a2.4 2.4 0 0 1-1.3-3.1L10.5 5.6l-9 9a2 2 0 0 0 0 2.8l13.1 13.1a2 2 0 0 0 2.8 0l13.1-13.1a2 2 0 0 0 0-2.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function VercelMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 3 22.5 20.5h-21L12 3Z" fill="currentColor" />
    </svg>
  );
}

export function FigmaMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 38 57" className={className} aria-hidden="true">
      <path
        d="M9.5 19H19V0H9.5a9.5 9.5 0 0 0 0 19Z"
        fill="currentColor"
        stroke="#080808"
        strokeWidth="1.8"
      />
      <path
        d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z"
        fill="currentColor"
        stroke="#080808"
        strokeWidth="1.8"
      />
      <path
        d="M9.5 38H19V19H9.5a9.5 9.5 0 0 0 0 19Z"
        fill="currentColor"
        stroke="#080808"
        strokeWidth="1.8"
      />
      <circle
        cx="28.5"
        cy="28.5"
        r="9.5"
        fill="currentColor"
        stroke="#080808"
        strokeWidth="1.8"
      />
      <path
        d="M9.5 57a9.5 9.5 0 0 0 9.5-9.5V38H9.5a9.5 9.5 0 0 0 0 19Z"
        fill="currentColor"
        stroke="#080808"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function Html5MonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 32 36" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.9 32.3 0 0h32l-2.9 32.3L16 36l-13.1-3.7Zm3.2-25.8L7.2 18.6h13.5l-.5 5.3-4.2 1.1-4.3-1.1-.3-3.1H7.4l.5 6.3 8.1 2.2 8.1-2.2 1.1-12.4H10.9l-.4-4h15.2l.4-4.2H6.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Css3MonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 32 36" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.9 32.3 0 0h32l-2.9 32.3L16 36l-13.1-3.7Zm3-26 .4 4h11.3l-10.9 4.5.4 3.9h13.6l-.5 5.1-4.2 1.2-4.3-1.2-.3-3.1H7.4l.5 6.3 8.1 2.3 8.1-2.3 1-11.2.2-1.8.8-7.7H5.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function JavaScriptMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="5" fill="currentColor" />
      <path
        d="M18.6 24.4c.5.9 1.2 1.6 2.5 1.6 1 0 1.7-.5 1.7-1.2 0-.9-.7-1.2-1.8-1.7l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.6l1.8-1.3Zm-8.2.2c.4.7.8 1.3 1.7 1.3.9 0 1.4-.3 1.4-1.7v-9h2.6v9c0 2.7-1.6 4-3.9 4-2.1 0-3.3-1.1-3.9-2.4l2.1-1.2Z"
        fill="#080808"
      />
    </svg>
  );
}

export function PythonMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.8 2.2c-6.8 0-6.4 3-6.4 3v3.1h6.5v.9H7.1S2.4 8.7 2.4 16s4.1 6.9 4.1 6.9h2.4v-3.4s-.1-4.1 4-4.1h6.3s3.8.1 3.8-3.7V6.1s.6-3.9-7.2-3.9Zm-3.6 2.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.2 29.8c6.8 0 6.4-3 6.4-3v-3.1h-6.5v-.9h8.8s4.7.5 4.7-6.8-4.1-6.9-4.1-6.9h-2.4v3.4s.1 4.1-4 4.1h-6.3s-3.8-.1-3.8 3.7v5.6s-.6 3.9 7.2 3.9Zm3.6-2.2a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z"
        fill="currentColor"
        fillOpacity="0.78"
      />
    </svg>
  );
}

export function KotlinMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M3 29V3h26L16 16 29 29H3Z" fill="currentColor" />
    </svg>
  );
}

export function ReactMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="currentColor" />
      <g fill="none" stroke="currentColor" strokeWidth="1.35">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

export function NextJsMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M8.5 16.5V7.8l8.8 10.7M15.5 7.8v5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TailwindMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.49 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.49 12 7 12Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TypeScriptMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="5" fill="currentColor" />
      <path
        d="M8.2 17.5H12v10h2.6v-10h3.8v-2.2H8.2v2.2Zm12.4 10.2c2.5 0 4.2-1.3 4.2-3.5 0-2-1.1-2.9-3.2-3.8l-.7-.3c-1.1-.5-1.6-.8-1.6-1.5 0-.6.5-1.1 1.4-1.1.8 0 1.4.4 1.8 1.2l2-1.3c-.8-1.4-2.1-2-3.8-2-2.3 0-3.9 1.4-3.9 3.3 0 1.9 1.1 2.8 3 3.6l.7.3c1.2.5 1.8.9 1.8 1.7 0 .8-.7 1.3-1.8 1.3-1.3 0-2.1-.6-2.7-1.7l-2.1 1.2c.8 1.6 2.4 2.6 4.9 2.6Z"
        fill="#080808"
      />
    </svg>
  );
}

export function GitHubMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.475 2 2 6.475 2 12a9.99 9.99 0 0 0 6.838 9.488c.5.087.687-.213.687-.475 0-.237-.012-1.025-.012-1.862-2.513.462-3.163-.613-3.363-1.175a3.636 3.636 0 0 0-1.025-1.413c-.35-.187-.85-.65-.012-.662a2 2 0 0 1 1.537 1.025 2.138 2.138 0 0 0 2.913.825c.05-.525.275-.875.5-1.075-2.225-.25-4.55-1.113-4.55-4.938a3.86 3.86 0 0 1 1.025-2.675 3.588 3.588 0 0 1 .1-2.637s.837-.263 2.75 1.025a9.42 9.42 0 0 1 5 0c1.913-1.3 2.75-1.025 2.75-1.025.375.837.412 1.787.1 2.637a3.85 3.85 0 0 1 1.025 2.675c0 3.838-2.337 4.688-4.563 4.938.288.25.538.737.538 1.487 0 1.075-.012 1.938-.012 2.2 0 .263.187.575.687.475A10.005 10.005 0 0 0 22 12c0-5.525-4.475-10-10-10Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CanvaMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M15.4 14.3c-.6 1.1-1.7 2-3.2 2-2.2 0-3.6-1.7-3.6-4.1 0-2.6 1.7-4.7 3.9-4.7 1.3 0 2.1.7 2.1 1.6 0 .7-.5 1.2-1.1 1.2-.5 0-.8-.3-.8-.8 0-.4.2-.7.3-.9-.2-.1-.4-.1-.6-.1-1.3 0-2.2 1.4-2.2 3.3 0 1.7.8 2.9 2.2 2.9.9 0 1.6-.6 2.1-1.5.2-.3.5-.4.8-.2.3.2.4.6.1 1.3Z"
        fill="#080808"
      />
    </svg>
  );
}

export function CMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2 20.7 7v10L12 22l-8.7-5V7L12 2Z"
        fill="currentColor"
      />
      <path
        d="M14.7 14.2a3.3 3.3 0 1 1 0-4.4l2.1-1.2A5.7 5.7 0 1 0 16.8 15.4l-2.1-1.2Z"
        fill="#080808"
      />
    </svg>
  );
}

export function ComposeMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2 20.5 6.8v10.4L12 22l-8.5-4.8V6.8L12 2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <rect
        x="8.5"
        y="8.5"
        width="7"
        height="7"
        rx="1.5"
        fill="currentColor"
      />
    </svg>
  );
}

export function FlaskMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M9.5 3h5M10.5 3v5.2L5.6 18.4A1.8 1.8 0 0 0 7.2 21h9.6a1.8 1.8 0 0 0 1.6-2.6L13.5 8.2V3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7.6 15.5h8.8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function SqliteMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <ellipse
        cx="12"
        cy="6"
        rx="7.5"
        ry="3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export function DesignCraftMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect
        x="3.5"
        y="3.5"
        width="7.5"
        height="7.5"
        rx="1.5"
        fill="currentColor"
      />
      <rect
        x="13"
        y="3.5"
        width="7.5"
        height="7.5"
        rx="1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="3.5"
        y="13"
        width="7.5"
        height="7.5"
        rx="1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="16.75" cy="16.75" r="3.75" fill="currentColor" />
    </svg>
  );
}

export function AiSparkMonoIcon({ className = 'h-5 w-5' }: BrandToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect
        x="6.5"
        y="6.5"
        width="11"
        height="11"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <path
        d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const BRAND_TOOL_ICONS: Record<
  string,
  React.ComponentType<BrandToolIconProps>
> = {
  Figma: FigmaMonoIcon,
  'Wireframing & Prototyping': DesignCraftMonoIcon,
  'Design Systems': DesignCraftMonoIcon,
  'Responsive Web Design': DesignCraftMonoIcon,
  HTML5: Html5MonoIcon,
  CSS3: Css3MonoIcon,
  JavaScript: JavaScriptMonoIcon,
  TypeScript: TypeScriptMonoIcon,
  React: ReactMonoIcon,
  'Next.js': NextJsMonoIcon,
  'Tailwind CSS': TailwindMonoIcon,
  Python: PythonMonoIcon,
  C: CMonoIcon,
  Kotlin: KotlinMonoIcon,
  'Jetpack Compose': ComposeMonoIcon,
  Java: JavaMonoIcon,
  Flask: FlaskMonoIcon,
  SQLite: SqliteMonoIcon,
  Git: GitMonoIcon,
  GitHub: GitHubMonoIcon,
  Vercel: VercelMonoIcon,
  Canva: CanvaMonoIcon,
  'AI/ML Fundamentals': AiSparkMonoIcon,
  'AI Chatbot Dev': AiSparkMonoIcon,
};
