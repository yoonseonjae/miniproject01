import React from 'react';

export type IconName =
  | 'dashboard'
  | 'grades'
  | 'classes'
  | 'students'
  | 'messages'
  | 'spark'
  | 'palette'
  | 'sun'
  | 'moon'
  | 'user'
  | 'check'
  | 'calendar'
  | 'megaphone';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

const iconMap: Record<IconName, React.ReactNode> = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.4" />
      <rect x="14" y="3" width="7" height="7" rx="1.4" />
      <rect x="3" y="14" width="7" height="7" rx="1.4" />
      <rect x="14" y="14" width="7" height="7" rx="1.4" />
    </>
  ),
  grades: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M8.5 12.5 6 21l6-3 6 3-2.5-8.5" />
    </>
  ),
  classes: (
    <>
      <path d="M4 5h7a3 3 0 0 1 3 3v11a3 3 0 0 0-3-3H4z" />
      <path d="M20 5h-7a3 3 0 0 0-3 3v11a3 3 0 0 1 3-3h7z" />
    </>
  ),
  students: (
    <>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="10" r="3" />
      <path d="M2 20c0-3.2 3-5 6-5" />
      <path d="M12 20c0-3.2 3-5 6-5" />
    </>
  ),
  messages: (
    <path d="M5 5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
  ),
  spark: (
    <>
      <path d="M5 6h6v6H5z" />
      <path d="M13 12h6v6h-6z" />
      <path d="M13 6h6v4h-6z" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 0 0-1 18 2 2 0 0 0 2-2 1.5 1.5 0 0 1 1.5-1.5h1.2a5.3 5.3 0 0 0 0-10.5H14" />
      <circle cx="8" cy="9" r="1" />
      <circle cx="11" cy="6.5" r="1" />
      <circle cx="14.5" cy="7.5" r="1" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M2 12h3M19 12h3M4.9 19.1l2.2-2.2M16.9 7.1l2.2-2.2" />
    </>
  ),
  moon: <path d="M20 13a7 7 0 1 1-9-9 7.5 7.5 0 0 0 9 9z" />,
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3 11v2l10 3V8L3 11z" />
      <path d="M13 8h6v8h-6z" />
      <path d="M7 16 8.5 20H11" />
    </>
  ),
};

export const Icon: React.FC<IconProps> = ({ name, size = 20, className }) => {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {iconMap[name]}
    </svg>
  );
};
