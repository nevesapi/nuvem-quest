import { moduleCatalog } from '../../content/catalog';
import { DOMAINS } from '../../content/domains';
import { TOPIC_MOD } from '../../content/topic-map';
import { shuffle } from '../quiz/helpers';

import type { DomainId, Question } from '../../content/types';
import type { QStat } from '../state';

export const modOf = (q: Question): string | null =>
  q.mod !== 'bank' ? q.mod : (TOPIC_MOD[q.t ?? ''] ?? null);

export function topicOf(q: Question): string {
  if (q.mod === 'bank') return q.t ?? '';
  const m = moduleCatalog.find((x) => x.id === q.mod);
  return m ? `Módulo ${m.n} · ${m.title}` : q.mod;
}

export interface DomainStat {
  ok: number;
  bad: number;
  seen: number;
  tot: number;
}
export interface TopicStat {
  name: string;
  d: DomainId;
  ok: number;
  bad: number;
  mod: string | null;
}

export function weakStats(all: readonly Question[], qstat: Readonly<Record<string, QStat>>) {
  const dom: Record<DomainId, DomainStat> = {
    1: { ok: 0, bad: 0, seen: 0, tot: 0 },
    2: { ok: 0, bad: 0, seen: 0, tot: 0 },
    3: { ok: 0, bad: 0, seen: 0, tot: 0 },
    4: { ok: 0, bad: 0, seen: 0, tot: 0 },
  };
  const top: Record<string, TopicStat> = {};
  for (const q of all) {
    const s = qstat[q.key];
    const D = dom[q.d];
    D.tot++;
    const tk = topicOf(q);
    const T = (top[tk] ??= { name: tk, d: q.d, ok: 0, bad: 0, mod: modOf(q) });
    if (s) {
      D.seen++;
      D.ok += s.ok;
      D.bad += s.bad;
      T.ok += s.ok;
      T.bad += s.bad;
    }
  }
  return { dom, top: Object.values(top) };
}

/**
 * Escolhe `n` questões para o treino de pontos fracos.
 * Risco = probabilidade de erro com Laplace, ponderada pelo peso do domínio, mais um pouco de sorte.
 * +0,3 se o último foi erro; -0,35 se acertou há menos de 1 dia; -0,05 se nunca respondida.
 * No máximo 3 por tópico.
 */
export function pickWeak(
  all: readonly Question[],
  qstat: Readonly<Record<string, QStat>>,
  n: number,
  now: number,
  filter?: (q: Question) => boolean,
  random: () => number = Math.random,
): Question[] {
  const pontuadas = all
    .filter((q) => !filter || filter(q))
    .map((q) => {
      const s = qstat[q.key];
      const pw = s ? (s.bad + 1) / (s.ok + s.bad + 2) : 0.5;
      let sc = pw * (0.6 + (DOMAINS[q.d].w / 30) * 0.4) + random() * 0.15;
      if (s?.last === false) sc += 0.3;
      if (s?.last === true && now - s.t < 864e5) sc -= 0.35;
      if (!s) sc -= 0.05;
      return { q, sc };
    })
    .sort((a, b) => b.sc - a.sc);
  const porTopico: Record<string, number> = {};
  const saida: Question[] = [];
  for (const x of pontuadas) {
    const k = x.q.t ?? x.q.mod;
    porTopico[k] = (porTopico[k] ?? 0) + 1;
    if (porTopico[k] <= 3) saida.push(x.q);
    if (saida.length >= n) break;
  }
  return shuffle(saida, random);
}
