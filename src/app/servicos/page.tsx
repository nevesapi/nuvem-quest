import { ServicesCatalog } from '@/components/cards/ServicesCatalog';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Catálogo de serviços',
  description:
    'Glossário dos 114 serviços e conceitos da AWS agrupados por categoria, com pistas para a prova CLF-C02.',
};

export default function ServicosPage() {
  return <ServicesCatalog />;
}
