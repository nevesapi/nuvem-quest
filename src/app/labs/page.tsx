import { LabsHub } from '@/components/labs/LabsHub';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Laboratórios simulados',
  description: 'Pratique EC2, S3 e IAM no navegador sem custo e sem risco.',
};

export default function LabsPage() {
  return <LabsHub />;
}
