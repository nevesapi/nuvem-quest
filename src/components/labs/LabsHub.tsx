'use client';

import Link from 'next/link';

import { useAppState } from '@/components/shell/AppProvider';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { LABS } from '@/content/labs';

export function LabsHub() {
  const state = useAppState();

  return (
    <>
      <Breadcrumbs items={[{ label: 'Mapa', href: '/' }, { label: 'Labs' }]} />
      <h1>Laboratórios simulados</h1>
      <p>
        Parecem o console da AWS, mas rodam só aqui no navegador. Dá para errar à vontade, sem
        cartão e sem cobrança. Cada lab concluído vale 40 XP.
      </p>
      <div className="map">
        {LABS.map((lab) => {
          const done = Boolean(state.labs[lab.id]);
          return (
            <Link
              key={lab.id}
              className={`card node tick${done ? ' done' : ''}`}
              href={`/labs/${lab.id}`}
            >
              {done ? (
                <span className="done-badge" aria-hidden="true">
                  ✓
                </span>
              ) : null}
              <span className="num">LAB</span>
              <h3>{lab.title}</h3>
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem' }}>{lab.desc}</p>
              <span className="lab-state">{done ? 'Concluído · refazer' : 'Não iniciado'}</span>
            </Link>
          );
        })}
      </div>
      <p className="tag" style={{ marginTop: 20 }}>
        Quando se sentir pronto, abra uma conta gratuita da AWS e repita os mesmos passos de
        verdade, com alerta de orçamento ligado.
      </p>
    </>
  );
}
