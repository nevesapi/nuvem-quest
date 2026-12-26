import { describe, expect, it } from 'vitest';

import { dueCards, isMastered, rateCard, type Card } from '../../../src/lib/cards';
import { blankState } from '../../../src/lib/state';

const T0 = 1_700_000_000_000;
const DIA = 864e5;

describe('rateCard', () => {
  it('acertar sobe de caixa e agenda 1, 2, 4 e 7 dias', () => {
    let s = blankState();
    const esperado = [
      [1, 1],
      [2, 2],
      [3, 4],
      [4, 7],
    ] as const;
    for (const [box, dias] of esperado) {
      s = rateCard(s, 'c', true, T0);
      expect(s.cards.c).toBe(box);
      expect(s.cardDue.c).toBe(T0 + dias * DIA);
    }
  });
  it('não passa de C4 e C4 é dominado', () => {
    let s = blankState();
    for (let i = 0; i < 6; i++) s = rateCard(s, 'c', true, T0);
    expect(s.cards.c).toBe(4);
    expect(isMastered(s, 'c')).toBe(true);
  });
  it('errar volta para C1 e libera na hora', () => {
    let s = blankState();
    for (let i = 0; i < 3; i++) s = rateCard(s, 'c', true, T0);
    s = rateCard(s, 'c', false, T0);
    expect(s.cards.c).toBe(1);
    expect(s.cardDue.c).toBe(0);
  });
});

describe('dueCards', () => {
  const pool: Card[] = Array.from({ length: 20 }, (_, i) => ({
    key: `k${i}`,
    t: 't',
    d: 'd',
    m: 'm1',
  }));
  it('limita a rodada a 15 e ignora dominados e agendados', () => {
    let s = blankState();
    for (let i = 0; i < 4; i++) s = rateCard(s, 'k0', true, T0);
    s = rateCard(s, 'k1', true, T0);
    const r = dueCards(s, pool, T0, () => 0.5);
    expect(r).toHaveLength(15);
    expect(r.map((c) => c.key)).not.toContain('k0');
    expect(r.map((c) => c.key)).not.toContain('k1');
  });
  it('volta a oferecer o cartão quando vence', () => {
    const s = rateCard(blankState(), 'k1', true, T0);
    expect(dueCards(s, pool, T0 + DIA, () => 0.5, 20).map((c) => c.key)).toContain('k1');
  });
  it('cartões de caixa menor vêm primeiro', () => {
    const s = rateCard(rateCard(blankState(), 'k5', true, T0), 'k5', true, T0);
    const r = dueCards(s, pool, T0 + 3 * DIA, () => 0.5, 20);
    expect(r.at(-1)?.key).toBe('k5');
  });
});
