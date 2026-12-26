import { bank } from './bank';
import { extraLessons, flowsExtra } from './flows-extra';
import { glossary } from './glossary';
import { baseModules } from './modules';
import { officialQuizzes } from './official-quizzes';

import type { Lesson, Module } from './types';

function montarModulos(): readonly Module[] {
  return baseModules.map((m) => {
    const quiz = officialQuizzes[m.id];
    const comQuiz: Module = quiz ? { ...m, quiz } : m;
    const lessons = comQuiz.lessons.map((lesson): Lesson => {
      const patch = flowsExtra.find((p) => p.module === m.id && p.lesson === lesson.id);
      if (!patch) return lesson;
      const resto = Object.fromEntries(
        Object.entries(lesson).filter(([k]) => k !== 'flow'),
      ) as Omit<Lesson, 'flow'>;
      const blocks = [...lesson.blocks];
      for (const { at, block } of patch.blockInserts ?? []) blocks.splice(at, 0, block);
      return { ...resto, blocks, flows: patch.flows };
    });
    const novas = extraLessons.filter((x) => x.module === m.id).map((x) => x.lesson);
    return { ...comQuiz, lessons: [...lessons, ...novas] };
  });
}

/** Módulos prontos para uso: quizzes oficiais aplicados (m4 a m13) e fluxos extras mesclados. */
export const modules: readonly Module[] = montarModulos();

export { bank, glossary, officialQuizzes, flowsExtra, extraLessons };
export { DOMAINS, DOMAIN_IDS } from './domains';
export { TOPIC_MOD } from './topic-map';
export * from './types';
