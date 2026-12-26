'use client';

import Link from 'next/link';

import { useAppState } from '@/components/shell/AppProvider';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { Honeycomb } from '@/components/visuals/Honeycomb';
import { ProgressRing } from '@/components/visuals/icons';
import { DOMAINS } from '@/content/domains';

import type { Module } from '@/content/types';

export type ModuleViewData = Pick<Module, 'id' | 'n' | 'domain' | 'title' | 'sub'> & {
  readonly quizCount?: number;
  readonly quiz?: readonly unknown[];
  readonly lessons: readonly {
    readonly id: string;
    readonly title: string;
    readonly goal: string;
  }[];
};

export function ModuleView({ mod }: { mod: ModuleViewData }) {
  const state = useAppState();
  const doneCount = mod.lessons.filter((l) => Boolean(state.lessons[`${mod.id}-${l.id}`])).length;
  const quizRecord = state.quiz[mod.id];
  const quizPassed = quizRecord !== undefined && quizRecord.best >= 70;
  const totalSteps = mod.lessons.length + 1;
  const pct = Math.round(((doneCount + (quizPassed ? 1 : 0)) / totalSteps) * 100);
  const quizCount = mod.quizCount ?? mod.quiz?.length ?? 0;

  return (
    <>
      <Breadcrumbs items={[{ label: 'Início', href: '/' }, { label: `Módulo ${mod.n}` }]} />
      <div className="mhead">
        <ProgressRing pct={pct} />
        <div>
          <span className="dtag">
            D{mod.domain} · {DOMAINS[mod.domain].n}
          </span>
          <h1 style={{ margin: '4px 0' }}>
            {mod.n}. {mod.title}
          </h1>
          <p style={{ margin: 0 }}>{mod.sub}.</p>
        </div>
      </div>

      <Honeycomb activeId={mod.id} />

      <div className="sec-title">
        <h2>Lições</h2>
        <span className="tag">
          {doneCount} de {mod.lessons.length} concluídas
        </span>
      </div>

      <ol className="tl">
        {mod.lessons.map((lesson, i) => {
          const done = Boolean(state.lessons[`${mod.id}-${lesson.id}`]);
          return (
            <li key={lesson.id} className={done ? 'done' : undefined}>
              <span className="dot">{done ? '✓' : String(i + 1)}</span>
              <Link className="card" href={`/modulos/${mod.id}/${lesson.id}`}>
                <div>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.goal}</p>
                </div>
                <span className={`xpchip${done ? ' got' : ''}`}>{done ? 'feita' : '+XP'}</span>
              </Link>
            </li>
          );
        })}
        <li className={quizPassed ? 'done' : undefined}>
          <span className="dot">{quizPassed ? '✓' : 'Q'}</span>
          <Link className="card" href={`/modulos/${mod.id}/quiz`}>
            <div>
              <h3>Quiz do módulo · {quizCount} questões</h3>
              <p>
                {quizRecord
                  ? `Melhor resultado: ${quizRecord.best}%. ${quizPassed ? 'Aprovado.' : 'Tente passar de 70%.'}`
                  : '10 XP por acerto e bônus de 50 XP ao passar de 70%.'}
              </p>
            </div>
            <span className={`xpchip${quizPassed ? ' got' : ''}`}>
              {quizRecord ? `${quizRecord.best}%` : '+50 XP'}
            </span>
          </Link>
        </li>
      </ol>
    </>
  );
}
