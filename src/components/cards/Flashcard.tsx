'use client';

import type { MouseEvent } from 'react';

export function Flashcard({
  term,
  definition,
  box,
  flipped,
  onFlip,
  onRate,
}: {
  term: string;
  definition: string;
  box: number;
  flipped: boolean;
  onFlip: () => void;
  onRate: (ok: boolean, ev: MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <>
      <div className={`fcard-flip${flipped ? ' flipped' : ''}`}>
        <button
          className="ff"
          type="button"
          aria-label={flipped ? `Verso do cartão: ${term}` : `Virar cartão: ${term}`}
          aria-pressed={flipped}
          onClick={() => {
            if (!flipped) onFlip();
          }}
        >
          <div className="face front" aria-hidden={flipped}>
            <div>
              <span className="tag">Termo</span>
              <div className="t">{term}</div>
              <p className="tag" style={{ margin: '14px auto 0' }}>
                Toque para ver a definição
              </p>
            </div>
          </div>
          <div className="face back" aria-hidden={!flipped}>
            <div>
              <span className="tag">{term}</span>
              <p className="d" style={{ margin: '10px auto 0' }}>
                {definition}
              </p>
            </div>
          </div>
        </button>
      </div>

      <div
        className="row"
        style={{
          justifyContent: 'center',
          marginTop: 18,
          visibility: flipped ? 'visible' : 'hidden',
        }}
        data-box={box}
      >
        <button
          className="btn"
          type="button"
          disabled={!flipped}
          onClick={(e) => {
            onRate(false, e);
          }}
        >
          Errei
        </button>
        <button
          className="btn pri"
          type="button"
          disabled={!flipped}
          onClick={(e) => {
            onRate(true, e);
          }}
        >
          Acertei
        </button>
      </div>
    </>
  );
}
