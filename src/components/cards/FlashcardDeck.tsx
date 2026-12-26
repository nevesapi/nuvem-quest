'use client';

import { useMemo, useState, type MouseEvent } from 'react';

import { useAppActions, useAppState } from '@/components/shell/AppProvider';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { glossary } from '@/content/glossary';
import { modules } from '@/content/modules-merged';
import { MAX_BOX, boxOf, dueCards, isMastered, rateCard, type Card } from '@/lib/cards';
import { shuffle } from '@/lib/quiz/helpers';

import { Flashcard } from './Flashcard';

export function buildAllCards(): readonly Card[] {
  const out: Card[] = [];
  for (const m of modules) {
    for (const l of m.lessons) {
      for (const [t, d] of l.terms) {
        out.push({ key: `${m.id}-${l.id}-${t}`, t, d, m: m.id });
      }
    }
  }
  for (const g of glossary) {
    out.push({ key: `g-${g.n}`, t: g.n, d: g.d, m: 'gl' });
  }
  return out;
}

const BOXES = [1, 2, 3, 4] as const;

export function FlashcardDeck() {
  const state = useAppState();
  const { store, now, awardXp, burst } = useAppActions();
  const all = useMemo(() => buildAllCards(), []);

  const [filter, setFilter] = useState('all');
  const [roundOverride, setRoundOverride] = useState<readonly Card[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [hits, setHits] = useState(0);

  const defaultQueue = useMemo(() => {
    const pool = all.filter((c) => filter === 'all' || c.m === filter);
    return dueCards(state, pool, now, () => 0.5);
  }, [all, filter, now, state]);

  const queue = roundOverride ?? defaultQueue;

  const startNewRound = (nextFilter: string) => {
    const pool = all.filter((c) => nextFilter === 'all' || c.m === nextFilter);
    const picked = shuffle(dueCards(state, pool, Date.now()));
    setFilter(nextFilter);
    setRoundOverride(picked);
    setIndex(0);
    setFlipped(false);
    setHits(0);
  };

  const masteredCount = useMemo(
    () => all.filter((c) => isMastered(state, c.key)).length,
    [all, state],
  );

  const currentCard = queue[index];

  const handleRate = (ok: boolean, ev: MouseEvent<HTMLButtonElement>) => {
    if (!currentCard) return;
    const now = Date.now();
    const prevBox = boxOf(state, currentCard.key);
    const nextBox = ok ? Math.min(MAX_BOX, prevBox + 1) : 1;

    if (roundOverride === null) {
      setRoundOverride(queue);
    }

    store.update((s) => rateCard(s, currentCard.key, ok, now));
    if (ok) {
      setHits((h) => h + 1);
      const rect = ev.currentTarget.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top, nextBox >= MAX_BOX ? 70 : 38);
      if (nextBox >= MAX_BOX) {
        awardXp(`card-${currentCard.key}`, 3, 'cartão dominado');
      }
    }
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  return (
    <>
      <Breadcrumbs items={[{ label: 'Mapa', href: '/' }, { label: 'Cartões' }]} />
      <h1>Cartões de estudo</h1>
      <p>
        Repetição espaçada: acertar sobe o cartão de caixa (C1 a C4) e ele só volta depois de 1, 2,
        4 e 7 dias. Errar volta para C1 e o cartão reaparece na hora. Cartão na C4 está dominado.
      </p>

      <div className="row" style={{ marginBottom: 18 }}>
        <label htmlFor="cf" className="tag">
          Filtro
        </label>
        <select
          id="cf"
          className="field"
          aria-label="Filtrar cartões"
          value={filter}
          onChange={(e) => {
            startNewRound(e.target.value);
          }}
        >
          <option value="all">Todos os módulos</option>
          {modules.map((m) => (
            <option key={m.id} value={m.id}>
              Módulo {m.n} · {m.title}
            </option>
          ))}
          <option value="gl">Catálogo de serviços</option>
        </select>
      </div>

      <p className="tag">
        {masteredCount} de {all.length} cartões dominados
      </p>

      {queue.length === 0 ? (
        <div className="card result">
          <h2>Nada para memorizar aqui</h2>
          <p style={{ margin: '0 auto' }}>
            Todos os cartões deste filtro estão dominados ou agendados para revisão. Mude o filtro
            ou volte amanhã.
          </p>
        </div>
      ) : !currentCard ? (
        <div className="card result">
          <span className="tag">Rodada concluída</span>
          <div className="big">
            {hits}/{queue.length}
          </div>
          <p style={{ margin: '8px auto 16px' }}>
            Os cartões que você errou voltam primeiro na próxima rodada.
          </p>
          <button
            className="btn pri"
            type="button"
            onClick={() => {
              startNewRound(filter);
            }}
          >
            Nova rodada
          </button>
        </div>
      ) : (
        <>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <span className="tag">
              Cartão {index + 1} de {queue.length}
            </span>
            <div className="boxes" aria-label={`Caixa ${boxOf(state, currentCard.key)}`}>
              {BOXES.map((n) => (
                <span key={n} className={n === boxOf(state, currentCard.key) ? 'act' : undefined}>
                  C{n}
                </span>
              ))}
            </div>
          </div>
          <Flashcard
            key={`${currentCard.key}-${index}`}
            term={currentCard.t}
            definition={currentCard.d}
            box={boxOf(state, currentCard.key)}
            flipped={flipped}
            onFlip={() => {
              setFlipped(true);
            }}
            onRate={handleRate}
          />
        </>
      )}
    </>
  );
}
