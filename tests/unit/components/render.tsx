import { render } from '@testing-library/react';

import { AppProvider } from '@/components/shell/AppProvider';
import {
  createStore,
  STORAGE_KEY,
  type SavedState,
  type StorageLike,
  type Store,
} from '@/lib/state';

import type { ReactElement } from 'react';

export function makeMemoryStorage(initial?: Partial<SavedState>): StorageLike & {
  dados: Record<string, string>;
} {
  const dados: Record<string, string> = {};
  if (initial) {
    dados[STORAGE_KEY] = JSON.stringify(initial);
  }
  return {
    dados,
    getItem: (k) => dados[k] ?? null,
    setItem: (k, v) => {
      dados[k] = v;
    },
  };
}

export function renderWithApp(
  ui: ReactElement,
  initial?: Partial<SavedState>,
): ReturnType<typeof render> & { store: Store; storage: ReturnType<typeof makeMemoryStorage> } {
  const storage = makeMemoryStorage(initial);
  const store = createStore(storage);
  const result = render(<AppProvider store={store}>{ui}</AppProvider>);
  return { ...result, store, storage };
}
