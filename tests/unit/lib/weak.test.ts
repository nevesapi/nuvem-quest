import { describe, expect, it } from 'vitest';

import { allQuestions } from '../../../src/lib/quiz';
import { modOf, pickWeak, topicOf, weakStats } from '../../../src/lib/weak';

import type { QStat } from '../../../src/lib/state';

const todas = allQuestions();
const AGORA = new Date('2026-03-10T12:00:00').getTime();
const semSorte = () => 0;

describe('weakStats', () => {
  it('soma totais por domínio e acertos e erros', () => {
    const q = todas[200];
    if (!q) throw new Error('banco vazio');
    const { dom } = weakStats(todas, { [q.key]: { ok: 2, bad: 3, last: false, t: AGORA } });
    expect(dom[1].tot + dom[2].tot + dom[3].tot + dom[4].tot).toBe(401);
    expect(dom[q.d].seen).toBe(1);
    expect(dom[q.d].ok).toBe(2);
    expect(dom[q.d].bad).toBe(3);
  });
  it('agrupa por tópico e liga ao módulo', () => {
    const { top } = weakStats(todas, {});
    const t = top.find((x) => x.name === 'Benefícios da nuvem');
    expect(t?.mod).toBe('m1');
  });
});

describe('topicOf e modOf', () => {
  it('questão de módulo vira "Módulo N · título"', () => {
    const q = todas[0];
    expect(q && topicOf(q)).toMatch(/^Módulo 1 · /);
    expect(q && modOf(q)).toBe('m1');
  });
});

describe('pickWeak', () => {
  it('prioriza quem errou por último', () => {
    const alvo = todas.find((q) => q.mod === 'bank');
    if (!alvo) throw new Error('sem banco');
    const st: Record<string, QStat> = {
      [alvo.key]: { ok: 0, bad: 3, last: false, t: AGORA - 9e8 },
    };
    const r = pickWeak(todas, st, 5, AGORA, undefined, semSorte);
    expect(r.map((q) => q.key)).toContain(alvo.key);
  });
  it('acerto há menos de 1 dia empurra a questão para baixo', () => {
    const alvo = todas.find((q) => q.mod === 'bank' && q.d === 3);
    if (!alvo) throw new Error('sem D3');
    const st: Record<string, QStat> = {
      [alvo.key]: { ok: 5, bad: 0, last: true, t: AGORA - 1000 },
    };
    const r = pickWeak(todas, st, 30, AGORA, undefined, semSorte);
    expect(r.map((q) => q.key)).not.toContain(alvo.key);
  });
  it('no máximo 3 por tópico', () => {
    const r = pickWeak(todas, {}, 60, AGORA, undefined, () => 0.5);
    const cont: Record<string, number> = {};
    for (const q of r) cont[q.t ?? q.mod] = (cont[q.t ?? q.mod] ?? 0) + 1;
    expect(Math.max(...Object.values(cont))).toBeLessThanOrEqual(3);
  });
  it('aplica o filtro e respeita n', () => {
    const r = pickWeak(todas, {}, 4, AGORA, (q) => q.d === 4, semSorte);
    expect(r).toHaveLength(4);
    expect(r.every((q) => q.d === 4)).toBe(true);
  });
});
