import React from 'react';

/**
 * Reusable SVG icon component matching the GUNGE MA mockup iconography.
 */
export function Icon({ name, className = '' }) {
  const sharedProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    className
  };

  switch (name) {
    case 'sparkles':
      return (
        <svg {...sharedProps}>
          <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" />
          <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
        </svg>
      );
    case 'editLines':
      return (
        <svg {...sharedProps}>
          <path d="M4 6h12" />
          <path d="M4 11h8" />
          <path d="M4 16h5" />
          <path d="M14.5 17.5l5-5a1.4 1.4 0 0 0-2-2l-5 5-.5 2.5 2.5-.5z" />
        </svg>
      );
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M13.2 2L4.5 13.5h6.1L9.8 22l9.7-12h-6.2L13.2 2z" />
        </svg>
      );
    case 'speaking':
      return (
        <svg {...sharedProps}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19c.6-2.9 2.7-4.5 5.5-4.5s4.9 1.6 5.5 4.5" />
          <path d="M16 8.5a4 4 0 0 1 0 5" />
          <path d="M18.8 6a7.5 7.5 0 0 1 0 10" />
        </svg>
      );
    case 'meditation':
      return (
        <svg {...sharedProps}>
          <circle cx="12" cy="6" r="2.2" />
          <path d="M12 10v4.5" />
          <path d="M7.5 12.5c1.3-.8 3-1 4.5-1s3.2.2 4.5 1" />
          <path d="M6.5 18.5c1.5-1.5 3.5-2 5.5-2s4 .5 5.5 2" />
          <path d="M8.5 18.5l3.5-2.5 3.5 2.5" />
        </svg>
      );
    case 'speechBubbles':
      return (
        <svg {...sharedProps}>
          <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h9A2.5 2.5 0 0 1 18 6.5v5A2.5 2.5 0 0 1 15.5 14H9l-3.5 3v-3H6.5A2.5 2.5 0 0 1 4 11.5v-5z" />
          <path d="M18 9h1.5A2.5 2.5 0 0 1 22 11.5v4A2.5 2.5 0 0 1 19.5 18H19v2.5L16 18h-4.5" />
        </svg>
      );
    case 'award':
      return (
        <svg {...sharedProps}>
          <circle cx="12" cy="9.5" r="5" />
          <path d="M12 7.5l.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2.7-1.4z" />
          <path d="M9.5 14l-1 6 3.5-1.8 3.5 1.8-1-6" />
        </svg>
      );
    case 'documents':
      return (
        <svg {...sharedProps}>
          <rect x="7" y="4" width="12" height="14" rx="2" />
          <path d="M10 8.5h6" />
          <path d="M10 12h6" />
          <path d="M5 8v10a2 2 0 0 0 2 2h9" />
        </svg>
      );
    case 'users':
      return (
        <svg {...sharedProps}>
          <circle cx="12" cy="8.5" r="2.5" />
          <path d="M8.2 18c.5-2.2 2-3.5 3.8-3.5s3.3 1.3 3.8 3.5" />
          <circle cx="6.2" cy="10.2" r="1.8" />
          <path d="M3.2 17.5c.4-1.5 1.4-2.5 2.8-2.5" />
          <circle cx="17.8" cy="10.2" r="1.8" />
          <path d="M20.8 17.5c-.4-1.5-1.4-2.5-2.8-2.5" />
        </svg>
      );
    case 'chartTrend':
      return (
        <svg {...sharedProps}>
          <path d="M5 19v-5" />
          <path d="M10 19v-8" />
          <path d="M15 19v-6" />
          <path d="M20 19v-9" />
          <path d="M4 11l5-4 4 2.5L20 5" />
          <path d="M16.5 5H20v3.5" />
        </svg>
      );
    case 'microphone':
      return (
        <svg {...sharedProps}>
          <rect x="9" y="3.5" width="6" height="10" rx="3" fill="currentColor" stroke="none" />
          <path d="M6 10.5a6 6 0 0 0 12 0" />
          <path d="M12 16.5v4" />
          <path d="M8.5 20.5h7" />
        </svg>
      );
    case 'chevronRight':
      return (
        <svg {...sharedProps} strokeWidth={2.2}>
          <path d="M9 6l6 6-6 6" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...sharedProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    case 'headphones':
      return (
        <svg {...sharedProps}>
          <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
          <rect x="3" y="13" width="4" height="6" rx="1.5" />
          <rect x="17" y="13" width="4" height="6" rx="1.5" />
        </svg>
      );
    case 'home':
      return (
        <svg {...sharedProps}>
          <path d="M3.5 10.5L12 3.5l8.5 7v9a1.5 1.5 0 0 1-1.5 1.5h-4.5v-6h-5v6H5a1.5 1.5 0 0 1-1.5-1.5v-9z" />
        </svg>
      );
    default:
      return null;
  }
}
