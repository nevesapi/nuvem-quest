'use client';

import Link from 'next/link';
import { useMemo } from 'react';

import { useAppActions, useAppState } from '@/components/shell/AppProvider';
import { HomeScene } from '@/components/visuals/HomeScene';
import { Honeycomb } from '@/components/visuals/Honeycomb';
import { ProgressRing, QuickIcon, type QuickIconName } from '@/components/visuals/icons';
import { cardKeys, moduleCatalog, type ModuleSummary } from '@/content/catalog';
import { DOMAIN_IDS, DOMAINS } from '@/content/domains';
import { DAILY_GOAL, RANKS, rankIdx, todayCount } from '@/lib/xp';

import type { SavedState } from '@/lib/state';

function modProgress(m: ModuleSummary, state: SavedState) {
  const done = m.lessons.filter((l) => Boolean(state.lessons[`${m.id}-${l.id}`])).length;
  const quizBest = state.quiz[m.id]?.best ?? null;
  const complete = done === m.lessons.length && quizBest !== null && quizBest >= 70;
  const pct = Math.round(
    ((done + (quizBest !== null && quizBest >= 70 ? 1 : 0)) / (m.lessons.length + 1)) * 100,
  );
  return { done, total: m.lessons.length, quiz: quizBest, complete, pct };
}

function nextStep(state: SavedState): { href: string; label: string } {
  for (const m of moduleCatalog) {
    for (const l of m.lessons) {
      if (!state.lessons[`${m.id}-${l.id}`]) {
        return { href: `/modulos/${m.id}/${l.id}`, label: `Módulo ${m.n} · ${l.title}` };
      }
    }
    const quizBest = state.quiz[m.id]?.best ?? 0;
    if (quizBest < 70) {
      return { href: `/modulos/${m.id}/quiz`, label: `Quiz do módulo ${m.n}` };
    }
  }
  return { href: '/simulado', label: 'Fazer um simulado' };
}

interface BadgeDef {
  readonly name: string;
  readonly desc: string;
  readonly check: (s: SavedState) => boolean;
}

const BADGES: readonly BadgeDef[] = [
  {
    name: 'Primeiro passo',
    desc: 'Conclua 1 lição',
    check: (s) => Object.keys(s.lessons).length >= 1,
  },
  {
    name: 'Fluxo mestre',
    desc: 'Complete 10 fluxos animados',
    check: (s) => Object.keys(s.got).filter((k) => k.startsWith('flow-')).length >= 10,
  },
  {
    name: 'Mão na massa',
    desc: 'Conclua um laboratório',
    check: (s) => Object.keys(s.labs).length >= 1,
  },
  {
    name: 'Rodada perfeita',
    desc: 'Jogo sem nenhum erro',
    check: (s) => Object.keys(s.got).some((k) => k.startsWith('gamep-')),
  },
  {
    name: 'Módulo fechado',
    desc: 'Conclua um módulo inteiro',
    check: (s) => moduleCatalog.some((m) => modProgress(m, s).complete),
  },
  {
    name: 'Colecionador',
    desc: 'Domine 20 cartões',
    check: (s) => Object.values(s.cards).filter((v) => v >= 4).length >= 20,
  },
  { name: 'Constância', desc: 'Estude 3 dias seguidos', check: (s) => s.streak.n >= 3 },
  {
    name: 'Pronto para a prova',
    desc: 'Tire 70% ou mais em um simulado de 40+ questões',
    check: (s) => s.exams.some((e) => e.pct >= 70 && e.n >= 40),
  },
  {
    name: 'Cloud Practitioner',
    desc: 'Conclua todos os módulos',
    check: (s) =>
      moduleCatalog.length > 0 && moduleCatalog.every((m) => modProgress(m, s).complete),
  },
];

