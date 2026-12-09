import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth, getPostLoginRedirect } from '../../store/AuthContext';
import { useTheme } from '../../store/ThemeContext';
import { Button } from '../ui/Button/Button';
import { SunIcon, MoonIcon } from '../ui/Icon';
import { SPRING_FAST } from '../ui/Motion/motionTokens';
import styles from './MarketingLayout.module.css';

export interface MarketingLayoutProps {
  children?: ReactNode;
}

interface SectionCompassItem {
  id: string;
  code: string;
  label: string;
}

const DEFAULT_SECTION_ID = 'features';

const SECTION_COMPASS: readonly SectionCompassItem[] = [
  { id: 'features', code: '01', label: 'Lifecycle' },
  { id: 'architecture', code: '02', label: 'Boundaries' },
  { id: 'roles', code: '03', label: 'Ladder' },
] as const;

function CorpVersePrismMark(): ReactElement {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={styles.logoSvg}
    >
      <path
        d="M12 2.5L20.5 7.25V16.75L12 21.5L3.5 16.75V7.25L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 6.5L16.75 9.25V14.75L12 17.5L7.25 14.75V9.25L12 6.5Z"
        stroke="var(--cv-brand-400)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.75" fill="var(--cv-brand-400)" />
    </svg>
  );
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function MarketingLayout({ children }: MarketingLayoutProps): ReactElement {
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>(DEFAULT_SECTION_ID);

  const capsuleRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const sheenRafRef = useRef<number>(0);

  // Track window scroll for glass frost intensity & compositor-only progress filament
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;
    const syncScroll = (): void => {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(scrollY > 24);

      if (progressBarRef.current) {
        const scrollable = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const progress = Math.min(1, Math.max(0, scrollY / scrollable));
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };

    const scheduleSync = (): void => {
      if (rafId || typeof requestAnimationFrame !== 'function') {
        if (typeof requestAnimationFrame !== 'function') syncScroll();
        return;
      }
      rafId = requestAnimationFrame(syncScroll);
    };

    syncScroll();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, []);

  // Observe landing sections to animate the active compass pill
  useEffect(() => {
    if (typeof document === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const targets = SECTION_COMPASS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topMatch = visible[0];
        if (topMatch?.target.id) {
          setActiveSectionId(topMatch.target.id);
        }
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (sheenRafRef.current && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(sheenRafRef.current);
      }
    };
  }, []);

  const handleCapsulePointerMove = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (prefersReducedMotion()) return;
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    const capsule = capsuleRef.current;
    if (!capsule) return;

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (sheenRafRef.current || typeof requestAnimationFrame !== 'function') return;

    sheenRafRef.current = requestAnimationFrame(() => {
      sheenRafRef.current = 0;
      const rect = capsule.getBoundingClientRect();
      capsule.style.setProperty('--nav-sheen-x', `${(clientX - rect.left).toFixed(1)}px`);
      capsule.style.setProperty('--nav-sheen-y', `${(clientY - rect.top).toFixed(1)}px`);
      capsule.style.setProperty('--nav-sheen-opacity', '1');
    });
  };

  const handleCapsulePointerLeave = (): void => {
    if (capsuleRef.current) {
      capsuleRef.current.style.setProperty('--nav-sheen-opacity', '0');
    }
  };

  const handleJumpToSection = (sectionId: string): void => {
    setActiveSectionId(sectionId);
    const target = typeof document !== 'undefined' ? document.getElementById(sectionId) : null;
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
      return;
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <div className={styles.container}>
      <header
        className={styles.header}
        data-theme={theme}
        data-scrolled={isScrolled ? 'true' : 'false'}
      >
        <div
          ref={capsuleRef}
          className={styles.navCapsule}
          onPointerMove={handleCapsulePointerMove}
          onPointerLeave={handleCapsulePointerLeave}
          data-testid="marketing-nav-capsule"
        >
          {/* Architectural Corner Reticles */}
          <span className={`${styles.bracket} ${styles.bracketTL}`} aria-hidden="true" />
          <span className={`${styles.bracket} ${styles.bracketTR}`} aria-hidden="true" />
          <span className={`${styles.bracket} ${styles.bracketBL}`} aria-hidden="true" />
          <span className={`${styles.bracket} ${styles.bracketBR}`} aria-hidden="true" />

          {/* Clipped Optical Sheen & Scroll Progress Filament */}
          <div className={styles.capsuleFxLayer} aria-hidden="true">
            <div className={styles.capsuleSheen} />
            <div className={styles.scrollTrack}>
              <div ref={progressBarRef} className={styles.scrollFill} />
            </div>
          </div>

          <div className={styles.navInner}>
            <div className={styles.leftArea}>
              <Link to="/" className={styles.logo} aria-label="CorpVerse Home">
                <span className={styles.logoIcon}>
                  <CorpVersePrismMark />
                </span>
                <span className={styles.logoText}>CorpVerse</span>
                <span className={styles.versionBadge}>SIM·V1</span>
              </Link>
            </div>

            <nav className={styles.sectionRail} aria-label="Landing sections">
              {SECTION_COMPASS.map((item) => {
                const isActive = activeSectionId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJumpToSection(item.id)}
                    className={`${styles.compassItem} ${isActive ? styles.compassItemActive : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="marketing-nav-active-pill"
                        className={styles.activeCompassPill}
                        transition={SPRING_FAST}
                        aria-hidden="true"
                      />
                    )}
                    <span className={styles.compassCode}>{item.code}</span>
                    <span className={styles.compassLabel}>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className={styles.rightArea}>
              <button
                type="button"
                className={styles.themeToggle}
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? <SunIcon size={15} /> : <MoonIcon size={15} />}
              </button>

              {isAuthenticated ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate(getPostLoginRedirect(user))}
                >
                  Go to Workspace →
                </Button>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/login')}
                    className={styles.signInBtn}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate('/register')}
                    className={styles.getStartedBtn}
                  >
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className={styles.main}>{children || <Outlet />}</main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <Link to="/" className={styles.logo} style={{ marginBottom: 'var(--cv-space-2)' }}>
                <span className={styles.logoIcon}>
                  <CorpVersePrismMark />
                </span>
                <span className={styles.logoText}>CorpVerse</span>
              </Link>
              <p className={styles.footerDesc}>
                A deterministic, AI-orchestrated corporate career and company simulation platform.
                Advance from job applicant to enterprise founder.
              </p>
            </div>

            <div className={styles.footerLinkGroup}>
              <div className={styles.footerCol}>
                <span className={styles.footerColTitle}>SIMULATION</span>
                <Link to="/jobs" className={styles.footerLink}>
                  Job Board
                </Link>
                <Link to="/companies" className={styles.footerLink}>
                  Companies
                </Link>
                <Link to="/leaderboards" className={styles.footerLink}>
                  Leaderboards
                </Link>
              </div>

              <div className={styles.footerCol}>
                <span className={styles.footerColTitle}>PROGRESSION</span>
                <a href="/#roles" className={styles.footerLink}>
                  Job Seeker
                </a>
                <a href="/#roles" className={styles.footerLink}>
                  Employee Track
                </a>
                <a href="/#roles" className={styles.footerLink}>
                  Founder Mode
                </a>
              </div>

              <div className={styles.footerCol}>
                <span className={styles.footerColTitle}>PLATFORM</span>
                <Link to="/showcase" className={styles.footerLink}>
                  Design Tokens
                </Link>
                <Link to="/login" className={styles.footerLink}>
                  Console Sign In
                </Link>
                <Link to="/register" className={styles.footerLink}>
                  Candidate Registration
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>
              &copy; {new Date().getFullYear()} CorpVerse Engine. Authoritative simulation
              architecture.
            </span>
            <span>Deterministic backend · Audit-logged simulation</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MarketingLayout;
