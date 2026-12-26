import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { bank, glossary, modules } from '../../../src/content';
import { EXPECTED, validateContent, validateGlossary } from '../../../src/content/validate';
import { allQuestions } from '../../../src/lib/quiz';

interface Referencia {
  questoes: { key: string; d: number; a: number | number[]; h: string }[];
  modulos: { id: string; licoes: string[] }[];
  glossario: string[];
  fluxos: { id: string; h: string }[];
}
const ref = JSON.parse(
  readFileSync(path.join(import.meta.dirname, '../../fixtures/legacy-referencia.json'), 'utf8'),
) as Referencia;
const hash = (...partes: string[]) =>
  createHash('sha256').update(partes.join('\u0000')).digest('hex').slice(0, 16);

describe('conteúdo', () => {
  it('passa na validação do plano', () => {
    expect([...validateContent(), ...validateGlossary(glossary)]).toEqual([]);
  });

  it('tem 401 questões, 13 módulos e 114 termos', () => {
    expect(allQuestions()).toHaveLength(EXPECTED.questions);
    expect(bank).toHaveLength(EXPECTED.bank);
    expect(modules).toHaveLength(EXPECTED.modules);
    expect(glossary).toHaveLength(EXPECTED.glossary);
  });

  it('mantém as chaves de questão, domínios e gabaritos idênticos ao site antigo', () => {
    const atuais = allQuestions().map((q) => ({ key: q.key, d: q.d, a: q.a }));
    expect(atuais).toEqual(ref.questoes.map(({ key, d, a }) => ({ key, d, a })));
  });

  it('mantém enunciados, alternativas e explicações idênticos ao site antigo', () => {
    const atuais = allQuestions().map((q) => hash(q.q, ...q.o, q.e));
    expect(atuais).toEqual(ref.questoes.map((q) => q.h));
  });

  it('chaves do banco são bk0..bk267 na ordem de declaração', () => {
    expect(bank.map((q) => q.key)).toEqual(Array.from({ length: 268 }, (_, i) => `bk${i}`));
  });

  it('chaves de módulo seguem mX-qN', () => {
    const doModulo = allQuestions().filter((q) => q.mod !== 'bank');
    expect(doModulo.every((q) => new RegExp(`^${q.mod}-q\\d+$`).test(q.key))).toBe(true);
  });

  it('mantém módulos, lições, glossário e fluxos do site antigo', () => {
    expect(modules.map((m) => ({ id: m.id, licoes: m.lessons.map((l) => l.id) }))).toEqual(
      ref.modulos,
    );
    expect(glossary.map((g) => g.n)).toEqual(ref.glossario);
    const fluxos = modules.flatMap((m) =>
      m.lessons.flatMap((l) =>
        (l.flows ?? (l.flow ? [l.flow] : [])).map((f, i) => `${m.id}-${l.id}-${String(i)}`),
      ),
    );
    expect(fluxos).toEqual(ref.fluxos.map((f) => f.id));
  });

  it('a primeira alternativa do banco é a correta (única: índice 0; múltipla: 0..n-1)', () => {
    for (const q of bank) {
      const a = typeof q.a === 'number' ? [q.a] : q.a;
      expect(a).toEqual(a.map((_, i) => i));
    }
  });

  it('quizzes oficiais ficam só em m4 a m13', () => {
    const comQuiz = modules.filter((m) => m.quiz).map((m) => m.id);
    expect(comQuiz).toEqual([
      'm1',
      'm2',
      'm3',
      ...Array.from({ length: 10 }, (_, i) => `m${i + 4}`),
    ]);
  });
});
