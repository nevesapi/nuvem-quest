import { migrateState } from './migrate';

import type { SavedState } from './schema';

const PREFIXO = 'NQ1:';

export type ImportResult =
  | { readonly ok: true; readonly state: SavedState }
  | { readonly ok: false; readonly error: 'formato' | 'conteudo' };

function toBase64(texto: string): string {
  const bytes = new TextEncoder().encode(texto);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function fromBase64(b64: string): string {
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

/** Gera o código `NQ1:` + base64 (UTF-8) do estado, no mesmo formato do site antigo. */
export function exportBackup(state: SavedState): string {
  return PREFIXO + toBase64(JSON.stringify(state));
}

/** Lê um código `NQ1:`. Rejeita códigos sem o prefixo, corrompidos ou que não pareçam um progresso. */
export function importBackup(code: string): ImportResult {
  const t = code.trim();
  if (!t.startsWith(PREFIXO)) return { ok: false, error: 'formato' };
  let o: unknown;
  try {
    o = JSON.parse(fromBase64(t.slice(PREFIXO.length)));
  } catch {
    return { ok: false, error: 'formato' };
  }
  if (
    typeof o !== 'object' ||
    o === null ||
    typeof (o as { xp?: unknown }).xp !== 'number' ||
    typeof (o as { got?: unknown }).got !== 'object' ||
    (o as { got?: unknown }).got === null
  ) {
    return { ok: false, error: 'conteudo' };
  }
  return { ok: true, state: migrateState(o) };
}
