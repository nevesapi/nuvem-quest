/** Chave do `localStorage`. Não pode mudar: é o que preserva o progresso já salvo. */
export const STORAGE_KEY = 'nuvem-quest-clf-c02-v1';

export interface QStat {
  ok: number;
  bad: number;
  /** Resultado da última resposta. */
  last: boolean | null;
  /** Instante da última resposta (ms). */
  t: number;
}

export interface ExamRecord {
  date: string;
  n: number;
  pct: number;
  est: number | string;
  [extra: string]: unknown;
}

/** Formato salvo, idêntico ao do site antigo. */
export interface SavedState {
  xp: number;
  got: Record<string, number>;
  lessons: Record<string, unknown>;
  quiz: Record<string, { best: number; total: number }>;
  cards: Record<string, number>;
  labs: Record<string, unknown>;
  exams: ExamRecord[];
  qstat: Record<string, QStat>;
  cardDue: Record<string, number>;
  iso: boolean;
  start: number | null;
  daily: { d: string | null; n: number };
  streak: { last: string | null; n: number };
  theme: string | null;
}

export function blankState(): SavedState {
  return {
    xp: 0,
    got: {},
    lessons: {},
    quiz: {},
    cards: {},
    labs: {},
    exams: [],
    qstat: {},
    cardDue: {},
    iso: true,
    start: null,
    daily: { d: null, n: 0 },
    streak: { last: null, n: 0 },
    theme: null,
  };
}
