// Gera src/content/** e tests/fixtures/legacy-referencia.json a partir de legacy/data.
// Conversão mecânica: o texto sai do próprio legado, nunca é digitado de novo.
// Uso: node scripts/gerar-conteudo.mjs && pnpm format
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { carregarLegado } from './legacy-load.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dest = (...p) => path.join(raiz, ...p);
const J = (x) => JSON.stringify(x);
const escrever = (arquivo, conteudo) => {
  mkdirSync(path.dirname(arquivo), { recursive: true });
  writeFileSync(arquivo, conteudo);
};
const CABECALHO =
  '// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.\n';

const L = carregarLegado();

/* ---------- módulos (estado base, sem fluxos extras e sem quizzes oficiais) ---------- */
const oficiais = {};
L.comQuizzes.forEach((m, i) => {
  if (JSON.stringify(m.quiz) !== JSON.stringify(L.base[i].quiz) && m.quiz) oficiais[m.id] = m.quiz;
});
// Em m4 a m6 o arquivo do módulo traz um quiz que o quizzes-oficiais.js sempre sobrescreve (dado morto).
const modulosBase = L.base.map((m) => {
  const copia = { ...m };
  if (oficiais[m.id]) delete copia.quiz;
  return copia;
});

modulosBase.forEach((m) => {
  const nome = `m${String(m.n).padStart(2, '0')}`;
  escrever(
    dest('src', 'content', 'modules', `${nome}.ts`),
    `${CABECALHO}import type { Module } from '../types';\n\nexport const ${m.id}: Module = ${J(m)};\n`,
  );
});
escrever(
  dest('src', 'content', 'modules', 'index.ts'),
  `${CABECALHO}` +
    modulosBase
      .map((m) => `import { ${m.id} } from './m${String(m.n).padStart(2, '0')}';`)
      .join('\n') +
    `\n\nimport type { Module } from '../types';` +
    `\n\n/** Módulos como nos arquivos m01 a m13 do site antigo (sem quizzes oficiais nem fluxos extras). */\nexport const baseModules: readonly Module[] = [${modulosBase.map((m) => m.id).join(', ')}];\n`,
);

/* ---------- quizzes oficiais ---------- */
escrever(
  dest('src', 'content', 'official-quizzes.ts'),
  `${CABECALHO}import type { ModuleQuestion } from './types';\n\n/** Quizzes oficiais dos módulos 4 a 13. Não editar. */\nexport const officialQuizzes: Readonly<Record<string, readonly ModuleQuestion[]>> = ${J(oficiais)};\n`,
);

/* ---------- fluxos extras (diferença entre o estado antes e depois de fluxos-extra.js) ---------- */
const patches = [];
const novasLicoes = [];
const igual = (x, y) => JSON.stringify(x) === JSON.stringify(y);
L.comQuizzes.forEach((m, mi) => {
  const depoisMod = L.comFluxos[mi];
  m.lessons.forEach((l, li) => {
    const depois = depoisMod.lessons[li];
    if (igual(l, depois)) return;
    const { flows, flow, blocks, ...resto } = depois;
    const { blocks: blocosAntes, ...semBlocos } = l;
    const restoAntes = Object.fromEntries(Object.entries(semBlocos).filter(([k]) => k !== 'flow'));
    if (flow !== undefined || !igual(resto, restoAntes)) {
      throw new Error(`fluxos-extra alterou algo inesperado em ${m.id}-${l.id}`);
    }
    const patch = { module: m.id, lesson: l.id, flows };
    if (!igual(blocks, blocosAntes)) {
      // Só aceita inserções: reconstrói a lista a partir de `blocosAntes` e confere.
      const inserts = [];
      let i = 0;
      const restantes = [...blocosAntes];
      blocks.forEach((b, pos) => {
        if (i < restantes.length && igual(restantes[i], b)) i++;
        else inserts.push({ at: pos, block: b });
      });
      if (i !== restantes.length)
        throw new Error(`fluxos-extra reordenou blocos em ${m.id}-${l.id}`);
      patch.blockInserts = inserts;
    }
    patches.push(patch);
  });
  depoisMod.lessons
    .slice(m.lessons.length)
    .forEach((l) => novasLicoes.push({ module: m.id, lesson: l }));
});
escrever(
  dest('src', 'content', 'flows-extra.ts'),
  `${CABECALHO}import type { FlowPatch, LessonAddition } from './types';\n\n` +
    `/**\n * Alterações que fluxos-extra.js fazia nas lições: troca \`flow\` por \`flows\` (lista) e insere blocos.\n * \`blockInserts[].at\` é a posição final do bloco na lista já mesclada, em ordem crescente.\n */\n` +
    `export const flowsExtra: readonly FlowPatch[] = ${J(patches)};\n\n` +
    `/** Lições que fluxos-extra.js acrescentava ao final do módulo. */\nexport const extraLessons: readonly LessonAddition[] = ${J(novasLicoes)};\n`,
);

