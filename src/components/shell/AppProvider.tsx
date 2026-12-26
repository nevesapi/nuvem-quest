'use client';

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from 'react';

import { rec } from '@/lib/quiz/rec';
import { createStore, type SavedState, type Store } from '@/lib/state';
import { RANKS, award, rankIdx } from '@/lib/xp';

interface Particle {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly color: string;
  readonly dx: number;
  readonly dy: number;
  readonly rot: number;
}

export interface AppActions {
  readonly store: Store;
  readonly hydrated: boolean;
  readonly now: number;
  readonly toast: (msg: string) => void;
  readonly burst: (x: number, y: number, count?: number) => void;
  readonly awardXp: (key: string, xp: number, msg?: string) => boolean;
  readonly recordQuestion: (key: string, ok: boolean) => void;
  readonly setTheme: (theme: 'light' | 'dark') => void;
}

interface AppContextValue {
  readonly state: SavedState;
  readonly actions: AppActions;
  readonly toastMsg: string;
  readonly toastVisible: boolean;
  readonly particles: readonly Particle[];
}

const AppContext = createContext<AppContextValue | null>(null);

const CONFETTI_COLORS = ['#4ade80', '#22d3ee', '#2563eb', '#ff9900', '#8c4fff'] as const;

const emptySubscribe = () => () => {
  /* sem assinatura */
};

let cachedClientNow: number | null = null;
function getClientNow(): number {
  cachedClientNow ??= Date.now();
  return cachedClientNow;
}

let singletonStore: Store | null = null;
function getClientStore(): Store {
  singletonStore ??= createStore(typeof window === 'undefined' ? null : window.localStorage);
  return singletonStore;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function AppProvider({
  children,
  store: injectedStore,
}: {
  children: ReactNode;
  store?: Store;
}) {
  const store = useMemo(() => injectedStore ?? getClientStore(), [injectedStore]);
  const state = useSyncExternalStore(
    (listener) => store.subscribe(listener),
    () => store.getSnapshot(),
    () => store.getServerSnapshot(),
  );
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const now = useSyncExternalStore(emptySubscribe, getClientNow, () => 0);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [particles, setParticles] = useState<readonly Particle[]>([]);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const particleIdRef = useRef(0);

  useEffect(() => {
    store.load();
  }, [store]);

  useEffect(() => {
    if (!hydrated) return;
    if (state.theme === 'light' || state.theme === 'dark') {
      document.documentElement.dataset.theme = state.theme;
    }
  }, [hydrated, state.theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  const burst = useCallback((x: number, y: number, count = 18) => {
    if (prefersReducedMotion()) return;
    const batch: Particle[] = [];
    for (let k = 0; k < count; k++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 90 + Math.random() * 190;
      particleIdRef.current += 1;
      batch.push({
        id: particleIdRef.current,
        x,
        y,
        color: CONFETTI_COLORS[k % CONFETTI_COLORS.length] ?? '#4ade80',
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed - 60 + 170,
        rot: Math.random() * 720 - 360,
      });
    }
    const ids = new Set(batch.map((p) => p.id));
    setParticles((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1300);
  }, []);

  const awardXp = useCallback(
    (key: string, xp: number, msg?: string): boolean => {
      const outcome = { granted: false, rankedUp: false, newRankName: '' };
      store.update((current) => {
        const res = award(current, key, xp, Date.now());
        if (!res.awarded) return current;
        outcome.granted = true;
        outcome.rankedUp = res.rankUp;
        outcome.newRankName = RANKS[rankIdx(res.state.xp)]?.[1] ?? '';
        return res.state;
      });
      if (!outcome.granted) return false;
      toast(
        outcome.rankedUp
          ? `Novo rank: ${outcome.newRankName} (+${xp} XP)`
          : `+${xp} XP${msg ? ` · ${msg}` : ''}`,
      );
      if (typeof window !== 'undefined') {
        if (outcome.rankedUp) burst(window.innerWidth / 2, window.innerHeight / 3, 60);
        else if (xp >= 10) burst(window.innerWidth / 2, window.innerHeight - 70, 14);
      }
      return true;
    },
    [burst, store, toast],
  );

  const recordQuestion = useCallback(
    (key: string, ok: boolean) => {
      store.update((current) => rec(current, key, ok, Date.now()));
    },
    [store],
  );

  const setTheme = useCallback(
    (theme: 'light' | 'dark') => {
      document.documentElement.dataset.theme = theme;
      store.update((current) => ({ ...current, theme }));
    },
    [store],
  );

  const actions = useMemo<AppActions>(
    () => ({ store, hydrated, now, toast, burst, awardXp, recordQuestion, setTheme }),
    [store, hydrated, now, toast, burst, awardXp, recordQuestion, setTheme],
  );

  const value = useMemo<AppContextValue>(
    () => ({ state, actions, toastMsg, toastVisible, particles }),
    [state, actions, toastMsg, toastVisible, particles],
  );

  return <AppContext value={value}>{children}</AppContext>;
}

export function useAppContext(): AppContextValue {
  const ctx = use(AppContext);
  if (!ctx) throw new Error('useAppContext deve ser usado dentro de AppProvider');
  return ctx;
}

export function useAppState(): SavedState {
  return useAppContext().state;
}

export function useAppActions(): AppActions {
  return useAppContext().actions;
}

export function ToastBanner() {
  const { toastMsg, toastVisible } = useAppContext();
  return (
    <div className={`toast${toastVisible ? ' on' : ''}`} role="status" aria-live="polite">
      {toastMsg}
    </div>
  );
}

export function ConfettiLayer() {
  const { particles } = useAppContext();
  return (
    <div id="fx" aria-hidden="true">
      {particles.map((p) => {
        const style = {
          left: `${p.x}px`,
          top: `${p.y}px`,
          background: p.color,
          '--dx': `${p.dx}px`,
          '--dy': `${p.dy}px`,
          '--rot': `${p.rot}deg`,
        } as CSSProperties;
        return <span key={p.id} style={style} />;
      })}
    </div>
  );
}
