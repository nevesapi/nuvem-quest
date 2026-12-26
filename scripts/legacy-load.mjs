// Carrega os dados do site antigo (legacy/data) num contexto isolado e devolve o estado resultante.
// Usado para gerar src/content e para provar que chaves e gabaritos são idênticos aos do legado.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(raiz, 'legacy', 'data');

const clone = (x) => JSON.parse(JSON.stringify(x));

export function carregarLegado() {
  const NQ = { MODS: [], GLOSS: [] };
  NQ.mod = (id) => NQ.MODS.find((m) => m.id === id);
  const contexto = vm.createContext({ NQ, window: { NQ }, console });
  const rodar = (arquivo) =>
    vm.runInContext(readFileSync(path.join(dataDir, arquivo), 'utf8'), contexto, {
      filename: arquivo,
    });

  const modulos = Array.from({ length: 13 }, (_, i) => `m${String(i + 1).padStart(2, '0')}.js`);
  modulos.forEach(rodar);
  const base = clone(NQ.MODS);

  rodar('quizzes-oficiais.js');
  const comQuizzes = clone(NQ.MODS);

  rodar('fluxos-extra.js');
  const comFluxos = clone(NQ.MODS);

  ['banco-d1.js', 'banco-d2.js', 'banco-d3.js', 'banco-d4.js'].forEach(rodar);
  rodar('glossario.js');

  return {
    base,
    comQuizzes,
    comFluxos,
    banco: clone(NQ.BANK),
    glossario: clone(NQ.GLOSS),
  };
}
