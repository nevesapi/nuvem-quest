'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo, useState } from 'react';

import { moduleCatalog } from '@/content/catalog';
import { RANKS, rankIdx } from '@/lib/xp';

import { useAppState } from './AppProvider';
import { ThemeToggle } from './ThemeToggle';

const FRASES = [
  'Bora estudar!',
  'Um passo de cada vez.',
  'Quem pratica, grava.',
  'Errar no quiz sai de graça.',
  'Foco na próxima lição.',
  'Constância ganha da pressa.',
] as const;

const NAV_ITEMS = [
  {
    href: '/',
    label: 'Início',
    match: (p: string) => p === '/',
    icon: <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" />,
  },
  {
    href: '/cartoes',
    label: 'Cartões',
    match: (p: string) => p.startsWith('/cartoes'),
    icon: (
      <>
        <rect x="3" y="6" width="14" height="12" rx="2" />
        <path d="M7 3h13a1 1 0 011 1v11" />
      </>
    ),
  },
  {
    href: '/servicos',
    label: 'Serviços',
    match: (p: string) => p.startsWith('/servicos'),
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
  },
  {
    href: '/labs',
    label: 'Labs',
    match: (p: string) => p.startsWith('/labs'),
    icon: <path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3" />,
  },
  {
    href: '/simulado',
    label: 'Simulado',
    match: (p: string) => p.startsWith('/simulado'),
    icon: (
      <>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l3 2M9 2h6" />
      </>
    ),
  },
  {
    href: '/pontos-fracos',
    label: 'Pontos fracos',
    match: (p: string) => p.startsWith('/pontos-fracos'),
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
      </>
    ),
  },
  {
    href: '/plano',
    label: 'Plano de estudo',
    match: (p: string) => p.startsWith('/plano'),
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    ),
  },
] as const;

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const state = useAppState();
  const activeModId = useMemo(() => {
    const m = /^\/modulos\/(m\d+)/.exec(pathname);
    return m?.[1] ?? null;
  }, [pathname]);

  const [toggled, setToggled] = useState<Readonly<Record<string, boolean>>>({});

  const idx = rankIdx(state.xp);
  const curThreshold = RANKS[idx]?.[0] ?? 0;
  const nextThreshold = RANKS[idx + 1]?.[0] ?? curThreshold;
  const rankName = RANKS[idx]?.[1] ?? 'Explorador';
  const pct =
    nextThreshold === curThreshold
      ? 100
      : Math.min(
          100,
          Math.round(((state.xp - curThreshold) / (nextThreshold - curThreshold)) * 100),
        );
  const nextText = RANKS[idx + 1] ? `faltam ${nextThreshold - state.xp} XP` : 'rank máximo';
  const streakText = state.streak.n
    ? `${state.streak.n} ${state.streak.n === 1 ? 'dia' : 'dias'} seguidos`
    : '';
  const frase = FRASES[state.xp % FRASES.length] ?? FRASES[0];

  const toggleMod = (id: string, currentlyOpen: boolean) => {
    setToggled((prev) => ({ ...prev, [id]: !currentlyOpen }));
  };

  const orderedModules = useMemo(() => [...moduleCatalog].sort((a, b) => a.n - b.n), []);

  return (
    <aside className="side" id="side" aria-label="Menu lateral">
      <Link className="brand" href="/" prefetch={false} onClick={onNavigate}>
        <span className="logo">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.5-1A4.5 4.5 0 0117 18z" fill="#fff" />
          </svg>
        </span>
        <span>
          Nuvem Quest<small>AWS CLF-C02</small>
        </span>
      </Link>

      <div className="me" aria-label="Seu progresso de experiência">
        <div className="row1">
          <span className="rank">{rankName}</span>
          <span className="n">{state.xp} XP</span>
        </div>
        <div
          className="meter"
          role="progressbar"
          aria-label="Progresso para o próximo rank"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <i style={{ width: `${pct}%` }} />
        </div>
        <div className="sub">
          <span>{nextText}</span>
          <span>{streakText}</span>
        </div>
      </div>

      <nav className="nav" aria-label="Principal">
        {NAV_ITEMS.map((item) => {
          const isCurrent = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              aria-current={isCurrent ? 'page' : undefined}
              onClick={onNavigate}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {item.icon}
              </svg>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="tree-h">Trilha de módulos</div>
      <nav className="tree" aria-label="Módulos e lições">
        {orderedModules.map((m) => {
          const doneCount = m.lessons.filter((l) =>
            Boolean(state.lessons[`${m.id}-${l.id}`]),
          ).length;
          const quizBest = state.quiz[m.id]?.best ?? null;
          const complete = doneCount === m.lessons.length && quizBest !== null && quizBest >= 70;
          const isCur = activeModId === m.id;
          const isOpen = toggled[m.id] ?? isCur;
          const modHref = `/modulos/${m.id}`;
          const quizHref = `/modulos/${m.id}/quiz`;

          return (
            <div key={m.id}>
              <button
                className={`mod-b${complete ? ' done' : ''}${isCur ? ' cur' : ''}`}
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  toggleMod(m.id, isOpen);
                }}
              >
                <span className="nm">{complete ? '✓' : String(m.n)}</span>
                <span>{m.title}</span>
                <svg className="chev" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
              <div className={`les${isOpen ? ' open' : ''}`}>
                <div>
                  {isOpen ? (
                    <ol>
                      <li>
                        <Link
                          href={modHref}
                          prefetch={false}
                          aria-current={pathname === modHref ? 'page' : undefined}
                          onClick={onNavigate}
                        >
                          <i />
                          Visão geral
                        </Link>
                      </li>
                      {m.lessons.map((l) => {
                        const lessonHref = `/modulos/${m.id}/${l.id}`;
                        const done = Boolean(state.lessons[`${m.id}-${l.id}`]);
                        return (
                          <li key={l.id}>
                            <Link
                              href={lessonHref}
                              prefetch={false}
                              className={done ? 'ok' : undefined}
                              aria-current={pathname === lessonHref ? 'page' : undefined}
                              onClick={onNavigate}
                            >
                              <i>{done ? '✓' : ''}</i>
                              {l.title}
                            </Link>
                          </li>
                        );
                      })}
                      <li>
                        <Link
                          href={quizHref}
                          prefetch={false}
                          className={`q${quizBest !== null && quizBest >= 70 ? ' ok' : ''}`}
                          aria-current={pathname === quizHref ? 'page' : undefined}
                          onClick={onNavigate}
                        >
                          <i>{quizBest !== null && quizBest >= 70 ? '✓' : ''}</i>
                          {`Quiz${quizBest !== null ? ` · ${quizBest}%` : ''}`}
                        </Link>
                      </li>
                    </ol>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </nav>

      <div className="side-foot">
        <div className="mascot">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path
              d="M13 38a9 9 0 010-18 12 12 0 0122.5-2.5A10 10 0 0135 38z"
              fill="#fff"
              stroke="#22d3ee"
              strokeWidth="2.4"
            />
            <g className="eye">
              <circle cx="19" cy="29" r="2.4" fill="#0d2236" />
            </g>
            <g className="eye">
              <circle cx="29" cy="29" r="2.4" fill="#0d2236" />
            </g>
            <path
              d="M21 33.5c1.6 1.6 4.4 1.6 6 0"
              stroke="#0d2236"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="15.5" cy="32.5" r="2" fill="#4ade80" opacity=".7" />
            <circle cx="32.5" cy="32.5" r="2" fill="#4ade80" opacity=".7" />
          </svg>
          <span>{frase}</span>
        </div>
        <ThemeToggle />
      </div>
    </aside>
  );
}
