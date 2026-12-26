import { describe, expect, it } from 'vitest';

import { blankState } from '../../../src/lib/state';
import { DAILY_GOAL, RANKS, award, rankIdx, todayCount, touchStreak } from '../../../src/lib/xp';

const HOJE = new Date('2026-03-10T15:00:00Z').getTime();
const DIA = 864e5;

describe('ranks', () => {
  it('muda nos limiares', () => {
    expect(rankIdx(0)).toBe(0);
    expect(rankIdx(149)).toBe(0);
    expect(rankIdx(150)).toBe(1);
    expect(rankIdx(2599)).toBe(5);
    expect(rankIdx(2600)).toBe(6);
    expect(RANKS[6]?.[1]).toBe('Cloud Practitioner');
  });
});

describe('award', () => {
  it('concede só uma vez por chave', () => {
    const a = award(blankState(), 'lesson-m1-l1', 20, HOJE);
    expect(a.awarded).toBe(true);
    expect(a.state.xp).toBe(20);
    const b = award(a.state, 'lesson-m1-l1', 20, HOJE);
    expect(b.awarded).toBe(false);
    expect(b.state.xp).toBe(20);
  });
  it('avisa troca de rank', () => {
    const s = { ...blankState(), xp: 140 };
    expect(award(s, 'k', 20, HOJE).rankUp).toBe(true);
    expect(award(s, 'k', 5, HOJE).rankUp).toBe(false);
  });
  it('não altera o estado de entrada', () => {
    const s = blankState();
    award(s, 'k', 10, HOJE);
    expect(s.xp).toBe(0);
    expect(s.got).toEqual({});
  });
});

describe('sequência de dias', () => {
  it('começa em 1, soma no dia seguinte, reinicia após pausa e não muda no mesmo dia', () => {
    let s = touchStreak(blankState(), HOJE);
    expect(s.streak.n).toBe(1);
    expect(touchStreak(s, HOJE + 1000)).toBe(s);
    s = touchStreak(s, HOJE + DIA);
    expect(s.streak.n).toBe(2);
    s = touchStreak(s, HOJE + 4 * DIA);
    expect(s.streak.n).toBe(1);
  });
});

describe('meta diária', () => {
  it('vale 15 e conta só o dia de hoje', () => {
    expect(DAILY_GOAL).toBe(15);
    const s = { ...blankState(), daily: { d: new Date(HOJE).toDateString(), n: 7 } };
    expect(todayCount(s, HOJE)).toBe(7);
    expect(todayCount(s, HOJE + 2 * DIA)).toBe(0);
  });
});
