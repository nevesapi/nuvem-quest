import type { Question } from '../../content/types';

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
