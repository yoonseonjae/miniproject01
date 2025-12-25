import React, { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Icon, IconName } from '../common/Icon';
import styles from './Sidebar.module.css';

interface MenuItem {
  label: string;
  path: string;
  icon: IconName;
  children?: MenuItem[];
}

interface SidebarProps {
  compact: boolean;
  mobileOpen: boolean;
  onToggleCompact: () => void;
  onCloseMobile: () => void;
}

const menuItems: MenuItem[] = [
  { label: '대시보드', path: '/', icon: 'dashboard' },
  {
    label: '성적관리',
    path: '/grades',
    icon: 'grades',
    children: [
      { label: '성적관리 홈', path: '/grades', icon: 'grades' },
      { label: '성적등록/편집', path: '/grades/entry', icon: 'grades' },
      { label: '수업 별 성적', path: '/grades/by-class', icon: 'grades' },
      { label: '학생 별 성적', path: '/grades/by-student', icon: 'grades' },
    ],
  },
  {
    label: '수업관리',
    path: '/classes',
    icon: 'classes',
    children: [
      { label: '수업관리 홈', path: '/classes', icon: 'classes' },
      { label: '수업등록/편집', path: '/classes/manage', icon: 'classes' },
      { label: '시간표 관리', path: '/classes/schedule', icon: 'calendar' },
      { label: '과제등록/편집', path: '/classes/assignments', icon: 'megaphone' },
    ],
  },
  {
    label: '학생관리',
    path: '/students',
    icon: 'students',
    children: [
      { label: '학생관리 홈', path: '/students', icon: 'students' },
      { label: '기본정보', path: '/students/info', icon: 'students' },
      { label: '출결관리', path: '/students/attendance', icon: 'check' },
      { label: '성적', path: '/students/grades', icon: 'grades' },
      { label: '과제', path: '/students/assignments', icon: 'megaphone' },
      { label: '상담', path: '/students/counsel', icon: 'messages' },
    ],
  },
  { label: '메시지/알림', path: '/messages', icon: 'messages' },
];

const quickCourses = [
  { code: '2025OHY20035', title: '융합정보분석과', term: '2025년 2학기' },
  { code: '2025OHY22481', title: '통계학', term: '2025년 2학기' },
  { code: '2025OHY22498', title: '로봇프로그래밍', term: '2025년 2학기' },
];

const findActiveMenu = (pathname: string): MenuItem | null => {
  for (const item of menuItems) {
    if (!item.children) {
      continue;
    }
    if (pathname === item.path || pathname.startsWith(`${item.path}/`)) {
      return item;
    }
    if (item.children.some((child) => pathname === child.path)) {
      return item;
    }
  }
  return null;
};

export const Sidebar: React.FC<SidebarProps> = ({
  compact,
  mobileOpen,
  onToggleCompact,
  onCloseMobile,
}) => {
  const location = useLocation();
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuItem | null>(null);
  const activeFromRoute = useMemo(() => findActiveMenu(location.pathname), [location.pathname]);

  useEffect(() => {
    if (activeFromRoute) {
      setActiveMenu(activeFromRoute);
    }
  }, [activeFromRoute]);

  const handleMenuToggle = (item: MenuItem) => {
    if (!item.children) {
      return;
    }
    setActiveMenu((prev) => (prev?.label === item.label ? null : item));
  };

  const renderMenuItem = (item: MenuItem) => {
    const hasChildren = item.children && item.children.length > 0;
    const isActive =
      location.pathname === item.path ||
      location.pathname.startsWith(`${item.path}/`) ||
      activeMenu?.label === item.label;

    return (
      <li key={item.path} className={styles.menuItem}>
        {hasChildren ? (
          <button
            className={`${styles.menuButton} ${isActive ? styles.activeButton : ''}`}
            onClick={() => handleMenuToggle(item)}
            aria-expanded={activeMenu?.label === item.label}
            title={compact ? item.label : undefined}
          >
            <span className={styles.icon}>
              <Icon name={item.icon} />
            </span>
            {!compact && <span className={styles.label}>{item.label}</span>}
            <span className={styles.chevron}>›</span>
          </button>
        ) : (
          <NavLink
            to={item.path}
            end
            className={({ isActive }) => `${styles.menuLink} ${isActive ? styles.active : ''}`}
            title={compact ? item.label : undefined}
            onClick={onCloseMobile}
          >
            <span className={styles.icon}>
              <Icon name={item.icon} />
            </span>
            {!compact && <span className={styles.label}>{item.label}</span>}
          </NavLink>
        )}
      </li>
    );
  };

  return (
    <aside
      className={`${styles.sidebar} ${compact ? styles.compact : ''} ${
        mobileOpen ? styles.mobileOpen : ''
      }`}
    >
      <div className={styles.top}>
        <div className={styles.logoArea}>
          <div className={styles.logoBadge}>
            <Icon name="spark" />
          </div>
          {!compact && (
            <div className={styles.logoText}>
              <strong>MY PROJECT 01</strong>
              <span>학생관리 플랫폼</span>
            </div>
          )}
        </div>
        <button className={styles.closeButton} onClick={onCloseMobile} aria-label="메뉴 닫기">
          ×
        </button>
      </div>

      <div className={styles.menuHeader}>
        {!compact && <span>목차</span>}
        <button className={styles.compactToggle} onClick={onToggleCompact} type="button">
          {compact ? '확장' : '축소'}
        </button>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.menu}>{menuItems.map(renderMenuItem)}</ul>
      </nav>

      {activeMenu?.children && (
        <div className={styles.submenuPanel}>
          <div className={styles.submenuHeader}>
            <div>
              <span>세부목차</span>
              <strong>{activeMenu.label}</strong>
            </div>
            <button type="button" onClick={() => setActiveMenu(null)} aria-label="세부목차 닫기">
              ×
            </button>
          </div>
          <ul className={styles.submenuList}>
            {activeMenu.children.map((child) => (
              <li key={child.path}>
                <NavLink
                  to={child.path}
                  className={({ isActive }) =>
                    `${styles.submenuLink} ${isActive ? styles.active : ''}`
                  }
                  onClick={onCloseMobile}
                >
                  {child.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.quickArea}>
        <button
          className={styles.quickToggle}
          type="button"
          onClick={() => setPanelOpen((prev) => !prev)}
        >
          과목 패널
        </button>
        {panelOpen && (
          <div className={styles.quickPanel}>
            <div className={styles.quickHeader}>
              <span>과목</span>
              <button onClick={() => setPanelOpen(false)} aria-label="패널 닫기">
                ×
              </button>
            </div>
            <div className={styles.quickList}>
              {quickCourses.map((course) => (
                <button key={course.code} className={styles.quickItem} type="button">
                  <span className={styles.quickTitle}>{course.title}</span>
                  <span className={styles.quickMeta}>{course.term}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
