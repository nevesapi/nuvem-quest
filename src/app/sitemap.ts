import { modules } from '@/content';
import { LABS } from '@/content/labs';
import { LEGAL_SLUGS } from '@/content/legal';

import type { MetadataRoute } from 'next';

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://nuvem-quest.vercel.app');

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: readonly { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    { path: '/cartoes', priority: 0.8 },
    { path: '/servicos', priority: 0.8 },
    { path: '/labs', priority: 0.8 },
    { path: '/simulado', priority: 0.9 },
    { path: '/pontos-fracos', priority: 0.7 },
    { path: '/plano', priority: 0.7 },
    ...LABS.map((l) => ({ path: `/labs/${l.id}`, priority: 0.7 })),
    ...LEGAL_SLUGS.map((s) => ({ path: `/${s}`, priority: 0.3 })),
  ];

  const modulePaths = modules.flatMap((m) => [
    { path: `/modulos/${m.id}`, priority: 0.85 },
    { path: `/modulos/${m.id}/quiz`, priority: 0.75 },
    ...m.lessons.map((l) => ({ path: `/modulos/${m.id}/${l.id}`, priority: 0.7 })),
  ]);

  return [...staticPaths, ...modulePaths].map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: 'monthly',
    priority,
  }));
}
