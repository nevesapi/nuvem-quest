import { createBank } from './builder';
import { declararD1 } from './d1';
import { declararD2 } from './d2';
import { declararD3 } from './d3';
import { declararD4 } from './d4';

import type { BankEntry } from '../types';

function montarBanco(): readonly BankEntry[] {
  const { Q, entries } = createBank();
  declararD1(Q);
  declararD2(Q);
  declararD3(Q);
  declararD4(Q);
  return entries;
}

/** Banco completo, na ordem de declaração (D1, D2, D3, D4). As chaves são `bk0`, `bk1`, ... */
export const bank: readonly BankEntry[] = montarBanco();
