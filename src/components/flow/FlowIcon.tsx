import type { FlowNodeKind } from '@/content';
import type { ReactNode } from 'react';

/** Ícones dos nós dos fluxogramas animados (grade 24x24, JSX puro). */
export function FlowIcon({ kind }: { kind: FlowNodeKind }): ReactNode {
  switch (kind) {
    case 'user':
      return (
        <>
          <circle cx="12" cy="8" r="4" className="f" />
          <path d="M4 21c0-5 3.5-8 8-8s8 3 8 8" />
        </>
      );
    case 'laptop':
      return (
        <>
          <rect x="3" y="5" width="18" height="12" rx="1.5" className="f" />
          <path d="M2 20h20" />
        </>
      );
    case 'server':
      return (
        <>
          <rect x="3" y="4" width="18" height="6" rx="1.5" className="f" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" className="f" />
          <path d="M7 7h.01M7 17h.01" />
        </>
      );
    case 'ec2':
      return (
        <>
          <rect x="6" y="6" width="12" height="12" className="f" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </>
      );
    case 'db':
      return (
        <>
          <ellipse cx="12" cy="6" rx="7" ry="3" className="f" />
          <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
        </>
      );
    case 'bucket':
      return (
        <>
          <path d="M4 7h16l-2 13H6z" className="f" />
          <ellipse cx="12" cy="7" rx="8" ry="2.5" className="f" />
        </>
      );
    case 'cloud':
      return <path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.5-1A4.5 4.5 0 0117 18z" className="f" />;
    case 'queue':
      return (
        <>
          <rect x="2" y="8" width="5" height="8" className="f" />
          <rect x="9.5" y="8" width="5" height="8" className="f" />
          <rect x="17" y="8" width="5" height="8" className="f" />
        </>
      );
    case 'fn':
      return <path d="M6 20L12 4M10 12l8 8" />;
    case 'lb':
      return (
        <>
          <circle cx="5" cy="12" r="2.5" className="f" />
          <circle cx="19" cy="5" r="2.5" className="f" />
          <circle cx="19" cy="12" r="2.5" className="f" />
          <circle cx="19" cy="19" r="2.5" className="f" />
          <path d="M7.5 12h9M7 11l10-5M7 13l10 5" />
        </>
      );
    case 'globe':
      return (
        <>
          <circle cx="12" cy="12" r="9" className="f" />
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
        </>
      );
    case 'key':
      return (
        <>
          <circle cx="8" cy="12" r="4" className="f" />
          <path d="M12 12h9M18 12v4M21 12v3" />
        </>
      );
    case 'lock':
      return (
        <>
          <rect x="5" y="11" width="14" height="10" rx="2" className="f" />
          <path d="M8 11V8a4 4 0 018 0v3" />
        </>
      );
    case 'shield':
      return (
        <>
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" className="f" />
          <path d="M8.5 12l2.5 2.5L15.5 10" />
        </>
      );
    case 'coin':
      return (
        <>
          <circle cx="12" cy="12" r="9" className="f" />
          <path d="M14.5 9c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6v1.5M12 16.5V18" />
        </>
      );
    case 'doc':
      return (
        <>
          <path d="M6 3h8l4 4v14H6z" className="f" />
          <path d="M14 3v4h4M9 12h6M9 16h6" />
        </>
      );
    case 'bell':
      return (
        <>
          <path d="M6 17v-6a6 6 0 0112 0v6l2 2H4z" className="f" />
          <path d="M10 21a2 2 0 004 0" />
        </>
      );
    case 'chart':
      return (
        <>
          <path d="M4 20V4M4 20h16" />
          <rect x="7" y="12" width="3" height="8" className="f" />
          <rect x="12" y="8" width="3" height="12" className="f" />
          <rect x="17" y="5" width="3" height="15" className="f" />
        </>
      );
    case 'box':
      return (
        <>
          <path d="M3 7l9-4 9 4v10l-9 4-9-4z" className="f" />
          <path d="M3 7l9 4 9-4M12 11v10" />
        </>
      );
    case 'mail':
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" className="f" />
          <path d="M3 7l9 6 9-6" />
        </>
      );
    case 'eye':
      return (
        <>
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" className="f" />
          <circle cx="12" cy="12" r="3" />
        </>
      );
    case 'gear':
      return (
        <>
          <circle cx="12" cy="12" r="3.5" className="f" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
        </>
      );
    case 'plug':
      return (
        <>
          <path d="M9 3v5M15 3v5" />
          <path d="M6 8h12v4a6 6 0 01-12 0z" className="f" />
          <path d="M12 18v3" />
        </>
      );
    case 'building':
      return (
        <>
          <rect x="5" y="3" width="14" height="18" className="f" />
          <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
        </>
      );
    case 'router':
      return (
        <>
          <rect x="3" y="13" width="18" height="6" rx="1" className="f" />
          <path d="M7 16h.01M11 16h.01M8 13L5 8M16 13l3-5M12 13V6" />
        </>
      );
    case 'tag':
      return (
        <>
          <path d="M3 12V4h8l10 10-8 8z" className="f" />
          <circle cx="7.5" cy="8.5" r="1.3" />
        </>
      );
    case 'brain':
      return (
        <>
          <circle cx="12" cy="12" r="4" className="f" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        </>
      );
  }
}
