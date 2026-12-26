import { LegalPage } from '@/components/shell/LegalPage';
import { LEGAL_DOCS } from '@/content/legal';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: LEGAL_DOCS.termos.title,
  description: LEGAL_DOCS.termos.description,
};

export default function TermosPage() {
  return <LegalPage slug="termos" />;
}
