'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { resolveLegacyHash } from '@/lib/routes/legacy-hash';

/** Redireciona links antigos com hash (ex.: `#m1-l2`) para a rota nova do App Router. */
export function HashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const check = () => {
      const target = resolveLegacyHash(window.location.hash);
      if (target) router.replace(target);
    };
    check();
    window.addEventListener('hashchange', check);
    return () => {
      window.removeEventListener('hashchange', check);
    };
  }, [router]);

  return null;
}
