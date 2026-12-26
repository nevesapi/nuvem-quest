import { bank } from './bank';
import { DOMAIN_IDS } from './domains';
import { GLOSSARY_CATEGORIES, type Flow } from './types';

import { modules } from './index';

export const EXPECTED = {
  questions: 401,
  bank: 268,
  moduleQuestions: 133,
  modules: 13,
  glossary: 114,
} as const;

export const NODE_W = 108;
export const NODE_H = 64;
/** O plano diz "~15": o legado tem rótulos de 16 que cabem no nó (108 px), então 16 é o teto. */
export const MAX_LABEL = 16;
export const MAX_SUBTITLE = 22;
const DEFAULT_W = 640;
const DEFAULT_H = 270;

interface Q {
  readonly key: string;
  readonly q: string;
  readonly o: readonly string[];
  readonly a: number | readonly number[];
  readonly e: string;
}

function checkQuestion(q: Q, erros: string[]): void {
  const onde = `questão ${q.key}`;
  if (!q.q.trim()) erros.push(`${onde}: enunciado vazio`);
  if (!q.e.trim()) erros.push(`${onde}: sem explicação`);
  if (q.o.length < 2) erros.push(`${onde}: menos de 2 alternativas`);
  if (new Set(q.o).size !== q.o.length) erros.push(`${onde}: alternativas repetidas`);
  const certas = typeof q.a === 'number' ? [q.a] : q.a;
  if (certas.length === 0) erros.push(`${onde}: sem gabarito`);
  if (new Set(certas).size !== certas.length) erros.push(`${onde}: gabarito repetido`);
  for (const i of certas) {
    if (!Number.isInteger(i) || i < 0 || i >= q.o.length) {
      erros.push(`${onde}: índice de gabarito inválido (${String(i)})`);
    }
  }
}

export function checkFlow(f: Flow, onde: string, erros: string[]): void {
  const W = f.w ?? DEFAULT_W;
  const H = f.h || DEFAULT_H;
  const ids = new Set<string>();
  for (const n of f.nodes) {
    const no = `${onde}, nó ${n.id}`;
    if (ids.has(n.id)) erros.push(`${no}: id duplicado`);
    ids.add(n.id);
    if (
      n.x - NODE_W / 2 < 0 ||
      n.x + NODE_W / 2 > W ||
      n.y - NODE_H / 2 < 0 ||
      n.y + NODE_H / 2 > H
    ) {
      erros.push(`${no}: fora dos limites (x=${n.x}, y=${n.y}, w=${W}, h=${H})`);
    }
    if (n.l.length > MAX_LABEL) erros.push(`${no}: rótulo com ${n.l.length} caracteres`);
    if ((n.s?.length ?? 0) > MAX_SUBTITLE)
      erros.push(`${no}: subtítulo com ${n.s?.length} caracteres`);
  }
  for (const [de, para] of f.links) {
    if (!ids.has(de) || !ids.has(para))
      erros.push(`${onde}: link ${de}->${para} para nó inexistente`);
  }
  f.steps.forEach((s, i) => {
    for (const id of [...(s.on ?? []), ...(s.bad ?? [])]) {
      if (!ids.has(id)) erros.push(`${onde}, passo ${i}: nó inexistente ${id}`);
    }
    for (const [de, para] of s.go ?? []) {
      if (!ids.has(de) || !ids.has(para))
        erros.push(`${onde}, passo ${i}: seta ${de}->${para} inválida`);
    }
    for (const g of s.grp ?? []) {
      if (!f.groups?.[g]) erros.push(`${onde}, passo ${i}: grupo inexistente ${g}`);
    }
  });
}

/** Valida o conteúdo e devolve a lista de problemas (vazia se estiver tudo certo). */
export function validateContent(): string[] {
  const erros: string[] = [];

  if (modules.length !== EXPECTED.modules)
    erros.push(`esperado ${EXPECTED.modules} módulos, há ${modules.length}`);
  if (bank.length !== EXPECTED.bank)
    erros.push(`esperado ${EXPECTED.bank} questões no banco, há ${bank.length}`);

  const chaves = new Set<string>();
  let total = 0;
  let doModulo = 0;
  const veja = (q: Q): void => {
    total++;
    if (chaves.has(q.key)) erros.push(`chave duplicada: ${q.key}`);
    chaves.add(q.key);
    checkQuestion(q, erros);
  };
  for (const m of modules) {
    (m.quiz ?? []).forEach((q, i) => {
      doModulo++;
      veja({ ...q, key: `${m.id}-q${i}` });
    });
    const lessonIds = new Set<string>();
    for (const l of m.lessons) {
      if (lessonIds.has(l.id)) erros.push(`lição duplicada: ${m.id}-${l.id}`);
      lessonIds.add(l.id);
      (l.check ?? []).forEach((q, i) => {
        checkQuestion({ ...q, key: `${m.id}-${l.id}-check${i}` }, erros);
      });
      const fluxos = l.flows ?? (l.flow ? [l.flow] : []);
      fluxos.forEach((f, i) => {
        checkFlow(f, `fluxo ${m.id}-${l.id}#${i}`, erros);
      });
    }
  }
  for (const q of bank) {
    veja(q);
    if (!DOMAIN_IDS.includes(q.d)) erros.push(`${q.key}: domínio inválido`);
  }
  if (doModulo !== EXPECTED.moduleQuestions) {
    erros.push(`esperado ${EXPECTED.moduleQuestions} questões de módulo, há ${doModulo}`);
  }
  if (total !== EXPECTED.questions)
    erros.push(`esperado ${EXPECTED.questions} questões, há ${total}`);

  return erros;
}

export function validateGlossary(glossary: readonly { n: string; c: string }[]): string[] {
  const erros: string[] = [];
  if (glossary.length !== EXPECTED.glossary) {
    erros.push(`esperado ${EXPECTED.glossary} termos no glossário, há ${glossary.length}`);
  }
  const nomes = new Set<string>();
  for (const g of glossary) {
    if (nomes.has(g.n)) erros.push(`termo duplicado no glossário: ${g.n}`);
    nomes.add(g.n);
    if (!(GLOSSARY_CATEGORIES as readonly string[]).includes(g.c))
      erros.push(`${g.n}: categoria inválida ${g.c}`);
  }
  return erros;
}
