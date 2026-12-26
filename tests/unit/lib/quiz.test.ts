import { describe, expect, it } from 'vitest';

import { DOMAINS, type Question } from '../../../src/content';
import { allQuestions, isMulti, isRight, rec, sample, shuffle } from '../../../src/lib/quiz';
import { blankState } from '../../../src/lib/state';

/** Gerador pseudoaleatório determinístico (mulberry32). */
function rng(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const unica = { a: 2 };
const multipla = { a: [0, 3] };

describe('isMulti e isRight', () => {
  it('distingue única de múltipla', () => {
    expect(isMulti(unica)).toBe(false);
    expect(isMulti(multipla)).toBe(true);
  });
  it('resposta única', () => {
    expect(isRight(unica, [2])).toBe(true);
    expect(isRight(unica, [1])).toBe(false);
    expect(isRight(unica, [])).toBe(false);
    expect(isRight(unica, [2, 1])).toBe(false);
  });
  it('múltipla: ordem não importa, seleção incompleta ou extra falha', () => {
    expect(isRight(multipla, [3, 0])).toBe(true);
    expect(isRight(multipla, [0])).toBe(false);
    expect(isRight(multipla, [0, 3, 1])).toBe(false);
    expect(isRight(multipla, [0, 1])).toBe(false);
  });
});

describe('allQuestions', () => {
  it('tem 401 questões com chaves únicas', () => {
    const qs = allQuestions();
    expect(qs).toHaveLength(401);
    expect(new Set(qs.map((q) => q.key)).size).toBe(401);
  });
  it('module quiz primeiro (mX-qN), banco depois (bkN)', () => {
    const qs = allQuestions();
    expect(qs[0]?.key).toBe('m1-q0');
    expect(qs.at(-1)?.key).toBe('bk267');
    expect(qs.findIndex((q) => q.key === 'bk0')).toBe(133);
  });
});

describe('rec', () => {
  const dia = new Date('2026-03-10T12:00:00').getTime();
  it('conta acertos e erros e guarda o último resultado', () => {
    let s = rec(blankState(), 'bk1', true, dia);
    s = rec(s, 'bk1', false, dia + 1000);
    expect(s.qstat.bk1).toEqual({ ok: 1, bad: 1, last: false, t: dia + 1000 });
  });
  it('conta a meta diária e zera no dia seguinte', () => {
    let s = rec(blankState(), 'a', true, dia);
    s = rec(s, 'b', true, dia);
    expect(s.daily.n).toBe(2);
    s = rec(s, 'c', true, dia + 864e5);
    expect(s.daily.n).toBe(1);
  });
  it('não altera o estado recebido', () => {
    const s = blankState();
    rec(s, 'x', true, dia);
    expect(s.qstat).toEqual({});
  });
});

describe('sample', () => {
  const todas = allQuestions();
  const contar = (qs: readonly Question[]) =>
    ([1, 2, 3, 4] as const).map((d) => qs.filter((q) => q.d === d).length);

  it.each([20, 40, 65])('respeita os pesos por domínio com %i questões', (n) => {
    const qs = sample(todas, n, rng(n));
    expect(qs).toHaveLength(n);
    const esperado = ([1, 2, 3, 4] as const).map((d) => (n * DOMAINS[d].w) / 100);
    contar(qs).forEach((c, i) => {
      expect(Math.abs(c - (esperado[i] ?? 0))).toBeLessThanOrEqual(1.5);
    });
  });
  it('não repete questão', () => {
    const qs = sample(todas, 65, rng(1));
    expect(new Set(qs.map((q) => q.key)).size).toBe(65);
  });
  it('limita ao tamanho do banco', () => {
    const pequeno = todas.slice(0, 10);
    expect(sample(pequeno, 65, rng(2))).toHaveLength(10);
  });
  it('é determinístico para a mesma semente', () => {
    expect(sample(todas, 20, rng(7)).map((q) => q.key)).toEqual(
      sample(todas, 20, rng(7)).map((q) => q.key),
    );
  });
});

describe('shuffle', () => {
  it('preserva os elementos e não altera a entrada', () => {
    const a = [1, 2, 3, 4, 5];
    const b = shuffle(a, rng(3));
    expect([...b].sort()).toEqual(a);
    expect(a).toEqual([1, 2, 3, 4, 5]);
  });
});
