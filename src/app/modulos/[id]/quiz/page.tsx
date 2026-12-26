import { notFound } from 'next/navigation';

import { ModuleQuizView } from '@/components/lesson/ModuleQuizView';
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
  if (!mod) return { title: 'Quiz não encontrado' };
  return {
    title: `Quiz do módulo ${mod.n}: ${mod.title}`,
    description: `Quiz interativo com feedback imediato do módulo ${mod.n} (${mod.title}).`,
  };
}

export default async function ModuleQuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mod = modules.find((m) => m.id === id);
  if (!mod) notFound();
  return <ModuleQuizView mod={{ id: mod.id, n: mod.n, quiz: mod.quiz }} />;
}
