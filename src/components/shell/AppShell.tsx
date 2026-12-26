'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import { ConfettiLayer, ToastBanner } from './AppProvider';
import { Footer } from './Footer';
import { HashRedirect } from './HashRedirect';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const menuOpen = menuOpenPath === pathname;
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = progressRef.current;
      if (!el) return;
      const d = document.documentElement;
      const max = d.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      el.style.width = `${pct}%`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  const closeMenu = () => {
    setMenuOpenPath(null);
  };

  return (
    <>
      <a className="sr" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div id="rp" ref={progressRef} aria-hidden="true" />
      <ConfettiLayer />
      <HashRedirect />
      <div className={`app${menuOpen ? ' menu' : ''}`}>
        <Sidebar onNavigate={closeMenu} />
        <div className="scrim" aria-hidden="true" onClick={closeMenu} />
        <div className="content">
          <Topbar
            menuOpen={menuOpen}
            onToggleMenu={() => {
              setMenuOpenPath((prev) => (prev === pathname ? null : pathname));
            }}
          />
          <main id="conteudo">
            <div className="wrap view">{children}</div>
          </main>
          <Footer />
        </div>
      </div>
      <ToastBanner />
    </>
  );
}
