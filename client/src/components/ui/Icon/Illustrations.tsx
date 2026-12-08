import type { ReactElement } from 'react';

export interface IllustrationProps {
  size?: number;
  className?: string;
}

/**
 * Thin-line architectural spot illustrations inspired by illustration-line-interior:
 * - Uniform 1.4px foreground ink stroke (--cv-brand-500)
 * - Faint 1px background architectural lines (--cv-border-default)
 * - Crisp surface fills (--cv-bg-surface) with minimal (<7%) semantic accent
 * - Grounded floor line with end dashes and zero drop-shadows or gradients
 */
export function EmptyTasksIllustration({ size = 128, className }: IllustrationProps): ReactElement {
  const height = Math.round((size * 96) / 128);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 128 96"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background architectural blueprint layer */}
      <g stroke="var(--cv-border-strong)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
        <path d="M22 20h10M22 25h14M92 18h14M96 23h10" />
        <rect x="86" y="30" width="18" height="14" rx="1.5" />
        <path d="M90 36l4 4 6-6" />
      </g>

      {/* Grounded floor line with end dashes */}
      <g stroke="var(--cv-brand-500)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 82h92M10 82h4M114 82h4" />

        {/* Desk legs & top */}
        <path d="M32 60v22M96 60v22" />
        <rect x="26" y="55" width="76" height="5" rx="1.5" fill="var(--cv-bg-surface)" />

        {/* Monitor stand & display */}
        <path d="M58 55v-6M70 55v-6M52 55h24" />
        <rect x="38" y="22" width="52" height="28" rx="2.5" fill="var(--cv-bg-surface)" />
        {/* Window dots + code dashes inside monitor */}
        <circle cx="44" cy="28" r="1.1" fill="var(--cv-status-danger-text)" stroke="none" />
        <circle cx="49" cy="28" r="1.1" fill="var(--cv-gold-500)" stroke="none" />
        <circle cx="54" cy="28" r="1.1" fill="var(--cv-status-success-text)" stroke="none" />
        <path d="M44 35h16M44 40h26M44 45h12" stroke="var(--cv-brand-400)" strokeWidth="1.6" />
        <path d="M64 35h14" stroke="var(--cv-accent-emerald-500)" strokeWidth="1.6" />

        {/* Mug on desk */}
        <rect x="84" y="45" width="9" height="10" rx="1.5" fill="var(--cv-bg-surface)" />
        <path d="M93 48h2.5a1.5 1.5 0 0 1 0 3H93" />
        <path d="M87 40c0-1.5 2-1.5 2-3M90 41c0-1.5 2-1.5 2-3" strokeWidth="1" opacity="0.65" />
      </g>
    </svg>
  );
}

export function EmptyNotificationsIllustration({ size = 128, className }: IllustrationProps): ReactElement {
  const height = Math.round((size * 96) / 128);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 128 96"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background architectural grid ticks */}
      <g stroke="var(--cv-border-strong)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
        <path d="M20 26h12M24 31h8M96 24h12M98 29h8" />
        <circle cx="30" cy="48" r="4" />
        <circle cx="98" cy="50" r="3" />
      </g>

      {/* Foreground tray & bell card */}
      <g stroke="var(--cv-brand-500)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 82h84M14 82h4M110 82h4" />
        {/* Ledger tray */}
        <path d="M36 62h56l6 20H30l6-20z" fill="var(--cv-bg-surface)" />
        <path d="M32 72h64" strokeWidth="1" opacity="0.5" />
        {/* Floating dispatch envelope/card */}
        <rect x="44" y="24" width="40" height="32" rx="3" fill="var(--cv-bg-surface)" />
        <path d="M52 36h24M52 42h16M52 48h10" strokeWidth="1.2" opacity="0.7" />
        {/* Single semantic check badge */}
        <circle cx="80" cy="28" r="8" fill="var(--cv-brand-500)" stroke="var(--cv-bg-surface)" strokeWidth="2" />
        <path d="M77 28l2 2 4-4" stroke="#ffffff" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function EmptyJobsIllustration({ size = 128, className }: IllustrationProps): ReactElement {
  const height = Math.round((size * 96) / 128);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 128 96"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="var(--cv-border-strong)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
        <path d="M20 22h16M20 27h10M92 22h16" />
        <rect x="22" y="38" width="14" height="18" rx="1.5" />
      </g>

      <g stroke="var(--cv-brand-500)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 82h88M12 82h4M112 82h4" />
        {/* Requisition easel board */}
        <path d="M46 66l-4 16M82 66l4 16" />
        <rect x="34" y="22" width="60" height="44" rx="2.5" fill="var(--cv-bg-surface)" />
        <rect x="42" y="30" width="22" height="14" rx="1.5" fill="var(--cv-bg-surface-subtle)" />
        <path d="M46 35h14M46 39h9" strokeWidth="1.2" />
        <path d="M70 32h16M70 38h12M42 52h44M42 58h30" strokeWidth="1.2" opacity="0.75" />
        {/* Small magnifying glass */}
        <circle cx="84" cy="52" r="7" fill="var(--cv-bg-surface)" />
        <path d="M89 57l5 5" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

export function EmptyCompaniesIllustration({ size = 128, className }: IllustrationProps): ReactElement {
  const height = Math.round((size * 96) / 128);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 128 96"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="var(--cv-border-strong)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
        <path d="M18 30h14M96 26h14M26 22c3-3 7-3 10 0" />
      </g>

      <g stroke="var(--cv-brand-500)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 82h92M10 82h4M114 82h4" />
        {/* Left side wing */}
        <rect x="28" y="42" width="24" height="40" rx="1.5" fill="var(--cv-bg-surface)" />
        <path d="M34 50h4M42 50h4M34 58h4M42 58h4M34 66h4M42 66h4" strokeWidth="1.2" opacity="0.7" />
        {/* Center main HQ tower */}
        <rect x="48" y="22" width="32" height="60" rx="2" fill="var(--cv-bg-surface)" />
        <path d="M56 30h6M66 30h6M56 38h6M66 38h6M56 46h6M66 46h6M56 54h6M66 54h6" strokeWidth="1.2" />
        <rect x="59" y="68" width="10" height="14" rx="1" fill="var(--cv-brand-primary-active-bg)" />
        {/* Right side wing */}
        <rect x="76" y="48" width="22" height="34" rx="1.5" fill="var(--cv-bg-surface)" />
        <path d="M82 56h4M90 56h4M82 64h4M90 64h4" strokeWidth="1.2" opacity="0.7" />
      </g>
    </svg>
  );
}
