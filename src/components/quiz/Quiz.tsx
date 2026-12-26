'use client';

import { useMemo, useRef, useState } from 'react';

import { FormattedText } from '@/components/lesson/FormattedText';
import { useAppActions } from '@/components/shell/AppProvider';
import { isMulti, isRight, shuffle } from '@/lib/quiz/helpers';

export interface QuizQuestion {
  readonly key?: string;
  readonly q: string;
  readonly o: readonly string[];
  readonly a: number | readonly number[];
  readonly e: string;
  readonly fix?: boolean;
}

export interface QuizFinishResult {
  readonly right: number;
  readonly total: number;
  readonly pct: number;
  readonly wrong: readonly QuizQuestion[];
}

const LETTERS = 'ABCDE';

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

interface SessionProps {
  readonly questions: readonly QuizQuestion[];
  readonly xpKey: string | null;
  readonly pts: number;
  readonly label: string;
  readonly title: string;
  readonly seed: string;
  readonly onFinish?: (result: QuizFinishResult) => void;
  readonly onReviewWrong: (wrong: readonly QuizQuestion[]) => void;
  readonly onReplay: () => void;
}

function QuizSession({
  questions,
  xpKey,
  pts,
  label,
  title,
  seed,
  onFinish,
  onReviewWrong,
  onReplay,
}: SessionProps) {
  const { awardXp, recordQuestion } = useAppActions();
  const [idx, setIdx] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const [wrongList, setWrongList] = useState<readonly QuizQuestion[]>([]);
  const [picks, setPicks] = useState<readonly number[]>([]);
  const [settled, setSettled] = useState(false);
  const [done, setDone] = useState(false);
  const fbRef = useRef<HTMLDivElement>(null);

  const optionOrders = useMemo(() => {
    const rng = seededRng(seed);
    return questions.map((q) => {
      const indices = q.o.map((_, i) => i);
      return q.fix ? indices : shuffle(indices, rng);
    });
  }, [questions, seed]);

  if (questions.length === 0) {
    return (
      <div className="card result">
        <p>Nenhuma questão disponível.</p>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((rightCount / questions.length) * 100);
    return (
      <div className="qwrap">
        <div className="card result">
          <span className="tag">{title}</span>
          <div className="big">{pct}%</div>
          <p style={{ margin: '8px auto 16px' }}>
            {rightCount} de {questions.length} certas.{' '}
            {pct >= 70
              ? 'Acima da nota de corte da prova (70%).'
              : 'A prova exige cerca de 70%. Revise os erros e tente de novo.'}
          </p>
          <div className="row" style={{ justifyContent: 'center' }}>
            {wrongList.length > 0 ? (
              <button
                className="btn"
                type="button"
                onClick={() => {
                  onReviewWrong(wrongList);
                }}
              >
                Refazer só os erros ({wrongList.length})
              </button>
            ) : null}
            <button className="btn pri" type="button" onClick={onReplay}>
              Jogar de novo
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[idx];
  const ord = optionOrders[idx] ?? [];
  if (!q) return null;

  const multi = isMulti(q);
  const correctIndices: readonly number[] = typeof q.a === 'number' ? [q.a] : q.a;
  const requiredCount = correctIndices.length;

  const settleWith = (finalPicks: readonly number[]) => {
    const ok = isRight(q, finalPicks);
    setPicks(finalPicks);
    setSettled(true);
    if (q.key) recordQuestion(q.key, ok);
    if (ok) {
      setRightCount((c) => c + 1);
      if (xpKey) awardXp(`${xpKey}-${idx}`, pts, 'resposta certa');
    } else {
      setWrongList((prev) => [...prev, q]);
    }
    requestAnimationFrame(() => {
      const reduced =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (fbRef.current && typeof fbRef.current.scrollIntoView === 'function') {
        fbRef.current.scrollIntoView({
          block: 'nearest',
          behavior: reduced ? 'auto' : 'smooth',
        });
      }
    });
  };

  const handleOptionClick = (origIdx: number) => {
    if (settled) return;
    if (multi) {
      if (picks.includes(origIdx)) {
        setPicks(picks.filter((x) => x !== origIdx));
      } else if (picks.length < requiredCount) {
        setPicks([...picks, origIdx]);
      }
    } else {
      settleWith([origIdx]);
    }
  };

  const handleNext = () => {
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setPicks([]);
      setSettled(false);
    } else {
      setDone(true);
      const pct = Math.round((rightCount / questions.length) * 100);
      onFinish?.({ right: rightCount, total: questions.length, pct, wrong: wrongList });
    }
  };

  const isCorrectNow = settled && isRight(q, picks);

  return (
    <div className="qwrap">
      <div className="qhead">
        <span className="tag">
          {label} {idx + 1} de {questions.length}
        </span>
        <span className="tag">{rightCount} certas</span>
      </div>
      <div className="qtext">
        <FormattedText text={q.q} />
      </div>
      {multi ? <span className="qmulti">Selecione {requiredCount} alternativas</span> : null}
      <div className="opts" role={multi ? 'group' : 'radiogroup'} aria-label="Alternativas">
        {ord.map((origIdx, pos) => {
          const text = q.o[origIdx] ?? '';
          const isSelected = picks.includes(origIdx);
          const isCorrectOpt = correctIndices.includes(origIdx);
          let optClass = 'opt';
          if (settled) {
            if (isCorrectOpt) optClass += ' right';
            else if (isSelected) optClass += ' wrong';
          } else if (isSelected) {
            optClass += ' sel';
          }
          return (
            <button
              key={origIdx}
              type="button"
              className={optClass}
              disabled={settled}
              aria-pressed={multi ? isSelected : undefined}
              onClick={() => {
                handleOptionClick(origIdx);
              }}
            >
              <span className="l">{LETTERS[pos] ?? String(pos + 1)}</span>
              <span>
                <FormattedText text={text} />
              </span>
            </button>
          );
        })}
      </div>

      {multi && !settled ? (
        <div className="row" style={{ marginTop: 12 }}>
          <button
            className="btn pri"
            type="button"
            disabled={picks.length !== requiredCount}
            onClick={() => {
              settleWith(picks);
            }}
          >
            Confirmar resposta
          </button>
        </div>
      ) : null}

      {settled ? (
        <div ref={fbRef}>
          <div className={`expl${isCorrectNow ? '' : ' no'}`} role="status">
            <span className="vd">{isCorrectNow ? '✓ Correto' : '✕ Incorreto'}</span>
            <div className="ex-row">
              <span className="ex-l">
                {correctIndices.length > 1 ? 'Respostas corretas' : 'Resposta correta'}
              </span>
              <ul className="ex-ans">
                {correctIndices.map((ci) => (
                  <li key={ci}>
                    <FormattedText text={q.o[ci] ?? ''} />
                  </li>
                ))}
              </ul>
            </div>
            {!isCorrectNow ? (
              <div className="ex-row">
                <span className="ex-l">Você marcou</span>
                <ul className="ex-ans mine">
                  {picks.map((pi) => (
                    <li key={pi}>
                      <FormattedText text={q.o[pi] ?? ''} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {q.e ? (
              <div className="ex-row">
                <span className="ex-l">Por quê</span>
                <p className="ex-why">
                  <FormattedText text={q.e} />
                </p>
              </div>
            ) : null}
          </div>
          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn pri" type="button" onClick={handleNext}>
              {idx + 1 < questions.length ? 'Próxima' : 'Ver resultado'}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function Quiz({
  questions,
  xpKey = null,
  pts = 5,
  label = 'Questão',
  title = 'Resultado',
  onFinish,
}: {
  questions: readonly QuizQuestion[];
  xpKey?: string | null;
  pts?: number;
  label?: string;
  title?: string;
  onFinish?: (result: QuizFinishResult) => void;
}) {
  const [session, setSession] = useState<{
    readonly id: number;
    readonly list: readonly QuizQuestion[];
    readonly reviewMode: boolean;
  }>(() => ({ id: 0, list: questions, reviewMode: false }));

  return (
    <QuizSession
      key={`${xpKey ?? title}-${session.id}`}
      questions={session.reviewMode ? session.list : questions}
      xpKey={session.reviewMode ? null : xpKey}
      pts={pts}
      label={session.reviewMode ? 'Revisão' : label}
      title={session.reviewMode ? 'Revisão dos erros' : title}
      seed={`${xpKey ?? title}-${session.id}`}
      onFinish={session.reviewMode ? undefined : onFinish}
      onReviewWrong={(wrong) => {
        setSession((prev) => ({ id: prev.id + 1, list: [...wrong], reviewMode: true }));
      }}
      onReplay={() => {
        setSession((prev) => ({ id: prev.id + 1, list: questions, reviewMode: false }));
      }}
    />
  );
}
