import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { LandingPage } from '../pages/LandingPage';
import { AuthProvider } from '../store/AuthContext';
import { ThemeProvider } from '../store/ThemeContext';

describe('MarketingLayout Transparent Architectural Navbar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage?.clear?.();
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders floating glass capsule, section compass pills, and guest CTAs', () => {
    render(
      <MemoryRouter>
        <AuthProvider initialUser={null}>
          <ThemeProvider>
            <MarketingLayout>
              <LandingPage />
            </MarketingLayout>
          </ThemeProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByTestId('marketing-nav-capsule')).toBeInTheDocument();
    expect(screen.getByText('SIM·V1')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /landing sections/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /01.*lifecycle/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /02.*boundaries/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /03.*ladder/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Get Started' })).toBeInTheDocument();
  });

  it('renders Go to Workspace CTA when authenticated', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <ThemeProvider>
            <MarketingLayout>
              <div>content</div>
            </MarketingLayout>
          </ThemeProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('button', { name: /go to workspace/i })).toBeInTheDocument();
  });

  it('toggles theme attribute on the transparent header', () => {
    const { container } = render(
      <MemoryRouter>
        <AuthProvider>
          <ThemeProvider>
            <MarketingLayout>
              <div>content</div>
            </MarketingLayout>
          </ThemeProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    const header = container.querySelector('header');
    expect(header).toHaveAttribute('data-theme', 'dark');

    const toggleBtn = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(toggleBtn);
    expect(header).toHaveAttribute('data-theme', 'light');
  });

  it('updates data-scrolled state when window scrolls past threshold', async () => {
    const rafSpy = vi
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation((cb: FrameRequestCallback) => {
        cb(0);
        return 1;
      });

    const { container } = render(
      <MemoryRouter>
        <AuthProvider>
          <ThemeProvider>
            <MarketingLayout>
              <div>content</div>
            </MarketingLayout>
          </ThemeProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    const header = container.querySelector('header');
    expect(header).toHaveAttribute('data-scrolled', 'false');

    await act(async () => {
      Object.defineProperty(window, 'scrollY', { value: 120, writable: true, configurable: true });
      fireEvent.scroll(window);
    });

    expect(header).toHaveAttribute('data-scrolled', 'true');
    rafSpy.mockRestore();
  });

  it('scrolls smoothly to target section and updates active compass pill', () => {
    const scrollIntoViewMock = vi.fn();
    render(
      <MemoryRouter>
        <AuthProvider>
          <ThemeProvider>
            <MarketingLayout>
              <LandingPage />
            </MarketingLayout>
          </ThemeProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    const archSection = document.getElementById('architecture');
    expect(archSection).not.toBeNull();
    if (archSection) {
      archSection.scrollIntoView = scrollIntoViewMock;
    }

    const boundariesBtn = screen.getByRole('button', { name: /02.*boundaries/i });
    fireEvent.click(boundariesBtn);

    expect(scrollIntoViewMock).toHaveBeenCalledTimes(1);
    expect(boundariesBtn).toHaveAttribute('aria-current', 'location');
  });
});
