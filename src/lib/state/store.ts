import { migrateState } from './migrate';
import { blankState, STORAGE_KEY, type SavedState } from './schema';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface Store {
  /** Estado atual (imutável: troca de referência a cada mudança, serve a `useSyncExternalStore`). */
  getSnapshot(): SavedState;
  /** Estado neutro para o servidor, evita erro de hidratação. */
  getServerSnapshot(): SavedState;
  subscribe(listener: () => void): () => void;
  /** Lê do armazenamento. Chamar só depois do mount. */
  load(): void;
  update(fn: (s: SavedState) => SavedState): void;
  replace(s: SavedState): void;
}

const SERVER = blankState();

/** Store sobre `localStorage` (ou qualquer `StorageLike`). Falhas de armazenamento são ignoradas, como no site antigo. */
export function createStore(storage: StorageLike | null, now: () => number = Date.now): Store {
  let state = blankState();
  const listeners = new Set<() => void>();

  const salvar = () => {
    try {
      storage?.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* sem armazenamento */
    }
  };
  const avisar = () => {
    for (const l of listeners) l();
  };

  const store: Store = {
    getSnapshot: () => state,
    getServerSnapshot: () => SERVER,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    load() {
      try {
        const raw = storage?.getItem(STORAGE_KEY);
        state = raw ? migrateState(JSON.parse(raw)) : blankState();
      } catch {
        state = blankState();
      }
      if (!state.start) state = { ...state, start: now() };
      avisar();
    },
    update(fn) {
      state = fn(state);
      salvar();
      avisar();
    },
    replace(s) {
      state = s;
      salvar();
      avisar();
    },
  };
  return store;
}
