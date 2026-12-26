import { notFound } from 'next/navigation';

import { LabRunner } from '@/components/labs/LabRunner';
import { LABS, type LabId } from '@/content/labs';

import type { Metadata } from 'next';

export function generateStaticParams() {
  return LABS.map((l) => ({ lab: l.id }));
}

function isLabId(value: string): value is LabId {
  return value === 'ec2' || value === 's3' || value === 'iam';
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lab: string }>;
}): Promise<Metadata> {
  const { lab } = await params;
  const meta = LABS.find((l) => l.id === lab);
  if (!meta) return { title: 'Laboratório não encontrado' };
  return {
    title: meta.pageTitle,
    description: meta.desc,
  };
}

export default async function LabDetailPage({ params }: { params: Promise<{ lab: string }> }) {
  const { lab } = await params;
  if (!isLabId(lab)) notFound();
  return <LabRunner labId={lab} />;
}
