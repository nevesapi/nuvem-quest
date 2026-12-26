import type { SavedState } from '../state';

export const RANKS: readonly (readonly [number, string])[] = [
  [0, 'Explorador'],
  [150, 'Aprendiz de Nuvem'],
  [400, 'Operador'],
  [800, 'Construtor'],
  [1300, 'Arquiteto Jr.'],
  [1900, 'Arquiteto'],
  [2600, 'Cloud Practitioner'],
];

/** Meta diária de questões. */
export const DAILY_GOAL = 15;

const DIA_MS = 864e5;

export function rankIdx(xp: number): number {
  let i = 0;
  RANKS.forEach((r, k) => {
    if (xp >= r[0]) i = k;
  });
  return i;
}

/** Quantas questões foram respondidas hoje (dia local). */
export function todayCount(s: SavedState, now: number): number {
  return s.daily.d === new Date(now).toDateString() ? s.daily.n : 0;
}

/** Atualiza a sequência de dias seguidos (datas em UTC, como no site antigo). */
export function touchStreak(s: SavedState, now: number): SavedState {
  const hoje = new Date(now).toISOString().slice(0, 10);
  if (s.streak.last === hoje) return s;
  const ontem = new Date(now - DIA_MS).toISOString().slice(0, 10);
  return { ...s, streak: { last: hoje, n: s.streak.last === ontem ? s.streak.n + 1 : 1 } };
}

export interface AwardResult {
  readonly state: SavedState;
  readonly awarded: boolean;
  readonly rankUp: boolean;
}

/** Concede XP uma única vez por chave. */
export function award(s: SavedState, key: string, xp: number, now: number): AwardResult {
  if (key in s.got) return { state: s, awarded: false, rankUp: false };
  const antes = rankIdx(s.xp);
  const novo = touchStreak({ ...s, got: { ...s.got, [key]: xp }, xp: s.xp + xp }, now);
  return { state: novo, awarded: true, rankUp: rankIdx(novo.xp) > antes };
}
