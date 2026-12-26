import { bank } from '../../content/bank';
import { DOMAIN_IDS, DOMAINS } from '../../content/domains';
import { modules } from '../../content/modules-merged';

import { isMulti, isRight, shuffle } from './helpers';
import { rec } from './rec';

import type { DomainId, Question } from '../../content/types';

export { isMulti, isRight, rec, shuffle };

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
