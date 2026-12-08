import type { ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/AuthContext';
import { useTheme } from '../../store/ThemeContext';
import { Button } from '../ui/Button/Button';
import { MenuIcon, ZapIcon, CoinIcon, SunIcon, MoonIcon } from '../ui/Icon';
import { NotificationBell } from '../notifications/NotificationBell';
import { AnimatedNumber } from '../ui/Motion/AnimatedNumber';
import styles from './Topbar.module.css';

export interface TopbarProps {
  onToggleMobileMenu: () => void;
  title?: string;
}

export function Topbar({
  onToggleMobileMenu,
  title = 'CorpVerse Simulation Platform',
}: TopbarProps): ReactElement {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <header className={styles.topbar}>
      <div className={styles.leftArea}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={onToggleMobileMenu}
          aria-label="Open navigation menu"
        >
          <MenuIcon size={18} />
        </button>
        <div className={styles.titleArea}>
          <span className={styles.pageTitle}>{title}</span>
        </div>
      </div>

      <div className={styles.rightArea}>
        {/* Economic Balance Indicators */}
        {user && (
          <div className={styles.balancePills}>
            <div className={`${styles.pill} ${styles.pillExp}`} title="Total EXP">
              <ZapIcon size={13} color="var(--cv-violet-400)" />
              <span>L{user.level ?? 1}</span>
              <span>•</span>
              <span>
                <AnimatedNumber value={user.totalExpCached ?? 0} /> EXP
              </span>
            </div>
            <div className={`${styles.pill} ${styles.pillCoin}`} title="CorpCoin Balance">
              <CoinIcon size={13} color="var(--cv-gold-400)" />
              <span>
                <AnimatedNumber value={user.corpCoinBalanceCached ?? 0} /> CC
              </span>
            </div>
          </div>
        )}

        {/* Notifications Bell */}
        {isAuthenticated && <NotificationBell />}

        {/* Theme Toggle Button */}
        <button
          type="button"
          className={styles.iconBtn}
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
        </button>

        {/* Auth Action */}
        <Button
          variant={isAuthenticated ? 'outline' : 'primary'}
          size="sm"
          onClick={() => {
            if (isAuthenticated) {
              void logout();
            } else {
              navigate('/login');
            }
          }}
        >
          {isAuthenticated ? 'Sign Out' : 'Sign In'}
        </Button>
      </div>
    </header>
  );
}

export default Topbar;
