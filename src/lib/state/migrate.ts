import { blankState, type SavedState } from './schema';

/**
 * Versão do formato salvo. O formato atual (1) é o do site antigo e não grava número de versão.
 * Quando o formato mudar, aumente esta constante, grave `v` no estado e acrescente a função
 * correspondente em `MIGRATIONS` (índice = versão de origem).
 */
export const STATE_VERSION = 1;

type Raw = Record<string, unknown>;
const MIGRATIONS: readonly ((raw: Raw) => Raw)[] = [];

const isObject = (x: unknown): x is Raw => typeof x === 'object' && x !== null && !Array.isArray(x);

/**
 * Normaliza qualquer estado salvo (site antigo ou atual) para o formato vigente.
 * Campos ausentes recebem o valor padrão; campos com tipo errado também.
 * Campos desconhecidos são preservados.
 */
export function migrateState(input: unknown): SavedState {
  let raw: Raw = isObject(input) ? { ...input } : {};
  const versao = typeof raw.v === 'number' ? raw.v : 1;
  for (let v = versao; v < STATE_VERSION; v++) raw = MIGRATIONS[v - 1]?.(raw) ?? raw;

  const base = blankState();
  const out: Raw = { ...base, ...raw };
  const tipos: Record<string, (x: unknown) => boolean> = {
    xp: (x) => typeof x === 'number' && Number.isFinite(x),
    got: isObject,
    lessons: isObject,
    quiz: isObject,
    cards: isObject,
    labs: isObject,
    exams: Array.isArray,
    qstat: isObject,
    cardDue: isObject,
    iso: (x) => typeof x === 'boolean',
    start: (x) => x === null || typeof x === 'number',
    daily: isObject,
    streak: isObject,
    theme: (x) => x === null || typeof x === 'string',
  };
  const padrao = base as unknown as Raw;
  for (const campo of Object.keys(tipos)) {
    if (!tipos[campo]?.(out[campo])) out[campo] = padrao[campo];
  }
  out.daily = { ...base.daily, ...(out.daily as Raw) };
  out.streak = { ...base.streak, ...(out.streak as Raw) };
  return out as unknown as SavedState;
}
