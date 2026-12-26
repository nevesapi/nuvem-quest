'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { Quiz } from '@/components/quiz/Quiz';
import { useAppState } from '@/components/shell/AppProvider';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { DOMAIN_IDS, DOMAINS, modules, type Question } from '@/content';
import { allQuestions, shuffle } from '@/lib/quiz';
import { pickWeak, topicOf, weakStats } from '@/lib/weak';

function accuracy(ok: number, bad: number): number | null {
  return ok + bad > 0 ? Math.round((ok / (ok + bad)) * 100) : null;
}

export function WeakTrainer() {
  const state = useAppState();
  const all = useMemo(() => allQuestions(), []);
  const [session, setSession] = useState<{
    readonly title: string;
    readonly questions: readonly Question[];
  } | null>(null);

  const { dom, top } = useMemo(() => weakStats(all, state.qstat), [all, state.qstat]);
  const answered = Object.keys(state.qstat).length;
  const missedNow = useMemo(
    () => all.filter((q) => state.qstat[q.key]?.last === false),
    [all, state.qstat],
  );

  if (session) {
    return (
      <>
        <Breadcrumbs
          items={[
            { label: 'Mapa', href: '/' },
            { label: 'Pontos fracos', href: '/pontos-fracos' },
            { label: session.title },
          ]}
        />
        <div className="row" style={{ marginBottom: 12 }}>
          <button
            className="btn sm ghost"
            type="button"
            onClick={() => {
              setSession(null);
            }}
          >
            ← Voltar ao resumo
          </button>
        </div>
        <h1>{session.title}</h1>
        <p>Feedback a cada resposta. O que você erra volta mais vezes nas próximas sessões.</p>
        <Quiz questions={session.questions} title={session.title} />
      </>
    );
  }

  const priorityDomain = DOMAIN_IDS.filter((d) => accuracy(dom[d].ok, dom[d].bad) !== null).sort(
    (x, y) => {
      const ay = accuracy(dom[y].ok, dom[y].bad) ?? 0;
      const ax = accuracy(dom[x].ok, dom[x].bad) ?? 0;
      return (100 - ay) * DOMAINS[y].w - (100 - ax) * DOMAINS[x].w;
    },
  )[0];

  const weakTopics = top
    .filter((t) => t.ok + t.bad >= 2)
    .map((t) => ({ ...t, acc: accuracy(t.ok, t.bad) ?? 0 }))
    .filter((t) => t.acc < 80)
    .sort((x, y) => x.acc - y.acc || y.bad - x.bad)
    .slice(0, 8);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Mapa', href: '/' }, { label: 'Pontos fracos' }]} />
      <h1>Treino de pontos fracos</h1>
      <p>
        Cada questão respondida no site (quizzes dos módulos, treino e simulados) entra no seu
        histórico. Aqui o site monta sessões com o que você mais erra, dando mais peso aos domínios
        que valem mais na prova.
      </p>

      {answered === 0 ? (
        <div className="callout warn">
          <span className="tag">Comece por aqui</span>
          <p>
            Ainda não há histórico. Faça um quiz de módulo ou um simulado rápido e volte. Enquanto
            isso, o treino abaixo sorteia questões variadas.
          </p>
        </div>
      ) : null}

      <div className="row" style={{ margin: '16px 0' }}>
        <button
          className="btn pri"
          type="button"
          onClick={() => {
            setSession({
              title: 'Treino de pontos fracos',
              questions: pickWeak(all, state.qstat, 15, Date.now()),
            });
          }}
        >
          {answered > 0 ? 'Treinar pontos fracos (15 questões)' : 'Treino variado (15 questões)'}
        </button>
        {missedNow.length > 0 ? (
          <button
            className="btn"
            type="button"
            onClick={() => {
              setSession({
                title: 'Refazer o que errei',
                questions: shuffle(missedNow).slice(0, 20),
              });
            }}
          >
            Refazer o que errei ({Math.min(20, missedNow.length)})
          </button>
        ) : null}
      </div>

      <h2>Desempenho por domínio</h2>
      <div className="dom card">
        {DOMAIN_IDS.map((d) => {
          const info = dom[d];
          const acc = accuracy(info.ok, info.bad);
          const isPriority = d === priorityDomain && acc !== null && acc < 90;
          return (
            <div key={d}>
              <span>
                D{d} {DOMAINS[d].n} · peso {DOMAINS[d].w}%{isPriority ? ' · prioridade' : ''}
              </span>
              <span className="pct">
                {acc === null ? 'sem dados' : `${acc}% · ${info.seen}/${info.tot} vistas`}
              </span>
              <div className="bar">
                <i style={{ width: `${acc ?? 0}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {weakTopics.length > 0 ? (
        <div>
          <h2 style={{ marginTop: 26 }}>Tópicos para reforçar</h2>
          <div className="tbl">
            <table>
              <thead>
                <tr>
                  <th scope="col">Tópico</th>
                  <th scope="col">Acertos</th>
                  <th scope="col">Ação</th>
                </tr>
              </thead>
              <tbody>
                {weakTopics.map((t) => {
                  const targetMod = t.mod ? modules.find((m) => m.id === t.mod) : undefined;
                  return (
                    <tr key={t.name}>
                      <td>{t.name}</td>
                      <td>
                        {t.acc}% ({t.ok}/{t.ok + t.bad})
                      </td>
                      <td>
                        <div className="row" style={{ gap: 6 }}>
                          <button
                            className="btn sm"
                            type="button"
                            onClick={() => {
                              setSession({
                                title: `Treino: ${t.name}`,
                                questions: pickWeak(
                                  all,
                                  state.qstat,
                                  10,
                                  Date.now(),
                                  (q) => topicOf(q) === t.name,
                                ),
                              });
                            }}
                          >
                            Treinar
                          </button>
                          {targetMod ? (
                            <Link className="btn sm ghost" href={`/modulos/${targetMod.id}`}>
                              Estudar
                            </Link>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {answered > 0 ? (
        <p className="tag" style={{ marginTop: 20 }}>
          Seu histórico fica salvo neste navegador.
        </p>
      ) : null}
    </>
  );
}
