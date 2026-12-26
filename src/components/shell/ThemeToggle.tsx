'use client';

import { useAppActions, useAppState } from './AppProvider';

function detectSystemTheme(): 'light' | 'dark' {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme;
    if (attr === 'light' || attr === 'dark') return attr;
  }
  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: light)').matches
  ) {
    return 'light';
  }
  return 'dark';
}

export function ThemeToggle() {
  const state = useAppState();
  const { hydrated, setTheme } = useAppActions();

  let activeTheme: 'light' | 'dark' = 'dark';
  if (hydrated) {
    if (state.theme === 'light' || state.theme === 'dark') {
      activeTheme = state.theme;
    } else {
      activeTheme = detectSystemTheme();
    }
  }
  const isDark = activeTheme === 'dark';

  const handleToggle = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      className="icon-btn theme-btn"
      type="button"
      onClick={handleToggle}
      aria-label={
        isDark
          ? 'Tema escuro ativo. Alternar para o tema claro'
          : 'Tema claro ativo. Alternar para o tema escuro'
      }
    >
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isDark ? (
          <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.2 5.2L7 7M17 17l1.8 1.8M18.8 5.2L17 7M7 17l-1.8 1.8" />
          </>
        )}
      </svg>
      <span>{isDark ? 'Escuro' : 'Claro'}</span>
    </button>
  );
}
