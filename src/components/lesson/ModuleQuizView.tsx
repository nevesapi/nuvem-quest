'use client';

import { useMemo } from 'react';

import { Quiz, type QuizFinishResult } from '@/components/quiz/Quiz';
import { useAppActions } from '@/components/shell/AppProvider';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';

import type { Module } from '@/content/types';

export function ModuleQuizView({ mod }: { mod: Pick<Module, 'id' | 'n' | 'quiz'> }) {
  const { store, awardXp } = useAppActions();

  const questions = useMemo(
    () =>
      (mod.quiz ?? []).map((q, i) => ({
        ...q,
        key: `${mod.id}-q${i}`,
      })),
    [mod.id, mod.quiz],
  );

  const handleFinish = (result: QuizFinishResult) => {
    store.update((s) => {
      const prev = s.quiz[mod.id];
      if (!prev || result.pct > prev.best) {
        return { ...s, quiz: { ...s.quiz, [mod.id]: { best: result.pct, total: result.total } } };
      }
      return s;
    });
    if (result.pct >= 70) awardXp(`modok-${mod.id}`, 50, 'quiz do módulo aprovado');
    if (result.pct === 100) awardXp(`perf-${mod.id}`, 25, 'gabarito!');
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Mapa', href: '/' },
          { label: `Módulo ${mod.n}`, href: `/modulos/${mod.id}` },
          { label: 'Quiz' },
        ]}
      />
      <h1>Quiz do módulo {mod.n}</h1>
      <p>Feedback a cada resposta. Passe de 70% para fechar o módulo.</p>
      <Quiz
        questions={questions}
        xpKey={`qz-${mod.id}`}
        pts={10}
        title={`Quiz do módulo ${mod.n}`}
        onFinish={handleFinish}
      />
    </>
  );
}
