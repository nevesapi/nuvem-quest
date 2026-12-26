import type { ReactNode } from 'react';

export const PAL = {
  lime: '#4ade80',
  cyan: '#22d3ee',
  eblue: '#2563eb',
  orange: '#ff9900',
  purple: '#8c4fff',
  teal: '#00a88f',
  red: '#fb7185',
  muted: '#94a3b8',
  panel: '#111a28',
  card: '#141a24',
  deep: '#0d1520',
} as const;

export const MOD_META: Readonly<Record<string, { readonly s: string; readonly c: string }>> = {
  m1: { s: 'Nuvem', c: PAL.teal },
  m2: { s: 'EC2', c: PAL.orange },
  m3: { s: 'Serverless', c: PAL.orange },
  m4: { s: 'Global', c: PAL.cyan },
  m5: { s: 'VPC & Rede', c: PAL.purple },
  m6: { s: 'Storage', c: PAL.teal },
  m7: { s: 'Bancos', c: PAL.purple },
  m8: { s: 'IA & Dados', c: PAL.eblue },
  m9: { s: 'Segurança', c: PAL.lime },
  m10: { s: 'Monitorar', c: PAL.cyan },
  m11: { s: 'Custos', c: PAL.lime },
  m12: { s: 'Migração', c: PAL.teal },
  m13: { s: 'Soluções', c: PAL.cyan },
};

/** Ícones vetoriais minimalistas dos 13 módulos (grade 24x24). */
export function ModuleIconPaths({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'm1':
      return <path d="M7 17.5a3.5 3.5 0 010-7 4.8 4.8 0 019.2-.8A3.8 3.8 0 0116.5 17.5z" />;
    case 'm2':
      return (
        <>
          <rect x="7" y="7" width="10" height="10" rx="1.8" />
          <path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5" />
        </>
      );
    case 'm3':
      return (
        <>
          <path d="M12 4c3 2.5 4.2 6.2 4.2 9.5L12 17l-4.2-3.5C7.8 10.2 9 6.5 12 4z" />
          <path d="M9.5 15.5L8 19l4-1.5L16 19l-1.5-3.5" />
          <circle cx="12" cy="10.2" r="1.4" />
        </>
      );
    case 'm4':
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M4 12h16M12 4c2.8 3 2.8 13 0 16M12 4c-2.8 3-2.8 13 0 16" />
        </>
      );
    case 'm5':
      return (
        <>
          <path d="M12 3.5l7 3v5.5c0 4.2-3 7-7 8.5-4-1.5-7-4.3-7-8.5V6.5z" />
          <circle cx="12" cy="11.5" r="2.2" />
          <path d="M12 13.7V16.5" />
        </>
      );
    case 'm6':
      return (
        <>
          <path d="M4.5 8l7.5-4 7.5 4v8l-7.5 4-7.5-4z" />
          <path d="M4.5 8L12 12l7.5-4M12 12v8" />
        </>
      );
    case 'm7':
      return (
        <>
          <ellipse cx="12" cy="6.5" rx="6.8" ry="2.6" />
          <path d="M5.2 6.5v11c0 1.4 3 2.6 6.8 2.6s6.8-1.2 6.8-2.6v-11M5.2 12c0 1.4 3 2.6 6.8 2.6s6.8-1.2 6.8-2.6" />
        </>
      );
    case 'm8':
      return (
        <>
          <circle cx="12" cy="12" r="3.4" />
          <path d="M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2L18 18M18 6l-1.8 1.8M7.8 16.2L6 18" />
        </>
      );
    case 'm9':
      return (
        <>
          <rect x="6" y="10.5" width="12" height="9" rx="2" />
          <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" />
          <circle cx="12" cy="15" r="1.2" />
        </>
      );
    case 'm10':
      return <path d="M3.5 12h3.5l2.2-5 3.6 10 2.2-5h5.5" />;
    case 'm11':
      return (
        <>
          <path d="M6.5 4.5h11v15l-2.2-1.4-2.2 1.4-1.1-.7-1.1.7-2.2-1.4-2.2 1.4z" />
          <path d="M9.5 9.5h5M9.5 13h3.5" />
        </>
      );
    case 'm12':
      return (
        <>
          <path d="M7 17.5a3.5 3.5 0 010-7 4.8 4.8 0 019.2-.8A3.8 3.8 0 0116.5 17.5z" />
          <path d="M12 15.5V9.8M9.4 12.2L12 9.6l2.6 2.6" />
        </>
      );
    case 'm13':
      return (
        <>
          <polygon points="12,4 16,6.3 16,10.9 12,13.2 8,10.9 8,6.3" />
          <polygon points="8,10.9 12,13.2 12,17.8 8,20.1 4,17.8 4,13.2" />
          <polygon points="16,10.9 20,13.2 20,17.8 16,20.1 12,17.8 12,13.2" />
        </>
      );
    default:
      return <path d="M7 17.5a3.5 3.5 0 010-7 4.8 4.8 0 019.2-.8A3.8 3.8 0 0116.5 17.5z" />;
  }
}

export type QuickIconName = 'cards' | 'glossario' | 'labs' | 'simulado' | 'fracos';

export function QuickIcon({ name }: { name: QuickIconName }) {
  return (
    <span className="ic" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {name === 'cards' ? (
          <>
            <rect x="3" y="6" width="14" height="12" rx="2" />
            <path d="M7 3h13a1 1 0 011 1v11" />
          </>
        ) : name === 'glossario' ? (
          <>
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </>
        ) : name === 'labs' ? (
          <path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3" />
        ) : name === 'simulado' ? (
          <>
            <circle cx="12" cy="13" r="8" />
            <path d="M12 9v4l3 2M9 2h6" />
          </>
        ) : (
          <>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1.5" />
          </>
        )}
      </svg>
    </span>
  );
}

export function ProgressRing({ pct }: { pct: number }) {
  const clamped = Math.max(0, Math.min(100, pct));
  const circumference = 2 * Math.PI * 38;
  const offset = circumference * (1 - clamped / 100);
  return (
    <div className="ring" role="img" aria-label={`${clamped}% concluído`}>
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <circle className="bg" cx="48" cy="48" r="38" />
        <circle
          className="fg"
          cx="48"
          cy="48"
          r="38"
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
        />
      </svg>
      <b>{clamped}%</b>
    </div>
  );
}
