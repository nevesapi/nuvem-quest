import { notFound } from 'next/navigation';

import { ModuleView } from '@/components/lesson/ModuleView';
import { modules } from '@/content';

import type { Metadata } from 'next';

export function generateStaticParams() {
  return modules.map((m) => ({ id: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const mod = modules.find((m) => m.id === id);
  if (!mod) return { title: 'Módulo não encontrado' };
  return {
    title: `Módulo ${mod.n}: ${mod.title}`,
    description: mod.sub,
  };
}

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mod = modules.find((m) => m.id === id);
  if (!mod) notFound();
  return (
    <ModuleView
      mod={{
        id: mod.id,
        n: mod.n,
        domain: mod.domain,
        title: mod.title,
        sub: mod.sub,
        quizCount: mod.quiz?.length ?? 0,
        lessons: mod.lessons.map((l) => ({ id: l.id, title: l.title, goal: l.goal })),
      }}
    />
  );
}
