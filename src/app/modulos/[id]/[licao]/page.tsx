import { notFound } from 'next/navigation';

import { LessonView } from '@/components/lesson/LessonView';
import { modules } from '@/content';

import type { Metadata } from 'next';

export function generateStaticParams() {
  return modules.flatMap((m) => m.lessons.map((l) => ({ id: m.id, licao: l.id })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string; licao: string }>;
}): Promise<Metadata> {
  const { id, licao } = await params;
  const mod = modules.find((m) => m.id === id);
  const lesson = mod?.lessons.find((l) => l.id === licao);
  if (!mod || !lesson) return { title: 'Lição não encontrada' };
  return {
    title: `${lesson.title} · Módulo ${mod.n}`,
    description: lesson.goal,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string; licao: string }>;
}) {
  const { id, licao } = await params;
  const mod = modules.find((m) => m.id === id);
  const index = mod ? mod.lessons.findIndex((l) => l.id === licao) : -1;
  const lesson = index >= 0 ? mod?.lessons[index] : undefined;
  if (!mod || !lesson) notFound();
  return (
    <LessonView
      mod={{
        id: mod.id,
        n: mod.n,
        title: mod.title,
        lessons: mod.lessons.map((l) => ({ id: l.id })),
      }}
      lesson={lesson}
      index={index}
    />
  );
}
