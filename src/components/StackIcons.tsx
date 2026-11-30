import type { SVGProps } from 'react';

export type StackIconId =
  | 'python'
  | 'streamlit'
  | 'pandas'
  | 'r'
  | 'rmarkdown'
  | 'openmeteo'
  | 'googletrends'
  | 'github'
  | 'sqlite'
  | 'dbbrowser'
  | 'aistudio'
  | 'fabric'
  | 'powerbi'
  | 'dax'
  | 'binance'
  | 'pyspark'
  | 'sql'
  | 'typescript'
  | 'htmlcss'
  | 'react'
  | 'nodejs'
  | 'git'
  | 'linux'
  | 'api'
  | 'scikitlearn'
  | 'javascript';

export interface StackBadgeItem {
  icon: StackIconId;
  label: string;
}

function IconSvg({
  id,
  className = 'h-4 w-4 shrink-0',
}: {
  id: StackIconId;
  className?: string;
}) {
  const baseProps: SVGProps<SVGSVGElement> = {
    viewBox: '0 0 24 24',
    width: 16,
    height: 16,
    fill: 'none',
    'aria-hidden': true,
    className,
  };

  switch (id) {
    case 'python':
      return (
        <svg {...baseProps}>
          <path
            d="M11.9 3C7.9 3 8.2 4.7 8.2 4.7l.01 1.8h3.8v.6H6.7S4 6.8 4 10.8s2.3 3.9 2.3 3.9h1.4v-1.9s-.08-2.3 2.3-2.3h3.9s2.2.04 2.2-2.1V5.2S16.4 3 11.9 3Zm-2.1 1.3a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21c4 0 3.7-1.7 3.7-1.7l-.01-1.8h-3.8v-.6h5.3s2.7.3 2.7-3.7-2.3-3.9-2.3-3.9h-1.4v1.9s.08 2.3-2.3 2.3h-3.9s-2.2-.04-2.2 2.1v3.2S7.6 21 12.1 21Zm2.1-1.3a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#E0A526"
          />
        </svg>
      );

    case 'streamlit':
      return (
        <svg {...baseProps}>
          <path
            d="M12 4.5 16.5 12 21 8.5 18.8 18H5.2L3 8.5 7.5 12 12 4.5Z"
            fill="#FF4B4B"
          />
          <path
            d="M12 4.5 14.8 13.5 12 18 9.2 13.5 12 4.5Z"
            fill="#C72C41"
            opacity="0.45"
          />
        </svg>
      );

    case 'pandas':
      return (
        <svg {...baseProps}>
          <rect x="6" y="3" width="2.6" height="6.2" rx="0.6" fill="#3B4F8C" />
          <rect x="6" y="10.8" width="2.6" height="2.6" rx="0.6" fill="#E70488" />
          <rect x="6" y="15" width="2.6" height="6" rx="0.6" fill="#3B4F8C" />
          <rect x="10.7" y="6" width="2.6" height="15" rx="0.6" fill="#3B4F8C" />
          <rect x="15.4" y="3" width="2.6" height="6" rx="0.6" fill="#3B4F8C" />
          <rect x="15.4" y="10.6" width="2.6" height="2.6" rx="0.6" fill="#FFCA00" />
          <rect x="15.4" y="14.8" width="2.6" height="6.2" rx="0.6" fill="#3B4F8C" />
        </svg>
      );

    case 'r':
      return (
        <svg {...baseProps}>
          <ellipse
            cx="11.2"
            cy="11.5"
            rx="8.2"
            ry="5.8"
            stroke="#8FA3B8"
            strokeWidth="2.1"
          />
          <path
            d="M11 8.4h4.2c1.6 0 2.8.9 2.8 2.4 0 1.2-.8 2-1.9 2.3l2.3 3.9h-2.5l-2-3.6h-1.3V17H11V8.4Zm1.6 1.7v2h2.2c.8 0 1.3-.4 1.3-1s-.5-1-1.3-1h-2.2Z"
            fill="#276DC3"
          />
        </svg>
      );

    case 'rmarkdown':
      return (
        <svg {...baseProps}>
          <path
            d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z"
            stroke="#276DC3"
            strokeWidth="1.8"
            fill="#276DC3"
            fillOpacity="0.14"
          />
          <path
            d="M7.5 14.5v-5h1.6l1.7 2.5 1.7-2.5h1.6v5h-1.5v-2.7l-1.8 2.4-1.8-2.4v2.7H7.5Zm8.4-5h1.5v3.2l1.2-1.1.9.9-2.8 2.5-2.8-2.5.9-.9 1.1 1.1V9.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'openmeteo':
      return (
        <svg {...baseProps}>
          <circle cx="9.2" cy="9.2" r="3.4" fill="#DDA148" />
          <path
            d="M7.8 18.5h9.1a3.1 3.1 0 0 0 .3-6.18 4.4 4.4 0 0 0-8.4-1.15A3.4 3.4 0 0 0 7.8 18.5Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'googletrends':
      return (
        <svg {...baseProps}>
          <path
            d="M3.5 16.5 9 11l3.6 3.5L20 7"
            stroke="#4285F4"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.8 7H20v4.2"
            stroke="#34A853"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="11" r="1.5" fill="#EA4335" />
          <circle cx="12.6" cy="14.5" r="1.5" fill="#FBBC05" />
        </svg>
      );

    case 'github':
      return (
        <svg {...baseProps}>
          <path
            d="M12 2.8a9.2 9.2 0 0 0-2.9 17.93c.46.08.63-.2.63-.44v-1.6c-2.56.56-3.1-1.08-3.1-1.08-.42-1.06-1.02-1.35-1.02-1.35-.84-.57.06-.56.06-.56.92.07 1.41.95 1.41.95.82 1.4 2.15 1 2.68.76.08-.6.32-1 .58-1.23-2.05-.23-4.2-1.02-4.2-4.56 0-1.01.36-1.83.95-2.48-.1-.23-.41-1.17.09-2.44 0 0 .78-.25 2.54.95a8.8 8.8 0 0 1 4.62 0c1.76-1.2 2.54-.95 2.54-.95.5 1.27.19 2.21.09 2.44.59.65.95 1.47.95 2.48 0 3.55-2.16 4.33-4.21 4.55.33.29.62.85.62 1.72v2.55c0 .25.17.53.64.44A9.2 9.2 0 0 0 12 2.8Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'sqlite':
      return (
        <svg {...baseProps}>
          <rect
            x="4"
            y="3.2"
            width="16"
            height="17.6"
            rx="2.6"
            stroke="#0F80CC"
            strokeWidth="1.7"
            fill="#0F80CC"
            fillOpacity="0.12"
          />
          <path
            d="M8.4 16.8c.5-4.3 2.5-8.2 6.8-10.6-1.6 3.2-2.6 5.6-2.9 8.7l2.5-.6-4 3.5-2.4-1Z"
            fill="#0F80CC"
          />
        </svg>
      );

    case 'dbbrowser':
      return (
        <svg {...baseProps}>
          <ellipse
            cx="12"
            cy="6.5"
            rx="7"
            ry="2.6"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M5 6.5v11c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-11"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'aistudio':
      return (
        <svg {...baseProps}>
          <path
            d="M12 3.2c.6 4.3 4.5 8.2 8.8 8.8-4.3.6-8.2 4.5-8.8 8.8-.6-4.3-4.5-8.2-8.8-8.8 4.3-.6 8.2-4.5 8.8-8.8Z"
            fill="#4285F4"
          />
        </svg>
      );

    case 'fabric':
      return (
        <svg {...baseProps}>
          <path
            d="M5 17.8 8.2 6.2a2.5 2.5 0 0 1 2.4-1.8h8.1a1.3 1.3 0 0 1 1.2 1.7l-1.5 4.7a2.4 2.4 0 0 1-2.3 1.7H9.6L8 18.2a1.6 1.6 0 0 1-3-.4Z"
            fill="#117865"
          />
          <path
            d="M8.8 12.5h6.7l-1.1 3.7a2.2 2.2 0 0 1-2.1 1.6H7.4l1.4-5.3Z"
            fill="#2AA08B"
          />
        </svg>
      );

    case 'powerbi':
      return (
        <svg {...baseProps}>
          <rect x="4.5" y="13.5" width="3.5" height="6.8" rx="0.9" fill="#E8B323" />
          <rect x="10.2" y="9" width="3.5" height="11.3" rx="0.9" fill="#F2C811" />
          <rect x="16" y="4.2" width="3.5" height="16.1" rx="0.9" fill="#D49A1A" />
        </svg>
      );

    case 'dax':
      return (
        <svg {...baseProps}>
          <path
            d="M6.2 5.5h11.6v2.1h-8l4.9 4.4-4.9 4.4h8v2.1H6.2v-1.7l5.5-4.8-5.5-4.8V5.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'binance':
      return (
        <svg {...baseProps}>
          <path
            d="m12 3.4 3.4 3.4-1.7 1.7L12 6.8l-1.7 1.7-1.7-1.7L12 3.4Zm0 17.2-3.4-3.4 1.7-1.7 1.7 1.7 1.7-1.7 1.7 1.7-3.4 3.4ZM5.1 10.3l1.7 1.7-1.7 1.7-1.7-1.7 1.7-1.7Zm13.8 0 1.7 1.7-1.7 1.7-1.7-1.7 1.7-1.7ZM12 9.8l2.2 2.2-2.2 2.2L9.8 12 12 9.8Z"
            fill="#F0B90B"
          />
        </svg>
      );

    case 'pyspark':
      return (
        <svg {...baseProps}>
          <path
            d="m12.8 3.2 2.1 5.6 5.9.5-4.5 3.8 1.4 5.8-4.9-3.1-5 3.1 1.4-5.8-4.5-3.8 5.9-.5 2.2-5.6Z"
            fill="#E25A1C"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg {...baseProps}>
          <ellipse
            cx="12"
            cy="6.5"
            rx="6.8"
            ry="2.5"
            fill="#2563EB"
            fillOpacity="0.16"
            stroke="#2563EB"
            strokeWidth="1.7"
          />
          <path
            d="M5.2 6.5v11c0 1.4 3 2.5 6.8 2.5s6.8-1.1 6.8-2.5v-11"
            stroke="#2563EB"
            strokeWidth="1.7"
          />
          <path
            d="M5.2 12c0 1.4 3 2.5 6.8 2.5s6.8-1.1 6.8-2.5"
            stroke="#2563EB"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg {...baseProps}>
          <rect x="3" y="3" width="18" height="18" rx="2.6" fill="#3178C6" />
          <path
            d="M7.2 11.4h5.2v1.4h-1.8v5.2H9v-5.2H7.2v-1.4Zm6.3 5.2c.6.4 1.3.6 2 .6.9 0 1.3-.3 1.3-.8s-.4-.7-1.4-1c-1.4-.4-2.2-1-2.2-2.1 0-1.3 1-2.1 2.7-2.1.8 0 1.5.2 2.1.5l-.5 1.3c-.5-.3-1-.4-1.6-.4-.7 0-1.1.3-1.1.7s.4.6 1.4.9c1.5.4 2.2 1.1 2.2 2.2 0 1.3-1 2.2-2.9 2.2-.9 0-1.8-.2-2.4-.6l.4-1.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'htmlcss':
      return (
        <svg {...baseProps}>
          <path
            d="M8.8 7.2 4 12l4.8 4.8"
            stroke="#E34F26"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 7.2 20 12l-4.8 4.8"
            stroke="#264DE4"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m13.3 5.8-2.6 12.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="2" fill="#087EA4" />
          <ellipse
            cx="12"
            cy="12"
            rx="8.6"
            ry="3.4"
            stroke="#087EA4"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="8.6"
            ry="3.4"
            transform="rotate(60 12 12)"
            stroke="#087EA4"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="8.6"
            ry="3.4"
            transform="rotate(120 12 12)"
            stroke="#087EA4"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg {...baseProps}>
          <path
            d="M12 2.8 19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z"
            fill="#339933"
            fillOpacity="0.16"
            stroke="#339933"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.4 15.2V8.8l5.2 6.4V8.8"
            stroke="#339933"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'git':
      return (
        <svg {...baseProps}>
          <rect
            x="5.3"
            y="5.3"
            width="13.4"
            height="13.4"
            rx="2.2"
            transform="rotate(45 12 12)"
            fill="#F05032"
          />
          <circle cx="10.4" cy="9.4" r="1.35" fill="#FFFFFF" />
          <circle cx="10.4" cy="15.2" r="1.35" fill="#FFFFFF" />
          <circle cx="14.6" cy="12.2" r="1.35" fill="#FFFFFF" />
          <path
            d="M10.4 10.6v3.4m1-3.8 2.3 1.4"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'linux':
      return (
        <svg {...baseProps}>
          <rect
            x="3.2"
            y="4.4"
            width="17.6"
            height="15.2"
            rx="2.4"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <path
            d="m7.2 9.4 3 2.6-3 2.6M12.2 14.8h4.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'api':
      return (
        <svg {...baseProps}>
          <circle cx="6.2" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17.8" cy="6.8" r="2.2" stroke="#C96843" strokeWidth="1.7" />
          <circle cx="17.8" cy="17.2" r="2.2" stroke="#2AA08B" strokeWidth="1.7" />
          <path
            d="m8.2 11.1 7.6-3.4m-7.6 5.2 7.6 3.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'scikitlearn':
      return (
        <svg {...baseProps}>
          <circle
            cx="10.2"
            cy="12.6"
            r="6.2"
            fill="#F7931E"
            fillOpacity="0.88"
          />
          <circle
            cx="16.4"
            cy="9.2"
            r="4.1"
            fill="#3499CD"
            fillOpacity="0.92"
          />
          <circle cx="13.8" cy="11.2" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...baseProps}>
          <rect x="3" y="3" width="18" height="18" rx="2.6" fill="#F7DF1E" />
          <path
            d="M10.4 16.9c0 1.4-.8 2.1-2.1 2.1-.9 0-1.5-.3-1.9-.9l1-.8c.2.4.5.6.9.6.5 0 .7-.2.7-.9v-5.2h1.4v5.1Zm2.3.5c.4.4 1.1.7 1.8.7.8 0 1.3-.3 1.3-.8s-.4-.7-1.4-1c-1.4-.4-2.2-1-2.2-2.2 0-1.2 1-2.1 2.6-2.1.9 0 1.6.2 2.2.7l-.7 1.1c-.4-.3-.9-.5-1.5-.5-.6 0-1 .3-1 .7s.4.6 1.4.9c1.5.4 2.2 1.1 2.2 2.2 0 1.4-1 2.2-2.8 2.2-1.1 0-2-.3-2.6-.9l.7-1Z"
            fill="#1F2937"
          />
        </svg>
      );
  }
}

export function StackLogoRow({
  items,
  ariaLabel = 'Stack technique du projet',
  className = 'mt-4 flex flex-wrap items-center gap-2',
  itemClassName = 'inline-flex items-center gap-1.5 rounded-md border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]',
}: {
  items: StackBadgeItem[];
  ariaLabel?: string;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul aria-label={ariaLabel} className={className}>
      {items.map((item) => (
        <li key={`${item.icon}-${item.label}`} className={itemClassName}>
          <IconSvg id={item.icon} className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
