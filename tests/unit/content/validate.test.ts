import { describe, expect, it } from 'vitest';

import { checkFlow, validateGlossary } from '../../../src/content/validate';

import type { Flow } from '../../../src/content';

const base: Flow = {
  title: 't',
  h: 200,
  w: 400,
  nodes: [
    { id: 'a', l: 'A', k: 'ec2', x: 60, y: 100 },
    { id: 'b', l: 'B', k: 'db', x: 300, y: 100 },
  ],
  links: [['a', 'b']],
  steps: [{ t: 'x', on: ['a', 'b'], go: [['a', 'b', '']] }],
};

const erros = (f: Flow): string[] => {
  const e: string[] = [];
  checkFlow(f, 'teste', e);
  return e;
};

describe('checkFlow', () => {
  it('aceita um fluxo válido', () => {
    expect(erros(base)).toEqual([]);
  });
  it('acusa nó fora dos limites', () => {
    const f = { ...base, nodes: [{ id: 'a', l: 'A', k: 'ec2' as const, x: 30, y: 100 }] };
    expect(erros({ ...f, links: [], steps: [] }).join()).toMatch(/fora dos limites/);
  });
  it('acusa rótulo e subtítulo longos', () => {
    const f: Flow = {
      ...base,
      nodes: [{ id: 'a', l: 'x'.repeat(17), s: 'y'.repeat(23), k: 'ec2', x: 60, y: 100 }],
      links: [],
      steps: [],
    };
    const e = erros(f).join();
    expect(e).toMatch(/rótulo/);
    expect(e).toMatch(/subtítulo/);
  });
  it('acusa referência a nó inexistente', () => {
    expect(erros({ ...base, links: [['a', 'z']] }).join()).toMatch(/inexistente/);
  });
});

describe('validateGlossary', () => {
  it('acusa categoria inválida e termo duplicado', () => {
    const e = validateGlossary([
      { n: 'A', c: 'Outra' },
      { n: 'A', c: 'Rede' },
    ]).join();
    expect(e).toMatch(/categoria inválida/);
    expect(e).toMatch(/duplicado/);
  });
});
