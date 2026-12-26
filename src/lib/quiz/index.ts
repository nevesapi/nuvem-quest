import { DOMAIN_IDS, DOMAINS, bank, modules, type DomainId, type Question } from '../../content';

import type { SavedState } from '../state';

export const isMulti = (q: Pick<Question, 'a'>): boolean => Array.isArray(q.a);

/** Resposta certa só se a seleção tiver o mesmo tamanho e todos os índices corretos. */
export function isRight(q: Pick<Question, 'a'>, picks: readonly number[]): boolean {
  const certas: readonly number[] = typeof q.a === 'number' ? [q.a] : q.a;
  return picks.length === certas.length && certas.every((x) => picks.includes(x));
}

export function shuffle<T>(arr: readonly T[], random: () => number = Math.random): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

let cache: readonly Question[] | null = null;

interface Fonte {
  readonly mod: string;
  readonly key: string;
  readonly d: DomainId;
  readonly t?: string;
  readonly q: string;
  readonly o: readonly string[];
  readonly a: number | readonly number[];
  readonly e: string;
}

const montar = ({ a, ...resto }: Fonte): Question =>
  typeof a === 'number' ? { ...resto, a } : { ...resto, a };

/** Todas as questões: quizzes dos módulos (`mX-qN`) e depois o banco (`bk<n>`). */
export function allQuestions(): readonly Question[] {
  cache ??= [
    ...modules.flatMap((m) =>
      (m.quiz ?? []).map((q, i) =>
        montar({
          mod: m.id,
          key: `${m.id}-q${i}`,
          d: q.d ?? m.domain,
          q: q.q,
          o: q.o,
          a: q.a,
          e: q.e,
        }),
      ),
    ),
    ...bank.map((q) => montar({ ...q, mod: 'bank' })),
  ];
  return cache;
}

/** Registra uma resposta em `qstat` e na meta diária. */
export function rec(s: SavedState, key: string, ok: boolean, now: number): SavedState {
  const hoje = new Date(now).toDateString();
  const daily = s.daily.d === hoje ? { d: hoje, n: s.daily.n + 1 } : { d: hoje, n: 1 };
  const antes = s.qstat[key] ?? { ok: 0, bad: 0, last: null, t: 0 };
  return {
    ...s,
    daily,
    start: s.start ?? now,
    qstat: {
      ...s.qstat,
      [key]: { ok: antes.ok + (ok ? 1 : 0), bad: antes.bad + (ok ? 0 : 1), last: ok, t: now },
    },
  };
}

/** Sorteia `n` questões respeitando os pesos 24/30/34/12; completa com as sobras se faltar. */
export function sample(
  pool: readonly Question[],
  n: number,
  random: () => number = Math.random,
): Question[] {
  const want = {} as Record<DomainId, number>;
  let total = 0;
  for (const d of DOMAIN_IDS) {
    want[d] = Math.round((n * DOMAINS[d].w) / 100);
    total += want[d];
  }
  want[3] += n - total;
  const pick: Question[] = [];
  const left: Question[] = [];
  for (const d of DOMAIN_IDS) {
    const doDominio = shuffle(
      pool.filter((q) => q.d === d),
      random,
    );
    pick.push(...doDominio.slice(0, want[d]));
    left.push(...doDominio.slice(want[d]));
  }
  const falta = Math.min(n, pool.length) - pick.length;
  if (falta > 0) pick.push(...shuffle(left, random).slice(0, falta));
  return shuffle(pick, random).slice(0, n);
}
