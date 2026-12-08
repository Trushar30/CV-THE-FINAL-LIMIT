import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import {
  ThinkingIndicator,
  EmptyState,
  EmptyTasksIllustration,
  EmptyNotificationsIllustration,
  EmptyJobsIllustration,
  EmptyCompaniesIllustration,
  Skeleton,
} from '../components/ui';
import { LandingPage } from '../pages/LandingPage';
import { Topbar } from '../components/layout/Topbar';
import { AuthProvider } from '../store/AuthContext';
import { ThemeProvider } from '../store/ThemeContext';

describe('MengTo/Skills Uplift Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('ThinkingIndicator (thinking-orbs pattern)', () => {
    it('renders accessible canvas with semantic state and tuned sizes', () => {
      const { rerender } = render(<ThinkingIndicator state="solving" size={20} />);
      const canvas = screen.getByRole('img', { name: /evaluating solution/i });
      expect(canvas).toHaveAttribute('data-thinking-state', 'solving');
      expect(canvas).toHaveAttribute('data-thinking-size', '20');
      expect(canvas).toHaveStyle({ width: '20px', height: '20px' });

      rerender(<ThinkingIndicator state="composing" size={64} />);
      const large = screen.getByRole('img', { name: /composing response/i });
      expect(large).toHaveAttribute('data-thinking-state', 'composing');
      expect(large).toHaveAttribute('data-thinking-size', '64');
      expect(large).toHaveStyle({ width: '64px', height: '64px' });
    });

    it('omits img role when aria-hidden is true for adjacent live status text', () => {
      const { container } = render(
        <div role="status" aria-live="polite">
          <ThinkingIndicator state="searching" size={20} aria-hidden="true" />
          <span>Searching repository...</span>
        </div>
      );
      const canvas = container.querySelector('canvas');
      expect(canvas).toHaveAttribute('aria-hidden', 'true');
      expect(canvas).not.toHaveAttribute('role');
    });
  });

  describe('Line-Interior Architectural Illustrations', () => {
    it('renders all 4 empty state illustrations cleanly inside EmptyState', () => {
      const { rerender, container } = render(
        <EmptyState illustration={<EmptyTasksIllustration />} title="No Tasks" />
      );
      expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');

      rerender(<EmptyState illustration={<EmptyNotificationsIllustration />} title="No Alerts" />);
      expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');

      rerender(<EmptyState illustration={<EmptyJobsIllustration />} title="No Jobs" />);
      expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');

      rerender(<EmptyState illustration={<EmptyCompaniesIllustration />} title="No Companies" />);
      expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('Offscreen Animation Pause (optimize-web-animations)', () => {
    it('toggles is-offscreen class on Skeleton via IntersectionObserver', () => {
      let observerCallback: ((entries: IntersectionObserverEntry[]) => void) | null = null;
      const observeMock = vi.fn();
      const disconnectMock = vi.fn();

      vi.stubGlobal(
        'IntersectionObserver',
        class {
          constructor(cb: (entries: IntersectionObserverEntry[]) => void) {
            observerCallback = cb;
          }
          observe = observeMock;
          disconnect = disconnectMock;
          unobserve = vi.fn();
        }
      );

      render(<Skeleton width={160} height={24} />);
      const skeleton = screen.getByRole('status');
      expect(observeMock).toHaveBeenCalledWith(skeleton);
      expect(skeleton.classList.contains('is-offscreen')).toBe(false);

      act(() => {
        observerCallback?.([{ isIntersecting: false } as IntersectionObserverEntry]);
      });
      expect(skeleton.classList.contains('is-offscreen')).toBe(true);

      act(() => {
        observerCallback?.([{ isIntersecting: true } as IntersectionObserverEntry]);
      });
      expect(skeleton.classList.contains('is-offscreen')).toBe(false);

      vi.unstubAllGlobals();
    });
  });

  describe('Topbar Anti-Slop Cleanup', () => {
    it('does not display fake static AI Gateway Connected status pill', () => {
      render(
        <MemoryRouter>
          <AuthProvider>
            <ThemeProvider>
              <Topbar onToggleMobileMenu={vi.fn()} title="Workspace" />
            </ThemeProvider>
          </AuthProvider>
        </MemoryRouter>
      );
      expect(screen.queryByText(/AI Gateway Connected/i)).not.toBeInTheDocument();
      expect(screen.getByText('Workspace')).toBeInTheDocument();
    });
  });

  describe('LandingPage Operational Enterprise AI & Architecture Proof', () => {
    it('renders sample workflow proof without Redis claim and toggles operational boundaries', () => {
      render(
        <MemoryRouter>
          <AuthProvider>
            <ThemeProvider>
              <LandingPage />
            </ThemeProvider>
          </AuthProvider>
        </MemoryRouter>
      );

      expect(screen.queryByText(/Redis/i)).not.toBeInTheDocument();
      expect(screen.getByText(/SAMPLE WORKFLOW/i)).toBeInTheDocument();

      // First boundary open by default
      const expToggle = screen.getByTestId('boundary-toggle-exp-clamping');
      expect(expToggle).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByTestId('boundary-panel-exp-clamping')).toBeInTheDocument();

      // Expand second boundary
      const gatewayToggle = screen.getByTestId('boundary-toggle-gateway-failover');
      fireEvent.click(gatewayToggle);
      expect(gatewayToggle).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByTestId('boundary-panel-gateway-failover')).toBeInTheDocument();
      expect(expToggle).toHaveAttribute('aria-expanded', 'false');
    });
  });
});
