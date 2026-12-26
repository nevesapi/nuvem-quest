// Verifica o orçamento de JS inicial da home (/). Falha se crescer mais de 10% acima da linha de base.
// Linha de base medida em 2026-12-26 (Onda 4, Agente 9, após eliminação de imports de barril): 194,4 KB gzip -> teto (+10%): 214 KB gzip.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const BASELINE_GZ_KB = 194.4;
const MAX_GZ_KB = Math.ceil(BASELINE_GZ_KB * 1.1);

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(raiz, '.next', 'server', 'app', 'index.html');
const html = readFileSync(htmlPath, 'utf8');

const chunks = [
  ...new Set([...html.matchAll(/\/_next\/static\/chunks\/[^"']+\.js/g)].map((m) => m[0])),
];
let rawBytes = 0;
let gzBytes = 0;
for (const chunk of chunks) {
  const filePath = path.join(raiz, '.next', chunk.replace('/_next/', ''));
  const buf = readFileSync(filePath);
  rawBytes += buf.length;
  gzBytes += gzipSync(buf).length;
}

const rawKb = +(rawBytes / 1024).toFixed(1);
const gzKb = +(gzBytes / 1024).toFixed(1);
console.log(
  `Orçamento de bundle da home: ${chunks.length} chunks, ${rawKb} KB bruto, ${gzKb} KB gzip (teto: ${MAX_GZ_KB} KB gzip).`,
);

if (gzKb > MAX_GZ_KB) {
  console.error(
    `Erro: JS inicial da home (${gzKb} KB gzip) excedeu o teto de ${MAX_GZ_KB} KB (+10% sobre ${BASELINE_GZ_KB} KB).`,
  );
  process.exit(1);
}
