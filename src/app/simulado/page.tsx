import { ExamRunner } from '@/components/quiz/ExamRunner';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Simulado cronometrado',
  description:
    'Simulado ponderado por domínio (20, 40 ou 65 questões) no formato oficial da prova CLF-C02.',
};

export default function SimuladoPage() {
  return <ExamRunner />;
}
