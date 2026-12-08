import { useEffect, useRef, type CanvasHTMLAttributes, type ReactElement } from 'react';

export type ThinkingState = 'working' | 'searching' | 'solving' | 'composing';
export type ThinkingSize = 20 | 64;
export type ThinkingTheme = 'auto' | 'dark' | 'light';

export interface ThinkingIndicatorProps
  extends Omit<CanvasHTMLAttributes<HTMLCanvasElement>, 'width' | 'height'> {
  state?: ThinkingState;
  size?: ThinkingSize;
  theme?: ThinkingTheme;
  speed?: number;
  paused?: boolean;
}

const DEFAULT_LABELS: Record<ThinkingState, string> = {
  working: 'AI working…',
  searching: 'Searching context…',
  solving: 'Evaluating solution…',
  composing: 'Composing response…',
};

function resolveDarkSurface(canvas: HTMLCanvasElement, theme: ThinkingTheme): boolean {
  if (theme === 'dark') return true;
  if (theme === 'light') return false;

  const themedAncestor = canvas.closest(
    '[data-theme], .theme-dark, .theme-light'
  ) as HTMLElement | null;
  if (themedAncestor) {
    if (
      themedAncestor.dataset.theme === 'dark' ||
      themedAncestor.classList.contains('theme-dark')
    ) {
      return true;
    }
    if (
      themedAncestor.dataset.theme === 'light' ||
      themedAncestor.classList.contains('theme-light')
    ) {
      return false;
    }
  }

  if (typeof document !== 'undefined') {
    if (document.documentElement.classList.contains('theme-light')) return false;
    if (document.documentElement.classList.contains('theme-dark')) return true;
  }

  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  return true;
}

function drawDotsFrame(
  ctx: CanvasRenderingContext2D,
  size: ThinkingSize,
  state: ThinkingState,
  t: number,
  isDark: boolean
): void {
  ctx.clearRect(0, 0, size, size);
  const cx = size / 2;
  const cy = size / 2;
  const dotColor = isDark ? '244, 244, 245' : '24, 24, 27';
  const accentColor = isDark ? '129, 140, 248' : '79, 70, 229';

  if (state === 'solving') {
    // 3x3 precision evaluation matrix
    const cols = 3;
    const gap = size === 20 ? 5.2 : 16;
    const baseR = size === 20 ? 1.55 : 4.5;
    const start = cx - gap;
    for (let r = 0; r < cols; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const wave = 0.5 + 0.5 * Math.sin(t * 3.1 - idx * 0.55);
        const radius = baseR * (0.68 + 0.36 * wave);
        const alpha = 0.25 + 0.72 * wave;
        const useAccent = idx === Math.floor((t * 2.2) % 9);
        ctx.fillStyle = `rgba(${useAccent ? accentColor : dotColor}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(start + c * gap, start + r * gap, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return;
  }

  if (state === 'searching') {
    // Concentric orbital ring scan
    const count = size === 20 ? 6 : 10;
    const orbitR = size * 0.3;
    const dotR = size === 20 ? 1.5 : 3.8;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + t * 1.9;
      const pulse = 0.5 + 0.5 * Math.cos(angle - t * 3.8);
      const x = cx + Math.cos(angle) * orbitR;
      const y = cy + Math.sin(angle) * orbitR * 0.78;
      ctx.fillStyle = `rgba(${i === 0 ? accentColor : dotColor}, ${(0.28 + 0.7 * pulse).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, dotR * (0.75 + 0.3 * pulse), 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (state === 'composing') {
    // Sequential writing ribbon
    const count = size === 20 ? 4 : 6;
    const span = size * 0.68;
    const step = span / (count - 1);
    const startX = cx - span / 2;
    const amp = size * 0.14;
    const dotR = size === 20 ? 1.65 : 4.2;
    for (let i = 0; i < count; i++) {
      const phase = t * 3.6 - i * 0.7;
      const y = cy + Math.sin(phase) * amp;
      const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.cos(phase));
      ctx.fillStyle = `rgba(${i === count - 1 ? accentColor : dotColor}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(startX + i * step, y, dotR, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  // 'working': clean dual-ring phase orbits
  const count = size === 20 ? 5 : 8;
  const orbitR = size * 0.31;
  const dotR = size === 20 ? 1.6 : 4.0;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + t * 2.4;
    const alpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(angle + t));
    ctx.fillStyle = `rgba(${i === 0 ? accentColor : dotColor}, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(angle) * orbitR, cy + Math.sin(angle) * orbitR, dotR, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Accessible Canvas 2D AI activity indicator inspired by thinking-orbs.
 * Automatically pauses when offscreen or when the browser tab is hidden,
 * and paints a single static representative frame under prefers-reduced-motion.
 */
export function ThinkingIndicator({
  state = 'working',
  size = 20,
  theme = 'auto',
  speed = 1,
  paused = false,
  className = '',
  style,
  ...props
}: ThinkingIndicatorProps): ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let disposed = false;
    let inView = true;

    const dpr = Math.min(
      typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
      2
    );
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    const renderFrame = (timestamp: number): void => {
      const isDark = resolveDarkSurface(canvas, theme);
      const t = (timestamp / 1000) * speed;
      drawDotsFrame(ctx, size, state, t, isDark);
    };

    const tick = (now: number): void => {
      rafId = 0;
      if (
        disposed ||
        paused ||
        !inView ||
        (typeof document !== 'undefined' && document.hidden) ||
        mediaQuery?.matches
      ) {
        return;
      }
      renderFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const startOrPaintStatic = (): void => {
      if (disposed) return;
      if (mediaQuery?.matches || paused) {
        renderFrame(1400);
        return;
      }
      if (!rafId && inView && (typeof document === 'undefined' || !document.hidden)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries.some((e) => e.isIntersecting);
              if (inView) {
                startOrPaintStatic();
              } else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
              }
            },
            { threshold: 0.01 }
          )
        : null;
    intersectionObserver?.observe(canvas);

    const handleVisibility = (): void => {
      if (typeof document !== 'undefined' && document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startOrPaintStatic();
      }
    };

    const themeObserver =
      typeof MutationObserver !== 'undefined' && typeof document !== 'undefined'
        ? new MutationObserver(() => {
            if (paused || mediaQuery?.matches) {
              renderFrame(1400);
            }
          })
        : null;
    if (themeObserver && typeof document !== 'undefined') {
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'data-theme'],
      });
    }

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibility);
    }
    mediaQuery?.addEventListener?.('change', startOrPaintStatic);

    startOrPaintStatic();

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      intersectionObserver?.disconnect();
      themeObserver?.disconnect();
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
      mediaQuery?.removeEventListener?.('change', startOrPaintStatic);
    };
  }, [state, size, theme, speed, paused]);

  const ariaHidden = props['aria-hidden'];
  const ariaLabel =
    ariaHidden === true || ariaHidden === 'true'
      ? undefined
      : props['aria-label'] || DEFAULT_LABELS[state];

  return (
    <canvas
      ref={canvasRef}
      role={ariaHidden === true || ariaHidden === 'true' ? undefined : 'img'}
      aria-label={ariaLabel}
      data-thinking-state={state}
      data-thinking-size={size}
      className={className}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        display: 'inline-block',
        flexShrink: 0,
        ...style,
      }}
      {...props}
    />
  );
}

export default ThinkingIndicator;
