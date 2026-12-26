'use client';

import { useMemo, useState, type CSSProperties } from 'react';

import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { glossary } from '@/content/glossary';
import { GLOSSARY_CATEGORIES } from '@/content/types';

const CAT_COLORS: Readonly<Record<string, string>> = {
  Computação: '#ff9900',
  Contêineres: '#e879f9',
  Armazenamento: '#14b8a6',
  'Banco de dados': '#8c4fff',
  Rede: '#22d3ee',
  Segurança: '#4ade80',
  Governança: '#3b82f6',
  Gerenciamento: '#94a3b8',
  Custos: '#facc15',
  Analytics: '#f472b6',
  'IA/ML': '#fb7185',
  Integração: '#a3e635',
  Migração: '#818cf8',
};

const CATEGORY_ORDER: readonly string[] = Object.keys(CAT_COLORS);

export function ServicesCatalog() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const { groups, totalMatched } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = glossary.filter(
      (g) =>
        (!selectedCategory || g.c === selectedCategory) &&
        (!q || `${g.n} ${g.d} ${g.u}`.toLowerCase().includes(q)),
    );
    const orderedCats = [
      ...CATEGORY_ORDER,
      ...GLOSSARY_CATEGORIES.filter((c) => !CATEGORY_ORDER.includes(c)),
    ];
    const grouped = orderedCats
      .map((cat) => [cat, filtered.filter((g) => g.c === cat)] as const)
      .filter(([, rows]) => rows.length > 0);
    return { groups: grouped, totalMatched: filtered.length };
  }, [query, selectedCategory]);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Mapa', href: '/' }, { label: 'Serviços' }]} />
      <h1>Catálogo de serviços</h1>
      <p>
        Consulta rápida: o que cada serviço faz e a pista que o entrega na prova. Os mesmos itens
        viram cartões de estudo.
      </p>

      <div className="gl-tools">
        <input
          type="search"
          id="gq"
          placeholder="Buscar serviço ou palavra-chave"
          aria-label="Buscar serviço"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
          }}
        />
        <select
          className="field"
          id="gc"
          aria-label="Filtrar por categoria"
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
          }}
        >
          <option value="">Todas as categorias</option>
          {GLOSSARY_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <span className="tag" style={{ alignSelf: 'center' }}>
          {totalMatched} de {glossary.length} serviços
        </span>
      </div>

      <div className="gl-wrap">
        {groups.map(([cat, rows]) => (
          <section
            key={cat}
            className="gl-sec"
            style={{ '--cc': CAT_COLORS[cat] ?? '#94a3b8' } as CSSProperties}
          >
            <h2 className="gl-h">
              <span className="gl-dot" aria-hidden="true" />
              {cat}
              <span className="tag">
                {rows.length} {rows.length === 1 ? 'serviço' : 'serviços'}
              </span>
            </h2>
            <div className="gl-grid">
              {rows.map((g) => (
                <div key={g.n} className="card gl-item">
                  <span className="pill cat">{g.c}</span>
                  <h4>{g.n}</h4>
                  <p>{g.d}</p>
                  <p className="use">
                    <b>Use quando: </b>
                    {g.u}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
