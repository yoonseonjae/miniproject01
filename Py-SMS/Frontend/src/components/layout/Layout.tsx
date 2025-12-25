import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import styles from './Layout.module.css';

interface LocalUser {
  name: string;
  role: string;
}

const STORAGE_KEY = 'myProjectUser';

export const Layout: React.FC = () => {
  const location = useLocation();
  const [user, setUser] = useState<LocalUser | null>(null);
  const [compact, setCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return;
    }
    try {
      const parsed = JSON.parse(stored) as LocalUser;
      setUser(parsed);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    setUser(null);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className={`${styles.layout} ${compact ? styles.compact : ''}`}>
      <Sidebar
        compact={compact}
        mobileOpen={mobileOpen}
        onToggleCompact={() => setCompact((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className={styles.main}>
        <Header
          user={user}
          onLogout={handleLogout}
          onMenuToggle={() => setMobileOpen((prev) => !prev)}
        />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
      {mobileOpen && <div className={styles.overlay} onClick={() => setMobileOpen(false)} />}
    </div>
  );
};
