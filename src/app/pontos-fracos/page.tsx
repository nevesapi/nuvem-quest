import { WeakTrainer } from '@/components/quiz/WeakTrainer';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Treino de pontos fracos',
  description: 'Treino adaptativo focado nos tópicos e domínios onde você mais erra.',
};

export default function PontosFracosPage() {
  return <WeakTrainer />;
}
