'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

import { FormattedText } from '@/components/lesson/FormattedText';
import { useAppActions, useAppState } from '@/components/shell/AppProvider';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { TOTAL_QUESTIONS, moduleCatalog } from '@/content/catalog';
import { DOMAIN_IDS, DOMAINS } from '@/content/domains';
import { isMulti, isRight, shuffle } from '@/lib/quiz/helpers';
import { modOf } from '@/lib/weak';

import type { DomainId, Question } from '@/content/types';

const LETTERS = 'ABCDE';

interface ActiveExam {
  readonly questions: readonly Question[];
  readonly orders: readonly (readonly number[])[];
  readonly totalSeconds: number;
}

interface FinishedExam {
  readonly questions: readonly Question[];
  readonly answers: readonly (readonly number[])[];
  readonly ok: number;
  readonly pct: number;
  readonly est: number;
  readonly byDomain: Readonly<Record<DomainId, readonly [number, number]>>;
  readonly missed: readonly number[];
}

function formatTime(secs: number): string {
  const safe = Math.max(0, secs);
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function sourceName(q: Question): string {
  if (q.mod === 'bank') return `Banco · ${q.t ?? ''}`;
  const mod = moduleCatalog.find((m) => m.id === q.mod);
  return mod ? mod.title : '';
}

export function ExamRunner() {
  const state = useAppState();
  const { store, awardXp, recordQuestion } = useAppActions();

  const [exam, setExam] = useState<ActiveExam | null>(null);
  const [starting, setStarting] = useState(false);
  const [answers, setAnswers] = useState<readonly (readonly number[])[]>([]);
  const [flags, setFlags] = useState<readonly boolean[]>([]);
  const [cur, setCur] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [confirmUnanswered, setConfirmUnanswered] = useState(false);
  const [result, setResult] = useState<FinishedExam | null>(null);

  const answersRef = useRef(answers);
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  const finishExam = useCallback(
    (currentExam: ActiveExam, currentAnswers: readonly (readonly number[])[]) => {
      let ok = 0;
      const byD: Record<DomainId, [number, number]> = {
        1: [0, 0],
        2: [0, 0],
        3: [0, 0],
        4: [0, 0],
      };
      const missed: number[] = [];

      currentExam.questions.forEach((q, i) => {
        const ans = currentAnswers[i] ?? [];
        const right = isRight(q, ans);
        byD[q.d][1] += 1;
        if (right) {
          ok += 1;
          byD[q.d][0] += 1;
        } else {
          missed.push(i);
        }
        recordQuestion(q.key, right);
      });

      const pct = Math.round((ok / currentExam.questions.length) * 100);
      const est = Math.round(100 + pct * 9);
      const date = new Date().toLocaleDateString('pt-BR');
      store.update((s) => ({
        ...s,
        exams: [...s.exams, { date, n: currentExam.questions.length, pct, est }],
      }));
      awardXp(`exam-${Date.now()}`, ok * 2, 'simulado concluído');

      setExam(null);
      setConfirmUnanswered(false);
      setResult({
        questions: currentExam.questions,
        answers: currentAnswers,
        ok,
        pct,
        est,
        byDomain: byD,
        missed,
      });
      if (typeof window !== 'undefined') window.scrollTo(0, 0);
    },
    [awardXp, recordQuestion, store],
  );

  useEffect(() => {
    if (!exam) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          finishExam(exam, answersRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      clearInterval(id);
    };
  }, [exam, finishExam]);

  const startExam = async (count: number, mins: number) => {
    if (starting) return;
    setStarting(true);
    try {
      const { allQuestions, sample } = await import('@/lib/quiz');
      const qs = sample(allQuestions(), count);
      const orders = qs.map((q) => shuffle(q.o.map((_, i) => i)));
      const initialAnswers = qs.map(() => []);
      answersRef.current = initialAnswers;
      setExam({ questions: qs, orders, totalSeconds: mins * 60 });
      setAnswers(initialAnswers);
      setFlags(qs.map(() => false));
      setCur(0);
      setSecondsLeft(mins * 60);
      setConfirmUnanswered(false);
      setResult(null);
      if (typeof window !== 'undefined') window.scrollTo(0, 0);
    } finally {
      setStarting(false);
    }
  };

  if (result) {
    return (
      <>
        <Breadcrumbs
          items={[
            { label: 'Mapa', href: '/' },
            { label: 'Simulado', href: '/simulado' },
            { label: 'Resultado' },
          ]}
        />
        <div className="card result">
          <span className="tag">Resultado do simulado</span>
          <div className="big">{result.pct}%</div>
          <p style={{ margin: '8px auto' }}>
            {result.ok} de {result.questions.length} certas. Nota estimada: {result.est} de 1000.{' '}
            {result.pct >= 70
              ? 'Acima do corte de 700.'
              : 'Abaixo do corte de 700. Revise os domínios mais fracos.'}
          </p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button
              className="btn pri"
              type="button"
              onClick={() => {
                setResult(null);
              }}
            >
              Novo simulado
            </button>
            <Link className="btn" href="/pontos-fracos">
              Treinar pontos fracos
            </Link>
            <Link className="btn" href="/">
              Voltar ao mapa
            </Link>
          </div>
        </div>

        <h2 style={{ marginTop: 26 }}>Por domínio</h2>
        <div className="dom card">
          {DOMAIN_IDS.map((d) => {
            const [hits, total] = result.byDomain[d];
            const p = total ? Math.round((hits / total) * 100) : 0;
            return (
              <div key={d}>
                <span>
                  D{d} {DOMAINS[d].n} · peso {DOMAINS[d].w}%{total ? '' : ' (sem questões)'}
                </span>
                <span className="pct">{total ? `${hits}/${total}` : '-'}</span>
                <div className="bar">
                  <i style={{ width: `${p}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <h2 style={{ marginTop: 26 }}>Revisão dos erros ({result.missed.length})</h2>
        <div style={{ display: 'grid', gap: 14 }}>
          {result.missed.map((i) => {
            const q = result.questions[i];
            if (!q) return null;
            const userAns = result.answers[i] ?? [];
            const correctIndices: readonly number[] = typeof q.a === 'number' ? [q.a] : q.a;
            const targetModId = modOf(q);
            const targetMod = targetModId
              ? moduleCatalog.find((m) => m.id === targetModId)
              : undefined;

            return (
              <div key={q.key} className="card">
                <span className="tag">
                  Questão {i + 1} · {sourceName(q)}
                </span>
                <p className="qtext" style={{ marginTop: 8 }}>
                  <FormattedText text={q.q} />
                </p>
                <p>
                  <b>Sua resposta: </b>
                  {userAns.length > 0
                    ? userAns.map((x, idx) => (
                        <span key={x}>
                          {idx > 0 ? '; ' : ''}
                          <FormattedText text={q.o[x] ?? ''} />
                        </span>
                      ))
                    : 'em branco'}
                </p>
                <div className="expl">
                  <div>
                    <b>Certa: </b>
                    {correctIndices.map((x) => q.o[x] ?? '').join('; ')}
                  </div>
                  {q.e ? (
                    <p className="ex-why">
                      <FormattedText text={q.e} />
                    </p>
                  ) : null}
                </div>
                {targetMod ? (
                  <p style={{ margin: '10px 0 0' }}>
                    <Link className="btn sm ghost" href={`/modulos/${targetMod.id}`}>
                      Estudar: módulo {targetMod.n} · {targetMod.title}
                    </Link>
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </>
    );
  }

  if (exam) {
    const q = exam.questions[cur];
    const ord = exam.orders[cur] ?? [];
    const curAns = answers[cur] ?? [];
    if (!q) return null;

    const multi = isMulti(q);
    const required = typeof q.a === 'number' ? 1 : q.a.length;
    const answeredCount = answers.filter((a) => a.length > 0).length;
    const allAnswered = answeredCount === exam.questions.length;
    const unansweredCount = exam.questions.length - answeredCount;

    const toggleOption = (origIdx: number) => {
      setAnswers((prev) =>
        prev.map((arr, idx) => {
          if (idx !== cur) return arr;
          if (!multi) return [origIdx];
          if (arr.includes(origIdx)) return arr.filter((x) => x !== origIdx);
          if (arr.length < required) return [...arr, origIdx];
          return arr;
        }),
      );
    };

    const tryFinish = () => {
      if (unansweredCount > 0) setConfirmUnanswered(true);
      else finishExam(exam, answers);
    };

    return (
      <>
        <div className="exam-bar">
          <span className="tag">{exam.questions.length} questões</span>
          <span className="tag exam-cnt">
            {answeredCount}/{exam.questions.length} respondidas
          </span>
          <span className={`timer${secondsLeft < 300 ? ' low' : ''}`} aria-live="off">
            {formatTime(secondsLeft)}
          </span>
          <span className="exam-act">
            {allAnswered ? (
              <button className="btn sm pri" type="button" onClick={tryFinish}>
                Finalizar simulado
              </button>
            ) : null}
            <button
              className="btn sm ghost"
              type="button"
              onClick={() => {
                finishExam(exam, answers);
              }}
            >
              Encerrar agora
            </button>
          </span>
        </div>

        <div className="qnav" role="navigation" aria-label="Navegação das questões do simulado">
          {exam.questions.map((item, i) => {
            const isAns = (answers[i]?.length ?? 0) > 0;
            const isFlag = Boolean(flags[i]);
            const isCur = i === cur;
            const cls = [isAns ? 'ans' : '', isFlag ? 'flag' : '', isCur ? 'cur' : '']
              .filter(Boolean)
              .join(' ');
            return (
              <button
                key={item.key}
                type="button"
                className={cls || undefined}
                aria-label={`Ir para a questão ${i + 1}${isAns ? ', respondida' : ', sem resposta'}${isFlag ? ', marcada para revisar' : ''}`}
                aria-current={isCur ? 'step' : undefined}
                onClick={() => {
                  setCur(i);
                  setConfirmUnanswered(false);
                }}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        <div className="qleg" aria-hidden="true">
          <span>
            <i className="k ans" />
            Respondida
          </span>
          <span>
            <i className="k flag" />
            Marcada
          </span>
          <span>
            <i className="k cur" />
            Atual
          </span>
          <span>
            <i className="k" />
            Em branco
          </span>
        </div>

        <div className="qwrap">
          <div className="qhead">
            <span className="tag">
              Questão {cur + 1} de {exam.questions.length}
            </span>
            <button
              className="btn sm ghost"
              type="button"
              onClick={() => {
                setFlags((prev) => prev.map((f, i) => (i === cur ? !f : f)));
              }}
            >
              {flags[cur] ? 'Desmarcar revisão' : 'Marcar para revisar'}
            </button>
          </div>
          <div className="qtext">
            <FormattedText text={q.q} />
          </div>
          {multi ? <span className="qmulti">Selecione {required} alternativas</span> : null}
          <div className="opts" role={multi ? 'group' : 'radiogroup'} aria-label="Alternativas">
            {ord.map((origIdx, pos) => {
              const selected = curAns.includes(origIdx);
              return (
                <button
                  key={origIdx}
                  type="button"
                  className={`opt${selected ? ' sel' : ''}`}
                  aria-pressed={selected}
                  onClick={() => {
                    toggleOption(origIdx);
                  }}
                >
                  <span className="l">{LETTERS[pos] ?? String(pos + 1)}</span>
                  <span>
                    <FormattedText text={q.o[origIdx] ?? ''} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pager">
            <button
              className="btn ghost"
              type="button"
              disabled={cur === 0}
              onClick={() => {
                setCur((c) => Math.max(0, c - 1));
                setConfirmUnanswered(false);
              }}
            >
              ← Anterior
            </button>
            {cur < exam.questions.length - 1 ? (
              <button
                className="btn"
                type="button"
                onClick={() => {
                  setCur((c) => Math.min(exam.questions.length - 1, c + 1));
                  setConfirmUnanswered(false);
                }}
              >
                Próxima →
              </button>
            ) : (
              <button className="btn pri" type="button" onClick={tryFinish}>
                Finalizar simulado
              </button>
            )}
          </div>

          {confirmUnanswered ? (
            <div className="callout warn" role="alert">
              <p>Faltam {unansweredCount} questões sem resposta. Finalizar mesmo assim?</p>
              <div className="row">
                <button
                  className="btn sm pri"
                  type="button"
                  onClick={() => {
                    finishExam(exam, answers);
                  }}
                >
                  Sim, finalizar
                </button>
                <button
                  className="btn sm ghost"
                  type="button"
                  onClick={() => {
                    setConfirmUnanswered(false);
                  }}
                >
                  Voltar
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </>
    );
  }

  const history = [...state.exams].slice(-5).reverse();

  return (
    <>
      <Breadcrumbs items={[{ label: 'Mapa', href: '/' }, { label: 'Simulado' }]} />
      <h1>Simulado cronometrado</h1>
      <p>
        Sem feedback durante a prova, como no exame real. Você pode marcar questões para revisar e
        navegar entre elas. As questões são sorteadas respeitando o peso dos domínios.
      </p>
      <div className="callout warn">
        <span className="tag">Antes de começar</span>
        <p>
          O banco tem {TOTAL_QUESTIONS} questões. Cada tentativa sorteia um conjunto diferente. A
          nota mostrada é uma estimativa: a AWS usa escala de 100 a 1000 e nota mínima de 700.
        </p>
      </div>
      <div className="row">
        <button
          className="btn"
          type="button"
          disabled={starting}
          onClick={() => {
            void startExam(20, 30);
          }}
        >
          Treino rápido (20 questões, 30 min)
        </button>
        <button
          className="btn"
          type="button"
          disabled={starting}
          onClick={() => {
            void startExam(40, 60);
          }}
        >
          Treino rápido (40 questões, 60 min)
        </button>
        <button
          className="btn pri"
          type="button"
          disabled={starting}
          onClick={() => {
            void startExam(65, 90);
          }}
        >
          Simulado completo (65 questões, 90 min)
        </button>
      </div>

      {history.length > 0 ? (
        <div>
          <h2 style={{ marginTop: 30 }}>Últimas tentativas</h2>
          <div className="tbl">
            <table>
              <thead>
                <tr>
                  <th scope="col">Data</th>
                  <th scope="col">Questões</th>
                  <th scope="col">Acertos</th>
                  <th scope="col">Estimativa</th>
                </tr>
              </thead>
              <tbody>
                {history.map((e, i) => (
                  <tr key={`${e.date}-${e.n}-${i}`}>
                    <td>{e.date}</td>
                    <td>{String(e.n)}</td>
                    <td>{e.pct}%</td>
                    <td>
                      {String(e.est)}
                      {e.pct >= 70 ? ' · acima do corte' : ' · abaixo do corte'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </>
  );
}
