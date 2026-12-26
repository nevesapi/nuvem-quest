'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { AnimatedFlow } from '@/components/flow/AnimatedFlow';
import { LessonGame } from '@/components/games/LessonGame';
import { Quiz } from '@/components/quiz/Quiz';
import { useAppActions, useAppState } from '@/components/shell/AppProvider';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';

import { BlockRenderer } from './BlockRenderer';

import type { Lesson, Module } from '@/content/types';
import type { MouseEvent } from 'react';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

export type LessonModuleSummary = Pick<Module, 'id' | 'n' | 'title'> & {
  readonly lessons: readonly { readonly id: string }[];
};

export function LessonView({
  mod,
  lesson,
  index,
}: {
  mod: LessonModuleSummary;
  lesson: Lesson;
  index: number;
}) {
  const router = useRouter();
  const state = useAppState();
  const { store, awardXp, burst } = useAppActions();

  const key = `${mod.id}-${lesson.id}`;
  const flows = lesson.flows ?? (lesson.flow ? [lesson.flow] : []);
  const lessonDone = Boolean(state.lessons[key]);
  const flowsDone =
    flows.length > 0 && flows.every((_, k) => Boolean(state.got[`flow-${key}-${k}`]));
  const gameDone = Boolean(state.got[`game-${key}`]);
  const checkDone = Boolean(state.got[`chk-${key}-0`]);

  const prevLesson = index > 0 ? mod.lessons[index - 1] : undefined;
  const nextLesson = index + 1 < mod.lessons.length ? mod.lessons[index + 1] : undefined;
  const nextHref = nextLesson ? `/modulos/${mod.id}/${nextLesson.id}` : `/modulos/${mod.id}/quiz`;

  let sectionNo = 0;
  const verNo = flows.length > 0 ? ++sectionNo : 0;
  const gameNo = ++sectionNo;
  const checkNo = lesson.check && lesson.check.length > 0 ? ++sectionNo : 0;

  const handleFinish = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    store.update((s) => ({ ...s, lessons: { ...s.lessons, [key]: 1 } }));
    awardXp(`les-${key}`, 15, 'lição concluída');
    burst(rect.left + rect.width / 2, rect.top, 26);
    setTimeout(() => {
      router.push(nextHref);
    }, 650);
  };

  return (
    <div className="lesson">
      <Breadcrumbs
        items={[
          { label: 'Início', href: '/' },
          { label: `Módulo ${mod.n}`, href: `/modulos/${mod.id}` },
          { label: lesson.title },
        ]}
      />
      <span className="tag">
        Lição {index + 1} de {mod.lessons.length} · {mod.title}
      </span>
      <h1 id="top">{lesson.title}</h1>

      <div className="stepper" role="group" aria-label="Etapas da lição">
        <button
          type="button"
          className={lessonDone ? 'ok' : undefined}
          onClick={() => {
            scrollToSection('top');
          }}
        >
          {lessonDone ? '✓ ' : ''}Ler
        </button>
        {flows.length > 0 ? (
          <button
            type="button"
            className={flowsDone ? 'ok' : undefined}
            onClick={() => {
              scrollToSection('sec-ver');
            }}
          >
            {flowsDone ? '✓ ' : ''}Ver
          </button>
        ) : null}
        <button
          type="button"
          className={gameDone ? 'ok' : undefined}
          onClick={() => {
            scrollToSection('sec-jogo');
          }}
        >
          {gameDone ? '✓ ' : ''}Jogar
        </button>
        {lesson.check && lesson.check.length > 0 ? (
          <button
            type="button"
            className={checkDone ? 'ok' : undefined}
            onClick={() => {
              scrollToSection('sec-teste');
            }}
          >
            {checkDone ? '✓ ' : ''}Testar
          </button>
        ) : null}
      </div>

      <div className="goal">
        <b>Objetivo: </b>
        {lesson.goal}
      </div>

      <BlockRenderer blocks={lesson.blocks} />

      {flows.length > 0 ? (
        <section className="block" id="sec-ver">
          <div className="head">
            <span className="no">{verNo}</span>
            <h3>Veja funcionando</h3>
            <span className={`xpchip${flowsDone ? ' got' : ''}`}>
              {flowsDone ? 'XP coletado' : `+${10 * flows.length} XP`}
            </span>
          </div>
          {flows.map((flow, k) => (
            <div key={`${flow.title}-${k}`} style={k > 0 ? { marginTop: 18 } : undefined}>
              {flows.length > 1 ? (
                <p className="tag" style={{ margin: '0 0 8px' }}>
                  {flow.title}
                </p>
              ) : null}
              <AnimatedFlow flow={flow} flowKey={`${key}-${k}`} />
            </div>
          ))}
        </section>
      ) : null}

      <section className="block" id="sec-jogo">
        <div className="head">
          <span className="no">{gameNo}</span>
          <h3>Jogue: {lesson.game.title}</h3>
          <span className={`xpchip${gameDone ? ' got' : ''}`}>
            {gameDone ? 'XP coletado' : '+20 XP'}
          </span>
        </div>
        <LessonGame game={lesson.game} gameKey={key} />
      </section>

      {lesson.check && lesson.check.length > 0 ? (
        <section className="block" id="sec-teste">
          <div className="head">
            <span className="no">{checkNo}</span>
            <h3>Teste rápido</h3>
            <span className={`xpchip${checkDone ? ' got' : ''}`}>
              {checkDone ? 'XP coletado' : `+${5 * lesson.check.length} XP`}
            </span>
          </div>
          <Quiz
            questions={lesson.check}
            xpKey={`chk-${key}`}
            label="Teste"
            pts={5}
            title="Teste rápido"
          />
        </section>
      ) : null}

      <div className="pager">
        {prevLesson ? (
          <Link className="btn ghost" href={`/modulos/${mod.id}/${prevLesson.id}`} prefetch={false}>
            ← Lição anterior
          </Link>
        ) : (
          <Link className="btn ghost" href={`/modulos/${mod.id}`} prefetch={false}>
            ← Módulo
          </Link>
        )}
        <button className="btn pri" type="button" onClick={handleFinish}>
          {lessonDone ? 'Lição concluída ✓' : 'Concluir lição (+15 XP)'}
        </button>
      </div>
    </div>
  );
}