/* ---------- banco de questões ---------- */
const porDominio = { 1: [], 2: [], 3: [], 4: [] };
L.banco.forEach((q) => porDominio[q.d].push(q));
// Confirma que a ordem de declaração é D1, D2, D3, D4 (chave bk<n> depende disso).
let ultimo = 0;
L.banco.forEach((q) => {
  if (q.d < ultimo) throw new Error('banco fora da ordem D1..D4');
  ultimo = q.d;
});
const dividir = (q) => {
  const multi = Array.isArray(q.a);
  const ok = multi ? q.o.slice(0, q.a.length) : q.o[0];
  const bad = multi ? q.o.slice(q.a.length) : q.o.slice(1);
  return { ok, bad };
};
for (const d of [1, 2, 3, 4]) {
  const linhas = porDominio[d].map((q) => {
    const { ok, bad } = dividir(q);
    return `  Q(${d}, ${J(q.t)}, ${J(q.q)}, ${J(ok)}, ${J(bad)}, ${J(q.e)});`;
  });
  escrever(
    dest('src', 'content', 'bank', `d${d}.ts`),
    `${CABECALHO}import type { QBuilder } from './builder';\n\n/** Banco, domínio ${d}. A primeira alternativa é a correta; o site embaralha. */\nexport function declararD${d}(Q: QBuilder): void {\n${linhas.join('\n')}\n}\n`,
  );
}

/* ---------- glossário ---------- */
escrever(
  dest('src', 'content', 'glossary.ts'),
  `${CABECALHO}import type { GlossaryTerm } from './types';\n\nexport const glossary: readonly GlossaryTerm[] = ${J(L.glossario)};\n`,
);

/* ---------- catálogo leve (usado por Sidebar, Colmeia e Home sem puxar os textos completos) ---------- */
const catalogo = L.comFluxos.map((m) => ({
  id: m.id,
  n: m.n,
  domain: m.domain,
  title: m.title,
  sub: m.sub,
  blurb: m.blurb,
  quizCount: (m.quiz ?? []).length,
  lessons: m.lessons.map((l) => ({ id: l.id, title: l.title })),
}));
const chavesCartoes = [
  ...L.comFluxos.flatMap((m) =>
    m.lessons.flatMap((l) => (l.terms ?? []).map(([t]) => `${m.id}-${l.id}-${t}`)),
  ),
  ...L.glossario.map((g) => `g-${g.n}`),
];
const totalQuestoes = catalogo.reduce((acc, m) => acc + m.quizCount, 0) + L.banco.length;
escrever(
  dest('src', 'content', 'catalog.ts'),
  `${CABECALHO}import type { DomainId } from './types';\n\n` +
    `export interface ModuleSummary {\n` +
    `  readonly id: string;\n` +
    `  readonly n: number;\n` +
    `  readonly domain: DomainId;\n` +
    `  readonly title: string;\n` +
    `  readonly sub: string;\n` +
    `  readonly blurb: string;\n` +
    `  readonly quizCount: number;\n` +
    `  readonly lessons: readonly { readonly id: string; readonly title: string }[];\n` +
    `}\n\n` +
    `/** Metadados leves dos 13 módulos (evita carregar todo o conteúdo no bundle da casca e da home). */\n` +
    `export const moduleCatalog: readonly ModuleSummary[] = ${J(catalogo)};\n\n` +
    `/** Chaves de todos os cartões de estudo (termos das lições + glossário), para contagem na home. */\n` +
    `export const cardKeys: readonly string[] = ${J(chavesCartoes)};\n\n` +
    `/** Total de questões disponíveis para o simulado (quizzes dos módulos + banco). */\n` +
    `export const TOTAL_QUESTIONS = ${totalQuestoes};\n`,
);

/* ---------- referência para o teste de paridade ---------- */
const hash = (...partes) =>
  createHash('sha256').update(partes.join('\u0000')).digest('hex').slice(0, 16);
const finais = L.comFluxos;
const referencia = {
  gerado: 'scripts/gerar-conteudo.mjs (a partir de legacy/data)',
  questoes: [
    ...finais.flatMap((m) =>
      (m.quiz ?? []).map((q, i) => ({
        key: `${m.id}-q${i}`,
        d: q.d ?? m.domain,
        a: q.a,
        h: hash(q.q, ...q.o, q.e),
      })),
    ),
    ...L.banco.map((q, i) => ({ key: `bk${i}`, d: q.d, a: q.a, h: hash(q.q, ...q.o, q.e) })),
  ],
  modulos: finais.map((m) => ({ id: m.id, licoes: m.lessons.map((l) => l.id) })),
  glossario: L.glossario.map((g) => g.n),
  fluxos: finais.flatMap((m) =>
    m.lessons.flatMap((l) =>
      [...(l.flows ?? []), ...(l.flow ? [l.flow] : [])].map((f, i) => ({
        id: `${m.id}-${l.id}-${i}`,
        h: hash(JSON.stringify(f)),
      })),
    ),
  ),
  conteudoFinal: hash(JSON.stringify(finais), JSON.stringify(L.banco), JSON.stringify(L.glossario)),
};
escrever(dest('tests', 'fixtures', 'legacy-referencia.json'), J(referencia));

console.log(
  `módulos ${modulosBase.length}, quizzes oficiais ${Object.keys(oficiais).length} módulos, ` +
    `fluxos extras ${patches.length} (+${novasLicoes.length} lições novas), banco ${L.banco.length}, glossário ${L.glossario.length}, ` +
    `questões ${referencia.questoes.length}`,
);
