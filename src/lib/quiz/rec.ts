import type { SavedState } from '../state';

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