export function HomeView() {
  const state = useAppState();
  const { hydrated, now } = useAppActions();
  const orderedModules = useMemo(() => [...moduleCatalog].sort((a, b) => a.n - b.n), []);

  const nx = nextStep(state);
  const totalLessons = useMemo(
    () => moduleCatalog.reduce((acc, m) => acc + m.lessons.length, 0),
    [],
  );
  const doneLessons = Object.keys(state.lessons).length;
  const overall = Math.round(
    moduleCatalog.reduce((acc, m) => acc + modProgress(m, state).pct, 0) / moduleCatalog.length,
  );

  const idx = rankIdx(state.xp);
  const curRank = RANKS[idx]?.[1] ?? 'Explorador';
  const nextRank = RANKS[idx + 1];

  const doneToday = hydrated ? todayCount(state, now) : 0;
  const dailyPct = Math.min(100, Math.round((doneToday / DAILY_GOAL) * 100));
  const bestExam = state.exams.length > 0 ? Math.max(...state.exams.map((e) => e.pct)) : null;

  const dueCount = useMemo(
    () =>
      cardKeys.filter((key) => (state.cards[key] ?? 0) < 4 && (state.cardDue[key] ?? 0) <= now)
        .length,
    [now, state.cardDue, state.cards],
  );
  const answeredCount = Object.keys(state.qstat).length;
  const weakHint =
    answeredCount > 0 ? `${answeredCount} questões já respondidas` : 'Descubra onde errar menos';

  const quickLinks: readonly {
    readonly href: string;
    readonly ic: QuickIconName;
    readonly title: string;
    readonly sub: string;
  }[] = [
    { href: '/cartoes', ic: 'cards', title: 'Cartões', sub: `${dueCount} para memorizar` },
    { href: '/servicos', ic: 'glossario', title: 'Serviços', sub: 'O que cada um faz' },
    { href: '/labs', ic: 'labs', title: 'Laboratórios', sub: 'EC2, S3 e IAM sem risco' },
    { href: '/simulado', ic: 'simulado', title: 'Simulado', sub: 'No formato da prova' },
    { href: '/pontos-fracos', ic: 'fracos', title: 'Pontos fracos', sub: weakHint },
  ];

  const earnedBadges = BADGES.filter((b) => b.check(state)).length;

  return (
    <>
      <div className="hero">
        <div className="card main-card">
          <div>
            <span className="tag">AWS Certified Cloud Practitioner · CLF-C02</span>
            <h1>
              Estude praticando até a prova virar <em>rotina.</em>
            </h1>
            <p>
              Lições curtas, fluxos animados, jogos, laboratórios e simulado. Cada acerto rende XP.
            </p>
            <div className="row">
              <Link className="btn pri" href={nx.href} prefetch={false}>
                Continuar: {nx.label}
              </Link>
            </div>
            <div className="stats">
              <span>
                <b>65</b> questões
              </span>
              <span>
                <b>90 min</b> de prova
              </span>
              <span>
                <b>700/1000</b> para passar
              </span>
              <span>
                <b>
                  {doneLessons}/{totalLessons}
                </b>{' '}
                lições feitas
              </span>
            </div>
          </div>
          <HomeScene />
        </div>

        <div className="card prog-card">
          <div className="ring-row">
            <ProgressRing pct={overall} />
            <div>
              <span className="tag">Seu progresso</span>
              <p style={{ margin: '4px 0 0' }}>
                <b>{curRank}</b>
                {nextRank
                  ? ` · faltam ${nextRank[0] - state.xp} XP para ${nextRank[1]}`
                  : ' · rank máximo'}
              </p>
            </div>
          </div>

          <div className="dom">
            {DOMAIN_IDS.map((d) => {
              const ms = moduleCatalog.filter((m) => m.domain === d);
              const pct = ms.length
                ? Math.round(ms.reduce((acc, m) => acc + modProgress(m, state).pct, 0) / ms.length)
                : 0;
              return (
                <div key={d}>
                  <span>
                    D{d} {DOMAINS[d].n}
                  </span>
                  <span className="pct">{pct}%</span>
                  <div className="bar" title={`${DOMAINS[d].w}% da prova`}>
                    <i style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="tag" style={{ margin: '0 0 6px' }}>
            Meta de hoje: {Math.min(doneToday, DAILY_GOAL)}/{DAILY_GOAL} questões
            {doneToday >= DAILY_GOAL ? ' · cumprida' : ''}
          </p>
          <div className="bar" style={{ marginBottom: 12 }}>
            <i style={{ width: `${dailyPct}%` }} />
          </div>
          <p className="tag" style={{ margin: 0 }}>
            {bestExam !== null
              ? `Melhor simulado: ${bestExam}% (corte 70%)`
              : 'Nenhum simulado feito ainda'}
          </p>
        </div>
      </div>

      <div className="quick">
        {quickLinks.map((item) => (
          <Link key={item.href} href={item.href} prefetch={false}>
            <div className="card">
              <QuickIcon name={item.ic} />
              <h3>{item.title}</h3>
              <p className="tag" style={{ margin: 0 }}>
                {item.sub}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="sec-title">
        <h2>Trilha de módulos</h2>
        <span className="tag">clique em um hexágono para abrir</span>
      </div>
      <Honeycomb activeId={null} />

      <details className="fold">
        <summary>
          Ver módulos em lista, com progresso{' '}
          <span className="tag">{moduleCatalog.length} módulos</span>
        </summary>
        <div className="map">
          {orderedModules.map((m) => {
            const p = modProgress(m, state);
            return (
              <Link
                key={m.id}
                className={`card node${p.complete ? ' done' : ''}`}
                href={`/modulos/${m.id}`}
                prefetch={false}
              >
                <span className="num">MÓDULO {String(m.n).padStart(2, '0')}</span>
                <h3>{m.title}</h3>
                <p>{m.blurb}</p>
                <span className="dtag">
                  D{m.domain} · {DOMAINS[m.domain].n}
                </span>
                <div className="meter">
                  <i style={{ width: `${p.pct}%` }} />
                </div>
                <div className="stat">
                  <span>
                    {p.done}/{p.total} lições
                  </span>
                  <span>{p.quiz !== null ? `quiz ${p.quiz}%` : 'quiz pendente'}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </details>

      <details className="fold">
        <summary>
          Conquistas{' '}
          <span className="tag">
            {earnedBadges} de {BADGES.length}
          </span>
        </summary>
        <div className="badges">
          {BADGES.map((b) => {
            const unlocked = b.check(state);
            return (
              <div key={b.name} className={`badge${unlocked ? '' : ' locked'}`} title={b.desc}>
                {unlocked ? '✓ ' : ''}
                {b.name}
              </div>
            );
          })}
        </div>
      </details>
    </>
  );
}
