import { useEffect, useRef, useState, type ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../store/AuthContext';
import { useTheme } from '../store/ThemeContext';
import { Button } from '../components/ui/Button/Button';
import { GradientASCII } from '../components/ui';
import {
  RocketIcon,
  BriefcaseIcon,
  TrophyIcon,
  ZapIcon,
  BotIcon,
  ShieldCheckIcon,
  LaptopIcon,
  CloudIcon,
  BrainCircuitIcon,
  ChevronRightIcon,
} from '../components/ui/Icon';
import styles from './LandingPage.module.css';

type DemoTab = 'hiring' | 'sprint' | 'founder';

interface OperationalBoundary {
  id: string;
  number: string;
  title: string;
  summary: string;
  permissions: string;
  aiRole: string;
  backendDecision: string;
  recovery: string;
}

const OPERATIONAL_BOUNDARIES: OperationalBoundary[] = [
  {
    id: 'exp-clamping',
    number: '01',
    title: 'Authoritative EXP Clamping & Ledger',
    summary: 'AI recommends scores; backend calculates and writes immutable transactions.',
    permissions: 'EMPLOYEE careerRole · 1 primary + 1 bonus task daily',
    aiRole: 'Returns structured 0–100 score and rubric rationale',
    backendDecision: 'Clamps awardedExp strictly within [0, task.maxExp] via ExpService',
    recovery: 'Double-entry record in expTransactions; EXP never stripped on demotion',
  },
  {
    id: 'gateway-failover',
    number: '02',
    title: 'Multi-Provider AI Gateway & Queue Hold',
    summary: 'Three-tier gateway isolates vendor SDKs and recovers from transient outages.',
    permissions: 'Isolated DEMO vs PIPELINE provider pools · zero client API keys',
    aiRole: 'Adapters normalize Gemini, OpenAI, and Groq responses + usage',
    backendDecision: '3 retries per provider on 429/5xx/timeouts; fast-fail on 400/401/403',
    recovery: 'Holds job in WAITING_FOR_PROVIDER and auto-resumes via AIWorker',
  },
  {
    id: 'rbac-audit',
    number: '03',
    title: 'Dual-Role Isolation & Append-Only Audit',
    summary: 'Strict separation between gameplay roles, Admin governance, and AI Ops.',
    permissions: 'careerRole (JOB_SEEKER/EMPLOYEE/FOUNDER) × platformRole (ADMIN/AI_MANAGER)',
    aiRole: 'Zero access to user roles, PlatformConfig, or key vault mutations',
    backendDecision: 'AES-256-GCM key vault; Mongoose hooks block audit log updates/deletes',
    recovery: 'Every config or provider change requires a mandatory reason in auditLogs',
  },
  {
    id: 'warning-bankruptcy',
    number: '04',
    title: 'Warning Decay & Bankruptcy Protection',
    summary: 'Deterministic employment reviews and founder liquidation rules.',
    permissions: '1 active company per founder · max 20 employees · 1,000 CorpCoin once',
    aiRole: 'Generates daily business scenarios and review recommendations',
    backendDecision: '4 active warnings (30-day expiry) trigger review; health <= -1,000 liquidates',
    recovery: 'Founder reverts to JOB_SEEKER retaining 100% of personal EXP & history',
  },
];

const CAREER_LEVELS = [
  { level: 'Level 1', title: 'Intern', exp: '0 EXP', highlight: false },
  { level: 'Level 2', title: 'Junior', exp: '500 EXP', highlight: false },
  { level: 'Level 3', title: 'Junior+', exp: '1,200 EXP', highlight: false },
  { level: 'Level 4', title: 'Associate', exp: '2,000 EXP', highlight: false },
  { level: 'Level 5', title: 'Mid-Level', exp: '3,000 EXP', highlight: false },
  { level: 'Level 6', title: 'Mid+', exp: '4,500 EXP', highlight: false },
  { level: 'Level 7', title: 'Senior', exp: '6,500 EXP', highlight: false },
  { level: 'Level 8', title: 'Senior+', exp: '9,000 EXP', highlight: false },
  { level: 'Level 9 (Founder Unlock)', title: 'Lead Engineer', exp: '12,000 EXP', highlight: true },
  { level: 'Level 10 (Max)', title: 'Principal', exp: '16,000 EXP', highlight: false },
];

export function LandingPage(): ReactElement {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<DemoTab>('hiring');
  const [expandedBoundaryId, setExpandedBoundaryId] = useState<string>('exp-clamping');

  const domainsGridRef = useRef<HTMLDivElement>(null);
  const hierarchyCardRef = useRef<HTMLDivElement>(null);
  const levelRailFillRef = useRef<HTMLDivElement>(null);

  const getDashboardDestination = (): { path: string; label: string } => {
    if (!user) return { path: '/career', label: 'Open Career Hub' };
    if (user.platformRole === 'ADMIN') return { path: '/admin', label: 'Open Admin Console' };
    if (user.platformRole === 'AI_MANAGER') return { path: '/ai-ops', label: 'Open AI Operations' };
    if (user.careerRole === 'EMPLOYEE') return { path: '/workplace', label: 'Open Workplace Dashboard' };
    if (user.careerRole === 'FOUNDER') return { path: '/founder', label: 'Open Command HQ' };
    if (user.careerRole === 'NONE') return { path: '/profile/setup', label: 'Complete Profile Setup' };
    return { path: '/career', label: 'Open Career Hub' };
  };

  const primaryCta = getDashboardDestination();

  // Compositor-only scroll progress timeline for the 10-level career ladder
  useEffect(() => {
    const cardEl = hierarchyCardRef.current;
    const fillEl = levelRailFillRef.current;
    if (!cardEl || !fillEl || typeof window === 'undefined') return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      fillEl.style.transform = 'scaleX(1)';
      return;
    }

    let rafId = 0;
    const updateProgress = (): void => {
      rafId = 0;
      const rect = cardEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const progress = Math.min(1, Math.max(0.12, raw));
      fillEl.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const scheduleUpdate = (): void => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  // Gradient-border flashlight across Specialization cards (non-touch, reduced-motion safe)
  useEffect(() => {
    const gridEl = domainsGridRef.current;
    if (!gridEl || typeof window === 'undefined') return;

    const isCoarsePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isCoarsePointer || reduceMotion) return;

    let rafId = 0;
    let latestX = -9999;
    let latestY = -9999;
    let active = false;

    const cards = Array.from(gridEl.querySelectorAll<HTMLElement>('[data-flashlight-card]'));

    const paint = (): void => {
      rafId = 0;
      if (!active) {
        cards.forEach((card) => card.style.setProperty('--cv-flashlight-opacity', '0'));
        return;
      }
      const rects = cards.map((card) => card.getBoundingClientRect());
      cards.forEach((card, i) => {
        const rect = rects[i];
        if (!rect) return;
        const x = latestX - rect.left;
        const y = latestY - rect.top;
        const dx = Math.max(0, -x, x - rect.width);
        const dy = Math.max(0, -y, y - rect.height);
        const lit = Math.hypot(dx, dy) < 240;
        if (lit) {
          card.style.setProperty('--cv-flashlight-x', `${x.toFixed(1)}px`);
          card.style.setProperty('--cv-flashlight-y', `${y.toFixed(1)}px`);
          card.style.setProperty('--cv-flashlight-opacity', '1');
        } else {
          card.style.setProperty('--cv-flashlight-opacity', '0');
        }
      });
    };

    const onPointerMove = (e: PointerEvent): void => {
      latestX = e.clientX;
      latestY = e.clientY;
      active = true;
      if (!rafId) rafId = requestAnimationFrame(paint);
    };

    const clear = (): void => {
      active = false;
      if (!rafId) rafId = requestAnimationFrame(paint);
    };

    gridEl.addEventListener('pointermove', onPointerMove, { passive: true });
    gridEl.addEventListener('pointerleave', clear, { passive: true });
    window.addEventListener('blur', clear);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      gridEl.removeEventListener('pointermove', onPointerMove);
      gridEl.removeEventListener('pointerleave', clear);
      window.removeEventListener('blur', clear);
    };
  }, []);

  return (
    <div className={`${styles.landingContainer} ${styles.containerLines}`}>
      {/* Dynamic WebGL ASCII Simulation Field */}
      <div className={styles.asciiBackground}>
        <GradientASCII
          colors={
            theme === 'light'
              ? ['#ffffff', '#f0f4ff', '#e0e7ff', '#c7d2fe', '#818cf8', '#6366f1']
              : ['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']
          }
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={theme === 'light' ? 0.72 : 0.8}
          gradientOpacity={theme === 'light' ? 0.35 : 0.9}
          glyphOpacity={theme === 'light' ? 0.65 : 0.85}
          glow={theme === 'light' ? 0.12 : 0.2}
          lightMode={theme === 'light'}
        />
        <div className={styles.asciiOverlay} />
      </div>

      <div className={styles.gridBackground} aria-hidden="true" />

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroBadge}>
          <span>
            {user
              ? `${user.displayName || user.email} · Level ${user.level} ${user.careerRole}`
              : 'Deterministic Corporate Simulation Kernel v1.0'}
          </span>
        </div>

        <h1 className={styles.heroTitle}>
          Experience the Corporate Ladder Before Stepping Into It
        </h1>

        <p className={styles.heroSubtitle}>
          A deterministic, AI-orchestrated career simulation. Pass 8-stage ATS screening, execute
          daily sprint tasks on immutable ledgers, and unlock Founder Mode to operate an autonomous
          tech company.
        </p>

        <div className={styles.heroActions}>
          <Link to={primaryCta.path}>
            <Button
              variant="primary"
              size="md"
              leftIcon={<RocketIcon size={16} />}
            >
              {primaryCta.label}
            </Button>
          </Link>
          <Link to="/jobs">
            <Button
              variant="outline"
              size="md"
              leftIcon={<BriefcaseIcon size={16} />}
            >
              Explore Job Openings
            </Button>
          </Link>
        </div>
      </section>

      {/* Interactive Simulation Kernel Preview (Sample Workflow Proof) */}
      <div className={styles.kernelPreview}>
        <div className={`${styles.kernelFrame} ${styles.cornerSquares}`}>
          <span className={`${styles.cornerSquare} ${styles.cornerTL}`} aria-hidden="true" />
          <span className={`${styles.cornerSquare} ${styles.cornerTR}`} aria-hidden="true" />
          <span className={`${styles.cornerSquare} ${styles.cornerBL}`} aria-hidden="true" />
          <span className={`${styles.cornerSquare} ${styles.cornerBR}`} aria-hidden="true" />

          <div className={styles.kernelTopBar}>
            <div className={styles.windowControls}>
              <span className={styles.windowDot} />
              <span className={styles.windowDot} />
              <span className={styles.windowDot} />
            </div>
            <span className={styles.kernelPath}>sim://corpverse.core/sample-workflow</span>
            <div className={styles.kernelStatusPill}>
              <span>SAMPLE WORKFLOW</span>
            </div>
          </div>

          <div className={styles.kernelBody}>
            {/* Stage Selector Tabs */}
            <div className={styles.kernelTabs}>
              <button
                type="button"
                className={`${styles.kernelTabBtn} ${activeTab === 'hiring' ? styles.kernelTabBtnActive : ''}`}
                onClick={() => setActiveTab('hiring')}
              >
                <span className={styles.tabStepNumber}>01 HIRING</span>
                <span className={styles.tabStepLabel}>8-Stage ATS Pipeline</span>
              </button>
              <button
                type="button"
                className={`${styles.kernelTabBtn} ${activeTab === 'sprint' ? styles.kernelTabBtnActive : ''}`}
                onClick={() => setActiveTab('sprint')}
              >
                <span className={styles.tabStepNumber}>02 WORKPLACE</span>
                <span className={styles.tabStepLabel}>Daily Sprint & Review</span>
              </button>
              <button
                type="button"
                className={`${styles.kernelTabBtn} ${activeTab === 'founder' ? styles.kernelTabBtnActive : ''}`}
                onClick={() => setActiveTab('founder')}
              >
                <span className={styles.tabStepNumber}>03 FOUNDER</span>
                <span className={styles.tabStepLabel}>Autonomous Bot Fleet</span>
              </button>
            </div>

            {/* Interactive Viewport */}
            <div className={styles.kernelViewport}>
              {activeTab === 'hiring' && (
                <>
                  <div className={styles.viewportHeader}>
                    <div className={styles.viewportTitle}>
                      <ShieldCheckIcon size={16} color="var(--cv-brand-500)" />
                      <span>Stage 05: Technical Architecture Interview</span>
                    </div>
                    <span className={styles.viewportMeta}>
                      Application ID: app_8941f • Match: 94%
                    </span>
                  </div>

                  <div className={styles.viewportGrid}>
                    <div className={styles.viewportStatCard}>
                      <span className={styles.statCardLabel}>ATS Parsed Score</span>
                      <span className={styles.statCardValue}>94 / 100</span>
                    </div>
                    <div className={styles.viewportStatCard}>
                      <span className={styles.statCardLabel}>Active Round</span>
                      <span className={styles.statCardValue}>Question 2 of 3</span>
                    </div>
                    <div className={styles.viewportStatCard}>
                      <span className={styles.statCardLabel}>Salary Band (L4)</span>
                      <span className={styles.statCardValue}>$100k – $125k</span>
                    </div>
                  </div>

                  <div className={styles.transcriptBox}>
                    <div className={styles.transcriptRow}>
                      <span className={styles.transcriptSpeaker}>AI Bot</span>
                      <span className={styles.transcriptText}>
                        How would you prevent duplicate writes in an asynchronous job queue when
                        network timeouts occur between client and gateway?
                      </span>
                    </div>
                    <div className={styles.transcriptRow}>
                      <span className={styles.transcriptSpeaker} style={{ color: 'var(--cv-text-primary)' }}>
                        Candidate
                      </span>
                      <span className={styles.transcriptText}>
                        Attach a sparse unique idempotencyKey per job and claim work atomically with
                        MongoDB findOneAndUpdate and leased worker locks.
                      </span>
                    </div>
                    <div className={styles.transcriptRow}>
                      <span className={styles.transcriptSpeaker} style={{ color: 'var(--cv-status-success-text)' }}>
                        Evaluator
                      </span>
                      <span className={styles.transcriptText}>
                        Score: 92/100 • Evaluated on atomic queue claiming and idempotency. Recommendation: Advance to Final Review.
                      </span>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'sprint' && (
                <>
                  <div className={styles.viewportHeader}>
                    <div className={styles.viewportTitle}>
                      <ZapIcon size={16} color="var(--cv-brand-500)" />
                      <span>Sprint Task: Multi-Tenant Database Sharding</span>
                    </div>
                    <span className={styles.viewportMeta}>
                      Difficulty: HARD • Clamped Max: 100 EXP
                    </span>
                  </div>

                  <div className={styles.viewportGrid}>
                    <div className={styles.viewportStatCard}>
                      <span className={styles.statCardLabel}>Automated Test Suite</span>
                      <span className={styles.statCardValue} style={{ color: 'var(--cv-status-success-text)' }}>
                        14 / 14 Passed
                      </span>
                    </div>
                    <div className={styles.viewportStatCard}>
                      <span className={styles.statCardLabel}>Evaluator Score</span>
                      <span className={styles.statCardValue}>88 / 100 (Good)</span>
                    </div>
                    <div className={styles.viewportStatCard}>
                      <span className={styles.statCardLabel}>Awarded EXP</span>
                      <span className={styles.statCardValue}>+88 EXP</span>
                    </div>
                  </div>

                  <div className={styles.transcriptBox}>
                    <div className={styles.transcriptRow}>
                      <span className={styles.transcriptSpeaker}>Ledger</span>
                      <span className={styles.transcriptText}>
                        Immutable double-entry EXP transaction written to expTransactions: tx_991823a • Previous: 2,450 EXP • New: 2,538 EXP (Level 4 Associate).
                      </span>
                    </div>
                    <div className={styles.transcriptRow}>
                      <span className={styles.transcriptSpeaker} style={{ color: 'var(--cv-text-primary)' }}>
                        Code Quality
                      </span>
                      <span className={styles.transcriptText}>
                        Consistent partition key hashing algorithm applied. Connection pooling handles scale without socket exhaustion.
                      </span>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'founder' && (
                <>
                  <div className={styles.viewportHeader}>
                    <div className={styles.viewportTitle}>
                      <BotIcon size={16} color="var(--cv-brand-500)" />
                      <span>Executive Command HQ: Nexus Technologies Inc.</span>
                    </div>
                    <span className={styles.viewportMeta}>
                      Founder Level: 9 • Status: SOLVENT
                    </span>
                  </div>

                  <div className={styles.viewportGrid}>
                    <div className={styles.viewportStatCard}>
                      <span className={styles.statCardLabel}>Autonomous Bot Fleet</span>
                      <span className={styles.statCardValue}>3 Active Bots</span>
                    </div>
                    <div className={styles.viewportStatCard}>
                      <span className={styles.statCardLabel}>CorpCoin Treasury</span>
                      <span className={styles.statCardValue}>1,850 CC</span>
                    </div>
                    <div className={styles.viewportStatCard}>
                      <span className={styles.statCardLabel}>Roster Headcount</span>
                      <span className={styles.statCardValue}>12 / 20 Max</span>
                    </div>
                  </div>

                  <div className={styles.transcriptBox}>
                    <div className={styles.transcriptRow}>
                      <span className={styles.transcriptSpeaker}>Daily Scenario</span>
                      <span className={styles.transcriptText}>
                        Scenario: Upstream cloud provider announced 25% price increase. Executive decision: Deploy automated caching proxies to compress egress payloads by 40%.
                      </span>
                    </div>
                    <div className={styles.transcriptRow}>
                      <span className={styles.transcriptSpeaker} style={{ color: 'var(--cv-status-success-text)' }}>
                        Simulation P&amp;L
                      </span>
                      <span className={styles.transcriptText}>
                        Daily overhead reduced by 300 CC. Company health score: +850 (Well above bankruptcy threshold of -1,000).
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Verified Architecture Constants Row */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <span className={styles.metricValue}>3</span>
          <span className={styles.metricLabel}>V1 Engineering Tracks</span>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricValue}>10</span>
          <span className={styles.metricLabel}>Authoritative Seniority Levels</span>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricValue}>3 × 3</span>
          <span className={styles.metricLabel}>Provider Fallback Matrix</span>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricValue}>5 Max</span>
          <span className={styles.metricLabel}>Concurrent Job Applications</span>
        </div>
      </div>

      {/* 3-Pillar Numbered Career Lifecycle (Architectural Split Specification) */}
      <section className={styles.sectionWrapper} id="features">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>The Full Corporate Lifecycle</h2>
          <p className={styles.sectionSubtitle}>
            Bridging academic theory and corporate reality with deterministic consequence engines.
          </p>
        </div>

        <div className={styles.lifecycleGrid}>
          <article className={styles.lifecycleStep}>
            <div className={styles.lifecycleMetaRow}>
              <span className={styles.stepMarker}>01</span>
              <span className={styles.stepRoleTag}>JOB_SEEKER</span>
            </div>
            <h3 className={styles.journeyCardTitle}>Candidate &amp; ATS Pipeline</h3>
            <p className={styles.journeyCardDesc}>
              Pass through realistic 8-stage ATS screening, take dynamic AI chat interviews, receive
              actionable diagnostic feedback, and negotiate level-band salaries.
            </p>
            <ul className={styles.journeyFeatures}>
              <li className={styles.journeyFeatureItem}>
                <span className={styles.checkDot} />
                <span>Magic-byte verified GridFS resume ingestion (PDF/DOCX, 10 MB)</span>
              </li>
              <li className={styles.journeyFeatureItem}>
                <span className={styles.checkDot} />
                <span>Context-grounded multi-turn interview bot</span>
              </li>
              <li className={styles.journeyFeatureItem}>
                <span className={styles.checkDot} />
                <span>5 active applications max concurrency quota</span>
              </li>
            </ul>
          </article>

          <article className={styles.lifecycleStep}>
            <div className={styles.lifecycleMetaRow}>
              <span className={styles.stepMarker}>02</span>
              <span className={styles.stepRoleTag}>EMPLOYEE</span>
            </div>
            <h3 className={styles.journeyCardTitle}>Employee Daily Engineering</h3>
            <p className={styles.journeyCardDesc}>
              Tackle on-demand primary and bonus engineering challenges. AI Evaluator bots score
              solutions while backend formulas clamp EXP and enforce promotion rubrics.
            </p>
            <ul className={styles.journeyFeatures}>
              <li className={styles.journeyFeatureItem}>
                <span className={styles.checkDot} />
                <span>Difficulty mapping from Easy (30) to Hard (100 EXP)</span>
              </li>
              <li className={styles.journeyFeatureItem}>
                <span className={styles.checkDot} />
                <span>Authoritative double-entry EXP ledgers</span>
              </li>
              <li className={styles.journeyFeatureItem}>
                <span className={styles.checkDot} />
                <span>30-day warning decay &amp; employment review triggers</span>
              </li>
            </ul>
          </article>

          <article className={styles.lifecycleStep}>
            <div className={styles.lifecycleMetaRow}>
              <span className={styles.stepMarker}>03</span>
              <span className={styles.stepRoleTag}>FOUNDER</span>
            </div>
            <h3 className={styles.journeyCardTitle}>Founder Mode &amp; Autonomous Ops</h3>
            <p className={styles.journeyCardDesc}>
              Reach 12,000 EXP to unlock Founder Mode. Receive 1,000 starter CorpCoin once, purchase
              AI bot fleets, hire peers, and resolve daily business scenarios.
            </p>
            <ul className={styles.journeyFeatures}>
              <li className={styles.journeyFeatureItem}>
                <span className={styles.checkDot} />
                <span>Autonomous Hiring, Task, and Evaluation bots (250 CC each)</span>
              </li>
              <li className={styles.journeyFeatureItem}>
                <span className={styles.checkDot} />
                <span>Daily P&amp;L deterministic financial simulation</span>
              </li>
              <li className={styles.journeyFeatureItem}>
                <span className={styles.checkDot} />
                <span>Bankruptcy liquidation retaining 100% of personal EXP</span>
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* Authoritative System Boundaries (Operational Enterprise AI Disclosure Rows) */}
      <section className={styles.sectionWrapper} id="architecture" data-testid="operational-boundaries-section">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Authoritative System Boundaries</h2>
          <p className={styles.sectionSubtitle}>
            Where AI stops, how backend state is clamped, and how failures recover cleanly.
          </p>
        </div>

        <div className={styles.boundariesList}>
          {OPERATIONAL_BOUNDARIES.map((item) => {
            const isOpen = expandedBoundaryId === item.id;
            return (
              <div
                key={item.id}
                className={`${styles.boundaryRow} ${isOpen ? styles.boundaryRowOpen : ''}`}
              >
                <button
                  type="button"
                  className={styles.boundaryTrigger}
                  aria-expanded={isOpen}
                  aria-controls={`boundary-panel-${item.id}`}
                  onClick={() => setExpandedBoundaryId(isOpen ? '' : item.id)}
                  data-testid={`boundary-toggle-${item.id}`}
                >
                  <span className={styles.boundaryNumber}>{item.number}</span>
                  <span className={styles.boundaryHeadingGroup}>
                    <span className={styles.boundaryTitle}>{item.title}</span>
                    <span className={styles.boundarySummary}>{item.summary}</span>
                  </span>
                  <span
                    className={`${styles.boundaryChevron} ${isOpen ? styles.boundaryChevronOpen : ''}`}
                    aria-hidden="true"
                  >
                    <ChevronRightIcon size={16} />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`boundary-panel-${item.id}`}
                    className={styles.boundaryDetails}
                    data-testid={`boundary-panel-${item.id}`}
                  >
                    <div className={styles.boundarySpecCell}>
                      <span className={styles.boundarySpecLabel}>PERMISSIONS &amp; SCOPE</span>
                      <span className={styles.boundarySpecValue}>{item.permissions}</span>
                    </div>
                    <div className={styles.boundarySpecCell}>
                      <span className={styles.boundarySpecLabel}>ADVISORY AI ROLE</span>
                      <span className={styles.boundarySpecValue}>{item.aiRole}</span>
                    </div>
                    <div className={styles.boundarySpecCell}>
                      <span className={styles.boundarySpecLabel}>BACKEND AUTHORITY</span>
                      <span className={styles.boundarySpecValue}>{item.backendDecision}</span>
                    </div>
                    <div className={styles.boundarySpecCell}>
                      <span className={styles.boundarySpecLabel}>AUDIT &amp; RECOVERY</span>
                      <span className={styles.boundarySpecValue}>{item.recovery}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10-Level Hierarchy Section with Scroll Progress Timeline */}
      <section className={styles.sectionWrapper} id="roles">
        <div className={styles.hierarchyCard} ref={hierarchyCardRef}>
          <div className={styles.sectionHeader} style={{ marginBottom: 'var(--cv-space-4)' }}>
            <h2 className={styles.sectionTitle}>10 Seniority Levels to Mastery</h2>
            <p className={styles.sectionSubtitle}>
              EXP is permanent career equity. Demotion or bankruptcy never strips accumulated experience.
            </p>
          </div>

          <div className={styles.levelTimelineRail} aria-hidden="true">
            <div ref={levelRailFillRef} className={styles.levelTimelineFill} />
          </div>

          <div className={styles.levelsTrack}>
            {CAREER_LEVELS.map((lvl) => (
              <div
                key={lvl.level}
                className={`${styles.levelItem} ${lvl.highlight ? styles.levelHighlight : ''}`}
              >
                <span className={styles.levelNumber}>{lvl.level}</span>
                <span className={styles.levelTitle}>{lvl.title}</span>
                <span className={styles.levelExp}>{lvl.exp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations Section with Pointer Flashlight Border */}
      <section className={styles.sectionWrapper} id="economy">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Curated Engineering Disciplines</h2>
          <p className={styles.sectionSubtitle}>
            Select your focus and work on authentic distributed systems and infrastructure.
          </p>
        </div>

        <div className={styles.domainsGrid} ref={domainsGridRef}>
          <Link to="/jobs?domain=SOFTWARE_ENGINEERING" className={styles.domainCard} data-flashlight-card>
            <div className={styles.journeyIconBox}>
              <LaptopIcon size={20} />
            </div>
            <h3 className={styles.domainTitle}>Software Engineering</h3>
            <p className={styles.domainDesc}>
              Full-stack application development, distributed system design, API contracts, caching,
              and relational/document schema management.
            </p>
            <span className={styles.domainLink}>Explore Software Roles &rarr;</span>
          </Link>

          <Link to="/jobs?domain=CLOUD_ENGINEERING" className={styles.domainCard} data-flashlight-card>
            <div className={styles.journeyIconBox}>
              <CloudIcon size={20} />
            </div>
            <h3 className={styles.domainTitle}>Cloud Engineering</h3>
            <p className={styles.domainDesc}>
              Kubernetes cluster orchestration, Terraform infrastructure as code, CI/CD pipelines,
              and high-availability load balancing.
            </p>
            <span className={styles.domainLink}>Explore Cloud Roles &rarr;</span>
          </Link>

          <Link to="/jobs?domain=AI_ENGINEERING" className={styles.domainCard} data-flashlight-card>
            <div className={styles.journeyIconBox}>
              <BrainCircuitIcon size={20} />
            </div>
            <h3 className={styles.domainTitle}>AI Engineering</h3>
            <p className={styles.domainDesc}>
              LLM gateway routing, model latency optimization, RAG retrieval pipelines, and
              multi-provider fallback engineering.
            </p>
            <span className={styles.domainLink}>Explore AI Roles &rarr;</span>
          </Link>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className={styles.ctaBanner}>
        <h2 className={styles.ctaTitle}>Ready to Enter the Simulation?</h2>
        <p className={styles.ctaSubtitle}>
          Join CorpVerse today. Upload your resume, challenge the automated ATS, climb the
          corporate ladder, and build your own company.
        </p>
        <div style={{ display: 'flex', gap: 'var(--cv-space-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/register">
            <Button
              variant="primary"
              size="md"
              leftIcon={<RocketIcon size={16} />}
            >
              Create Account
            </Button>
          </Link>
          <Link to="/leaderboards">
            <Button
              variant="outline"
              size="md"
              leftIcon={<TrophyIcon size={16} />}
            >
              View Leaderboards
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
