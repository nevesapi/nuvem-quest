/** Mapeia hashes antigos do site estático (ex.: `#m1-l2`) para as rotas do Next.js. */
export function resolveLegacyHash(hash: string): string | null {
  const clean = hash.replace(/^#/, '').trim();
  if (!clean) return null;

  const fixos: Record<string, string> = {
    home: '/',
    cards: '/cartoes',
    glossario: '/servicos',
    labs: '/labs',
    simulado: '/simulado',
    fracos: '/pontos-fracos',
    plano: '/plano',
    termos: '/termos',
    privacidade: '/privacidade',
    cookies: '/cookies',
    aviso: '/aviso',
  };
  if (fixos[clean]) return fixos[clean];

  const quiz = /^m(\d+)-quiz$/.exec(clean);
  if (quiz) return `/modulos/m${quiz[1]}/quiz`;

  const licao = /^m(\d+)-(l\d+)$/.exec(clean);
  if (licao) return `/modulos/m${licao[1]}/${licao[2]}`;

  const modulo = /^m(\d+)$/.exec(clean);
  if (modulo) return `/modulos/m${modulo[1]}`;

  const lab = /^lab-(ec2|s3|iam)$/.exec(clean);
  if (lab) return `/labs/${lab[1]}`;

  return null;
}
