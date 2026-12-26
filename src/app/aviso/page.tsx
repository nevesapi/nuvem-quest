import { LegalPage } from '@/components/shell/LegalPage';
import { LEGAL_DOCS } from '@/content/legal';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: LEGAL_DOCS.aviso.title,
  description: LEGAL_DOCS.aviso.description,
};

export default function AvisoPage() {
  return <LegalPage slug="aviso" />;
}
