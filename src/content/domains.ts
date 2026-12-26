import type { DomainId } from './types';

export const DOMAIN_IDS: readonly DomainId[] = [1, 2, 3, 4];

/** Domínios da prova CLF-C02 e seus pesos em porcentagem. */
export const DOMAINS: Readonly<Record<DomainId, { readonly n: string; readonly w: number }>> = {
  1: { n: 'Conceitos de nuvem', w: 24 },
  2: { n: 'Segurança e conformidade', w: 30 },
  3: { n: 'Tecnologia e serviços de nuvem', w: 34 },
  4: { n: 'Cobrança, preços e suporte', w: 12 },
};
