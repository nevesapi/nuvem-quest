import { StudyPlan } from '@/components/cards/StudyPlan';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Plano de estudo',
  description: 'Plano de 6 semanas, estratégia de prova e backup do progresso salvo.',
};

export default function PlanoPage() {
  return <StudyPlan />;
}
