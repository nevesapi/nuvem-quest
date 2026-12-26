import { LegalPage } from '@/components/shell/LegalPage';
import { LEGAL_DOCS } from '@/content/legal';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: LEGAL_DOCS.privacidade.title,
  description: LEGAL_DOCS.privacidade.description,
};

export default function PrivacidadePage() {
  return <LegalPage slug="privacidade" />;
}
