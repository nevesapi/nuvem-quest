import type { BankEntry, DomainId } from '../types';

/**
 * Equivalente tipado da função `Q(D, 'Tópico', 'Enunciado', ok, bad, 'Explicação')` do site antigo.
 * `ok` é uma string (resposta única) ou uma lista (múltipla escolha). A primeira alternativa
 * declarada é a correta; quem exibe a questão embaralha. A chave `bk<n>` segue a ordem de declaração.
 */
export type QBuilder = (
  d: DomainId,
  topico: string,
  enunciado: string,
  ok: string | readonly string[],
  bad: readonly string[],
  explicacao: string,
) => void;

export function createBank(): { Q: QBuilder; entries: readonly BankEntry[] } {
  const entries: BankEntry[] = [];
  const Q: QBuilder = (
    d: DomainId,
    t: string,
    q: string,
    ok: string | readonly string[],
    bad: readonly string[],
    e: string,
  ): void => {
    const certas = typeof ok === 'string' ? [ok] : ok;
    entries.push({
      key: `bk${entries.length}`,
      d,
      t,
      q,
      o: [...certas, ...bad],
      a: typeof ok === 'string' ? 0 : ok.map((_, i) => i),
      e,
    });
  };
  return { Q, entries };
}
