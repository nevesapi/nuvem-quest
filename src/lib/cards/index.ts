import type { SavedState } from '../state';

/** Dias até a próxima revisão por caixa (C0 só existe antes da primeira resposta). */
export const INTERVALS_DAYS: readonly number[] = [0, 1, 2, 4, 7];
export const MAX_BOX = 4;
export const ROUND_SIZE = 15;

const DIA_MS = 864e5;

export interface Card {
  readonly key: string;
  readonly t: string;
  readonly d: string;
  /** Id do módulo ou `gl` (glossário). */
  readonly m: string;
}

export const boxOf = (s: SavedState, key: string): number => s.cards[key] ?? 0;

/** Acertar sobe uma caixa (até C4) e agenda a revisão; errar volta para C1 e libera na hora. */
export function rateCard(s: SavedState, key: string, ok: boolean, now: number): SavedState {
  const box = ok ? Math.min(MAX_BOX, boxOf(s, key) + 1) : 1;
  const due = ok ? now + (INTERVALS_DAYS[box] ?? 0) * DIA_MS : 0;
  return { ...s, cards: { ...s.cards, [key]: box }, cardDue: { ...s.cardDue, [key]: due } };
}

export const isMastered = (s: SavedState, key: string): boolean => boxOf(s, key) >= MAX_BOX;

/** Cartões de uma rodada: menores caixas primeiro, só os vencidos e não dominados. */
export function dueCards(
  s: SavedState,
  pool: readonly Card[],
  now: number,
  random: () => number = Math.random,
  size: number = ROUND_SIZE,
): Card[] {
  return pool
    .slice()
    .sort((a, b) => boxOf(s, a.key) - boxOf(s, b.key) || random() - 0.5)
    .filter((c) => boxOf(s, c.key) < MAX_BOX && (s.cardDue[c.key] ?? 0) <= now)
    .slice(0, size);
}
