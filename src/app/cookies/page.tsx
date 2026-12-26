import { LegalPage } from '@/components/shell/LegalPage';
import { LEGAL_DOCS } from '@/content/legal';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: LEGAL_DOCS.cookies.title,
  description: LEGAL_DOCS.cookies.description,
};

export default function CookiesPage() {
  return <LegalPage slug="cookies" />;
}
