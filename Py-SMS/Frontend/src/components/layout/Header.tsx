import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../common';
import styles from './Header.module.css';

interface HeaderProps {
  user: { name: string; role: string } | null;
  onMenuToggle: () => void;
  onLogout: () => void;
}

type ThemeMode = 'light' | 'dark';
type AccentTone = 'ember' | 'sage' | 'navy' | 'plum' | 'ochre';

const THEME_KEY = 'myProjectTheme';
const ACCENT_KEY = 'myProjectAccent';

const themeOptions: { value: ThemeMode; label: string; icon: 'sun' | 'moon' }[] = [
  { value: 'light', label: '라이트', icon: 'sun' },
  { value: 'dark', label: '다크', icon: 'moon' },
];

const accentOptions: { value: AccentTone; label: string; color: string }[] = [
  { value: 'ember', label: 'Ember', color: '#e0553e' },
  { value: 'sage', label: 'Sage', color: '#3b7c6b' },
  { value: 'navy', label: 'Navy', color: '#2b3d63' },
  { value: 'plum', label: 'Plum', color: '#6b3b5c' },
  { value: 'ochre', label: 'Ochre', color: '#b57b2a' },
];

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') {
    return 'light';
  }
  const stored = window.localStorage.getItem(THEME_KEY);
  return stored === 'dark' ? 'dark' : 'light';
};

const getInitialAccent = (): AccentTone => {
  if (typeof window === 'undefined') {
    return 'ember';
  }
  const stored = window.localStorage.getItem(ACCENT_KEY) as AccentTone | null;
  return stored && accentOptions.some((option) => option.value === stored) ? stored : 'ember';
};

export const Header: React.FC<HeaderProps> = ({ user, onMenuToggle, onLogout }) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [accent, setAccent] = useState<AccentTone>(getInitialAccent);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-accent', accent);
    window.localStorage.setItem(THEME_KEY, theme);
    window.localStorage.setItem(ACCENT_KEY, accent);
  }, [theme, accent]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuRef.current?.contains(target) || themeRef.current?.contains(target)) {
        return;
      }
      setMenuOpen(false);
      setThemeOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const todayLabel = new Date().toLocaleDateString('en-GB');
  const displayName = user?.name ?? '방문자';

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menuButton} onClick={onMenuToggle} aria-label="메뉴 열기">
          ≡
        </button>
        <div className={styles.brand}>
          <span className={styles.programName}>MY PROJECT 01</span>
          <span className={styles.date}>오늘 날짜 {todayLabel}</span>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.themeControl} ref={themeRef}>
          <button
            type="button"
            className={styles.themeButton}
            onClick={() => {
              setThemeOpen((prev) => !prev);
              setMenuOpen(false);
            }}
            aria-label="테마 변경"
          >
            <Icon name="palette" />
          </button>
          {themeOpen && (
            <div className={styles.themeMenu}>
              <div className={styles.themeSection}>
                <span className={styles.themeTitle}>모드</span>
                <div className={styles.themeOptions}>
                  {themeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`${styles.themeOption} ${
                        theme === option.value ? styles.themeOptionActive : ''
                      }`}
                      onClick={() => setTheme(option.value)}
                    >
                      <Icon name={option.icon} />
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className={styles.themeSection}>
                <span className={styles.themeTitle}>메인 컬러</span>
                <div className={styles.swatches}>
                  {accentOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`${styles.swatch} ${
                        accent === option.value ? styles.swatchActive : ''
                      }`}
                      style={{ backgroundColor: option.color }}
                      onClick={() => setAccent(option.value)}
                      aria-label={`${option.label} 컬러`}
                      title={option.label}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className={styles.welcome}>
          <span className={styles.welcomeLabel}>환영합니다</span>
          <strong className={styles.userName}>{displayName}</strong>
          {user && <span className={styles.userRole}>{user.role}</span>}
        </div>
        <div className={styles.profile} ref={menuRef}>
          <button
            type="button"
            className={styles.profileButton}
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setThemeOpen(false);
            }}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <span className={styles.profileDot} />
            <Icon name="user" />
          </button>
          {menuOpen && (
            <div className={styles.menu}>
              <div className={styles.menuHeader}>
                <span>{displayName}</span>
                <span className={styles.menuSub}>{user ? user.role : '비로그인'}</span>
              </div>
              <div className={styles.menuGroup}>
                {user ? (
                  <>
                    <Link to="/" className={styles.menuItem} onClick={() => setMenuOpen(false)}>
                      대시보드
                    </Link>
                    <Link to="/profile" className={styles.menuItem} onClick={() => setMenuOpen(false)}>
                      프로필설정
                    </Link>
                    <Link to="/messages" className={styles.menuItem} onClick={() => setMenuOpen(false)}>
                      메시지
                    </Link>
                    <button
                      type="button"
                      className={styles.menuAction}
                      onClick={() => {
                        setMenuOpen(false);
                        onLogout();
                        navigate('/login');
                      }}
                    >
                      로그아웃
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/register" className={styles.menuItem} onClick={() => setMenuOpen(false)}>
                      회원가입
                    </Link>
                    <button
                      type="button"
                      className={styles.menuAction}
                      onClick={() => navigate('/login')}
                    >
                      로그인
                    </button>
                    <Link to="/help" className={styles.menuItem} onClick={() => setMenuOpen(false)}>
                      Help
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
