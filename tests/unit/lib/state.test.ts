import { describe, expect, it, vi } from 'vitest';

import {
  STORAGE_KEY,
  blankState,
  createStore,
  exportBackup,
  importBackup,
  migrateState,
  type StorageLike,
} from '../../../src/lib/state';

const memoria = (
  inicial: Record<string, string> = {},
): StorageLike & { dados: Record<string, string> } => {
  const dados = { ...inicial };
  return {
    dados,
    getItem: (k) => dados[k] ?? null,
    setItem: (k, v) => {
      dados[k] = v;
    },
  };
};

/** Estado como o site antigo salvava (sem campos novos, com acentos). */
const legado = {
  xp: 2675,
  got: { 'lesson-m1-l1': 20 },
  lessons: { 'm1-l1': true },
  quiz: { m1: { best: 87, total: 8 } },
  cards: { 'm1-l1-Computação em nuvem': 2 },
  cardDue: {},
  labs: {},
  exams: [],
  qstat: { bk1: { ok: 1, bad: 0, last: true, t: 1 } },
  iso: true,
  start: 1_700_000_000_000,
  daily: { d: 'Tue Mar 10 2026', n: 3 },
  streak: { last: '2026-03-10', n: 2 },
  theme: 'dark',
};

describe('chave e formato', () => {
  it('usa a chave do site antigo', () => {
    expect(STORAGE_KEY).toBe('nuvem-quest-clf-c02-v1');
  });
  it('estado em branco tem os campos do plano', () => {
    expect(Object.keys(blankState()).sort()).toEqual(
      [
        'xp',
        'got',
        'lessons',
        'quiz',
        'cards',
        'cardDue',
        'labs',
        'exams',
        'qstat',
        'iso',
        'start',
        'daily',
        'streak',
        'theme',
      ].sort(),
    );
  });
});

describe('migrateState', () => {
  it('mantém um estado do site antigo sem perder nada', () => {
    expect(migrateState(legado)).toEqual(legado);
  });
  it('completa campos ausentes e troca tipos inválidos', () => {
    const s = migrateState({ xp: 'muito', got: { a: 1 }, daily: { n: 4 } });
    expect(s.xp).toBe(0);
    expect(s.got).toEqual({ a: 1 });
    expect(s.daily).toEqual({ d: null, n: 4 });
    expect(s.streak).toEqual({ last: null, n: 0 });
  });
  it('lida com lixo', () => {
    expect(migrateState(null)).toEqual(blankState());
    expect(migrateState('x')).toEqual(blankState());
    expect(migrateState([1])).toEqual(blankState());
  });
  it('preserva campos desconhecidos', () => {
    expect((migrateState({ ...legado, futuro: 1 }) as unknown as { futuro: number }).futuro).toBe(
      1,
    );
  });
});

describe('backup NQ1', () => {
  it('ida e volta, com acentos', () => {
    const codigo = exportBackup(migrateState(legado));
    expect(codigo.startsWith('NQ1:')).toBe(true);
    const r = importBackup(codigo);
    expect(r.ok && r.state).toEqual(legado);
  });
  it('lê um código gerado pelo site antigo (btoa(unescape(encodeURIComponent(json))))', () => {
    const antigo = 'NQ1:' + Buffer.from(JSON.stringify(legado), 'utf8').toString('base64');
    const r = importBackup(` ${antigo} \n`);
    expect(r.ok && r.state.cards).toEqual(legado.cards);
  });
  it('rejeita código inválido', () => {
    expect(importBackup('abc')).toEqual({ ok: false, error: 'formato' });
    expect(importBackup('NQ1:@@@')).toEqual({ ok: false, error: 'formato' });
    expect(importBackup('NQ1:' + btoa('não é json'))).toEqual({ ok: false, error: 'formato' });
    expect(importBackup('NQ1:' + btoa(JSON.stringify({ xp: 'a', got: {} })))).toEqual({
      ok: false,
      error: 'conteudo',
    });
    expect(importBackup('NQ1:' + btoa(JSON.stringify({ xp: 1, got: null })))).toEqual({
      ok: false,
      error: 'conteudo',
    });
  });
});

describe('createStore', () => {
  it('lê o que o site antigo salvou, só depois de load()', () => {
    const mem = memoria({ [STORAGE_KEY]: JSON.stringify(legado) });
    const store = createStore(mem);
    expect(store.getSnapshot().xp).toBe(0);
    store.load();
    expect(store.getSnapshot()).toEqual(legado);
  });
  it('servidor sempre recebe o estado neutro', () => {
    const store = createStore(memoria({ [STORAGE_KEY]: JSON.stringify(legado) }));
    store.load();
    expect(store.getServerSnapshot()).toEqual(blankState());
  });
  it('update grava, notifica e troca a referência', () => {
    const mem = memoria();
    const store = createStore(mem, () => 123);
    store.load();
    const ouvinte = vi.fn();
    const sair = store.subscribe(ouvinte);
    const antes = store.getSnapshot();
    store.update((s) => ({ ...s, xp: 10 }));
    expect(store.getSnapshot()).not.toBe(antes);
    expect(ouvinte).toHaveBeenCalledTimes(1);
    expect((JSON.parse(mem.dados[STORAGE_KEY] ?? '{}') as { xp: number }).xp).toBe(10);
    sair();
    store.update((s) => s);
    expect(ouvinte).toHaveBeenCalledTimes(1);
  });
  it('define start na primeira carga', () => {
    const store = createStore(memoria(), () => 999);
    store.load();
    expect(store.getSnapshot().start).toBe(999);
  });
  it('sobrevive a JSON corrompido e a armazenamento que falha', () => {
    const store = createStore(memoria({ [STORAGE_KEY]: '{quebrado' }));
    store.load();
    expect(store.getSnapshot().xp).toBe(0);
    const ruim: StorageLike = {
      getItem: () => {
        throw new Error('bloqueado');
      },
      setItem: () => {
        throw new Error('cheio');
      },
    };
    const s2 = createStore(ruim);
    expect(() => {
      s2.load();
      s2.update((s) => ({ ...s, xp: 1 }));
    }).not.toThrow();
    expect(s2.getSnapshot().xp).toBe(1);
  });
  it('replace troca o estado (importação de backup)', () => {
    const store = createStore(memoria());
    store.replace(migrateState(legado));
    expect(store.getSnapshot().xp).toBe(2675);
  });
});
