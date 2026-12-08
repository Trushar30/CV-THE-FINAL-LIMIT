import { useEffect, useState, type RefObject } from 'react';

/**
 * Tracks element visibility via IntersectionObserver so infinite CSS animations
 * and offscreen loops pause when outside the viewport.
 */
export function useOffscreenAnimationPause<T extends HTMLElement>(
  ref: RefObject<T | null>,
  threshold = 0.01
): boolean {
  const [isOffscreen, setIsOffscreen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsOffscreen(!visible);
      },
      { threshold }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref, threshold]);

  return isOffscreen;
}
