'use client';

import Link from 'next/link';

import { useAppState } from './AppProvider';

export function Topbar({
  menuOpen,
  onToggleMenu,
}: {
  menuOpen: boolean;
  onToggleMenu: () => void;
}) {
  const state = useAppState();
  return (
    <header className="top">
      <button
        className="icon-btn"
        type="button"
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuOpen}
        aria-controls="side"
        onClick={onToggleMenu}
      >
        Menu
      </button>
      <Link className="brand" href="/">
        <span className="logo">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.5-1A4.5 4.5 0 0117 18z" fill="#fff" />
          </svg>
        </span>
        <span>Nuvem Quest</span>
      </Link>
      <span className="mini">{state.xp} XP</span>
    </header>
  );
}
