'use client';

import { useMemo, useState } from 'react';

import { useAppActions } from '@/components/shell/AppProvider';
import { shuffle } from '@/lib/quiz/helpers';

import type { ClassifyGame, Game, MatchGame, OrderGame } from '@/content/types';

function seededRng(seedStr: string): () => number {
  let a = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    a ^= seedStr.charCodeAt(i);
    a = Math.imul(a, 16777619);
  }
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function GameResult({
  total,
  errs,
  awardedNow,
}: {
  total: number;
  errs: number;
  awardedNow: boolean;
}) {
  const perfect = errs === 0;
  return (
    <>
      <div className="callout">
        <span className="tag">Resultado</span>
        <p>
          Você acertou {total} de {total} com {errs} {errs === 1 ? 'erro' : 'erros'}.
          {perfect ? ' Rodada perfeita.' : ' Jogue de novo para zerar os erros.'}
        </p>
      </div>
      {!awardedNow ? <p className="tag">XP deste jogo já foi coletado.</p> : null}
    </>
  );
}

function ClassifyView({
  game,
  gameKey,
  attempt,
  onRestart,
}: {
  game: ClassifyGame;
  gameKey: string;
  attempt: number;
  onRestart: () => void;
}) {
  const { awardXp, toast } = useAppActions();
  const ordered = useMemo(
    () =>
      shuffle(
        game.items.map(([text, bucket], id) => ({ id, text, bucket })),
        seededRng(`${gameKey}-c-${attempt}`),
      ),
    [attempt, game.items, gameKey],
  );
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [placed, setPlaced] = useState<Readonly<Record<number, number>>>({});
  const [badId, setBadId] = useState<number | null>(null);
  const [errs, setErrs] = useState(0);
  const [awardedNow, setAwardedNow] = useState(false);

  const remaining = ordered.filter((it) => !(it.id in placed));
  const finished = remaining.length === 0;

  const handleBucket = (bucketIdx: number, bucketName: string) => {
    if (selectedId === null) return;
    const item = ordered.find((x) => x.id === selectedId);
    setSelectedId(null);
    if (!item) return;

    if (item.bucket === bucketIdx) {
      const nextPlaced = { ...placed, [item.id]: bucketIdx };
      setPlaced(nextPlaced);
      if (Object.keys(nextPlaced).length === game.items.length) {
        const got = awardXp(`game-${gameKey}`, 20, 'jogo concluído');
        if (errs === 0) awardXp(`gamep-${gameKey}`, 10, 'sem erros');
        setAwardedNow(got);
      }
    } else {
      setErrs((e) => e + 1);
      setBadId(item.id);
      toast(`Esse não é de "${bucketName}"`);
      setTimeout(() => {
        setBadId((prev) => (prev === item.id ? null : prev));
      }, 400);
    }
  };

  return (
    <div className="card game">
      <p className="hint">Toque em um item e depois no grupo certo.</p>
      <div className="pool">
        {remaining.map((it) => (
          <button
            key={it.id}
            type="button"
            className={`chip${selectedId === it.id ? ' sel' : ''}${badId === it.id ? ' bad' : ''}`}
            aria-pressed={selectedId === it.id}
            onClick={() => {
              setSelectedId(it.id);
            }}
          >
            {it.text}
          </button>
        ))}
      </div>
      <div className="buckets">
        {game.buckets.map((name, bi) => {
          const itemsInBucket = ordered.filter((it) => placed[it.id] === bi);
          return (
            <button
              key={name}
              type="button"
              className="bucket"
              aria-label={`Grupo ${name}`}
              onClick={() => {
                handleBucket(bi, name);
              }}
            >
              <h4>{name}</h4>
              <div className="in">
                {itemsInBucket.map((it) => (
                  <div key={it.id} className="chip good">
                    {it.text}
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn sm ghost" type="button" onClick={onRestart}>
          Recomeçar
        </button>
      </div>
      {finished ? (
        <GameResult total={game.items.length} errs={errs} awardedNow={awardedNow} />
      ) : null}
    </div>
  );
}

function MatchView({
  game,
  gameKey,
  attempt,
  onRestart,
}: {
  game: MatchGame;
  gameKey: string;
  attempt: number;
  onRestart: () => void;
}) {
  const { awardXp } = useAppActions();
  const rightItems = useMemo(
    () =>
      shuffle(
        game.pairs.map(([, right], i) => ({ text: right, pairIdx: i })),
        seededRng(`${gameKey}-m-${attempt}`),
      ),
    [attempt, game.pairs, gameKey],
  );
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<ReadonlySet<number>>(() => new Set());
  const [badRight, setBadRight] = useState<number | null>(null);
  const [errs, setErrs] = useState(0);
  const [awardedNow, setAwardedNow] = useState(false);

  const finished = matched.size === game.pairs.length;

  const handleRight = (pairIdx: number, text: string) => {
    if (selectedLeft === null || matched.has(pairIdx)) return;
    const expected = game.pairs[selectedLeft]?.[1];
    if (expected === text) {
      const next = new Set(matched);
      next.add(selectedLeft);
      setMatched(next);
      setSelectedLeft(null);
      if (next.size === game.pairs.length) {
        const got = awardXp(`game-${gameKey}`, 20, 'jogo concluído');
        if (errs === 0) awardXp(`gamep-${gameKey}`, 10, 'sem erros');
        setAwardedNow(got);
      }
    } else {
      setErrs((e) => e + 1);
      setBadRight(pairIdx);
      setTimeout(() => {
        setBadRight((prev) => (prev === pairIdx ? null : prev));
      }, 400);
    }
  };

  return (
    <div className="card game">
      <p className="hint">Toque em um item da esquerda e depois no par correspondente à direita.</p>
      <div className="match">
        <div className="col">
          {game.pairs.map(([left], i) => {
            const isGood = matched.has(i);
            return (
              <button
                key={left}
                type="button"
                className={`chip${isGood ? ' good' : selectedLeft === i ? ' sel' : ''}`}
                disabled={isGood}
                onClick={() => {
                  setSelectedLeft(i);
                }}
              >
                {left}
              </button>
            );
          })}
        </div>
        <div className="col">
          {rightItems.map((r) => {
            const isGood = matched.has(r.pairIdx);
            return (
              <button
                key={r.text}
                type="button"
                className={`chip${isGood ? ' good' : badRight === r.pairIdx ? ' bad' : ''}`}
                disabled={isGood}
                onClick={() => {
                  handleRight(r.pairIdx, r.text);
                }}
              >
                {r.text}
              </button>
            );
          })}
        </div>
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn sm ghost" type="button" onClick={onRestart}>
          Recomeçar
        </button>
      </div>
      {finished ? (
        <GameResult total={game.pairs.length} errs={errs} awardedNow={awardedNow} />
      ) : null}
    </div>
  );
}

function OrderView({
  game,
  gameKey,
  attempt,
  onRestart,
}: {
  game: OrderGame;
  gameKey: string;
  attempt: number;
  onRestart: () => void;
}) {
  const { awardXp } = useAppActions();
  const shuffled = useMemo(
    () =>
      shuffle(
        game.items.map((text, idx) => ({ text, idx })),
        seededRng(`${gameKey}-o-${attempt}`),
      ),
    [attempt, game.items, gameKey],
  );
  const [nextIdx, setNextIdx] = useState(0);
  const [badIdx, setBadIdx] = useState<number | null>(null);
  const [errs, setErrs] = useState(0);
  const [awardedNow, setAwardedNow] = useState(false);

  const placed = game.items.slice(0, nextIdx);
  const remaining = shuffled.filter((it) => it.idx >= nextIdx);
  const finished = nextIdx === game.items.length;

  const handlePick = (idx: number) => {
    if (idx === nextIdx) {
      const updated = nextIdx + 1;
      setNextIdx(updated);
      if (updated === game.items.length) {
        const got = awardXp(`game-${gameKey}`, 20, 'jogo concluído');
        if (errs === 0) awardXp(`gamep-${gameKey}`, 10, 'sem erros');
        setAwardedNow(got);
      }
    } else {
      setErrs((e) => e + 1);
      setBadIdx(idx);
      setTimeout(() => {
        setBadIdx((prev) => (prev === idx ? null : prev));
      }, 400);
    }
  };

  return (
    <div className="card game">
      <p className="hint">Toque nos passos na ordem em que acontecem.</p>
      <div className="order-list">
        {placed.map((text) => (
          <div key={text} className="chip good">
            {text}
          </div>
        ))}
      </div>
      <div className="pool">
        {remaining.map((it) => (
          <button
            key={it.idx}
            type="button"
            className={`chip${badIdx === it.idx ? ' bad' : ''}`}
            onClick={() => {
              handlePick(it.idx);
            }}
          >
            {it.text}
          </button>
        ))}
      </div>
      <div className="row">
        <button className="btn sm ghost" type="button" onClick={onRestart}>
          Recomeçar
        </button>
      </div>
      {finished ? (
        <GameResult total={game.items.length} errs={errs} awardedNow={awardedNow} />
      ) : null}
    </div>
  );
}

export function LessonGame({ game, gameKey }: { game: Game; gameKey: string }) {
  const [attempt, setAttempt] = useState(0);
  const restart = () => {
    setAttempt((a) => a + 1);
  };

  if (game.t === 'match') {
    return (
      <MatchView
        key={`${gameKey}-${attempt}`}
        game={game}
        gameKey={gameKey}
        attempt={attempt}
        onRestart={restart}
      />
    );
  }
  if (game.t === 'order') {
    return (
      <OrderView
        key={`${gameKey}-${attempt}`}
        game={game}
        gameKey={gameKey}
        attempt={attempt}
        onRestart={restart}
      />
    );
  }
  return (
    <ClassifyView
      key={`${gameKey}-${attempt}`}
      game={game}
      gameKey={gameKey}
      attempt={attempt}
      onRestart={restart}
    />
  );
}
