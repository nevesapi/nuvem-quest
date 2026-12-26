'use client';

import { useState } from 'react';

import { FormattedText } from '@/components/lesson/FormattedText';

import { MissionCard } from './MissionCard';

const ACTIONS = [
  's3:GetObject',
  's3:PutObject',
  's3:DeleteObject',
  's3:*',
  'ec2:RunInstances',
  'iam:CreateUser',
  '*',
] as const;

const RESOURCES = ['arn:aws:s3:::relatorios/*', 'arn:aws:s3:::*', '*'] as const;

const TESTS: readonly (readonly [string, string, string, boolean])[] = [
  ['Maria lê relatorios/q1.pdf', 's3:GetObject', 'arn:aws:s3:::relatorios/q1.pdf', true],
  ['Maria apaga relatorios/q1.pdf', 's3:DeleteObject', 'arn:aws:s3:::relatorios/q1.pdf', false],
  ['Maria lê financeiro/folha.xlsx', 's3:GetObject', 'arn:aws:s3:::financeiro/folha.xlsx', false],
  ['Maria lança uma instância EC2', 'ec2:RunInstances', 'arn:aws:ec2:*:*:instance/*', false],
  ['Maria cria um usuário IAM', 'iam:CreateUser', 'arn:aws:iam::123456789012:user/novo', false],
];

const MISSION_ITEMS = [
  'Maria é analista e só precisa **ler os relatórios do bucket `relatorios`**.',
  'Passe nos **5 testes** de acesso.',
  'Siga o **privilégio mínimo**: nada além do necessário.',
] as const;

const RULES = [
  'Tudo é **negado por padrão**.',
  'Uma permissão **Allow** libera a ação.',
  'Um **Deny explícito** vence qualquer Allow.',
  'Dê só o necessário: **privilégio mínimo**.',
] as const;

interface Statement {
  readonly id: number;
  readonly eff: 'Allow' | 'Deny';
  readonly acts: readonly string[];
  readonly res: string;
}

function actMatch(pattern: string, action: string): boolean {
  return (
    pattern === '*' ||
    pattern === action ||
    (pattern.endsWith(':*') && action.startsWith(pattern.slice(0, -1)))
  );
}

function resMatch(pattern: string, resource: string): boolean {
  if (pattern === '*') return true;
  if (pattern.endsWith('*')) {
    return (
      resource.startsWith(pattern.slice(0, -1)) ||
      (pattern === 'arn:aws:s3:::*' && resource.startsWith('arn:aws:s3:::'))
    );
  }
  return pattern === resource;
}

function evaluateAccess(stmts: readonly Statement[], act: string, res: string): string {
  let allow = false;
  for (const s of stmts) {
    if (s.acts.some((a) => actMatch(a, act)) && resMatch(s.res, res)) {
      if (s.eff === 'Deny') return 'Negado (negação explícita)';
      allow = true;
    }
  }
  return allow ? 'Permitido' : 'Negado (padrão: tudo é negado)';
}

export function IamLab({ onComplete }: { onComplete: () => void }) {
  const [stmts, setStmts] = useState<readonly Statement[]>([
    { id: 1, eff: 'Allow', acts: ['s3:GetObject'], res: RESOURCES[1] },
  ]);
  const [completed, setCompleted] = useState(false);

  const checkAndUpdate = (next: readonly Statement[]) => {
    setStmts(next);
    const passCount = TESTS.filter(([, a, r, want]) => {
      const allowed = evaluateAccess(next, a, r) === 'Permitido';
      return allowed === want;
    }).length;
    const tight = next.every(
      (s) =>
        s.eff === 'Deny' ||
        (!s.acts.includes('*') &&
          !s.acts.includes('s3:*') &&
          s.res !== '*' &&
          s.res !== 'arn:aws:s3:::*'),
    );
    if (!completed && passCount === TESTS.length && tight) {
      setCompleted(true);
      onComplete();
    }
  };

  const results = TESTS.map(([desc, act, res, want]) => {
    const got = evaluateAccess(stmts, act, res);
    const allowed = got === 'Permitido';
    const good = allowed === want;
    return { desc, got, want, good };
  });
  const passCount = results.filter((r) => r.good).length;
  const tight = stmts.every(
    (s) =>
      s.eff === 'Deny' ||
      (!s.acts.includes('*') &&
        !s.acts.includes('s3:*') &&
        s.res !== '*' &&
        s.res !== 'arn:aws:s3:::*'),
  );
  const allPass = passCount === TESTS.length;

  const policyJson = JSON.stringify(
    {
      Version: '2012-10-17',
      Statement: stmts.map((s) => ({
        Effect: s.eff,
        Action: s.acts.length === 1 ? s.acts[0] : s.acts,
        Resource: s.res,
      })),
    },
    null,
    2,
  );

  return (
    <>
      <MissionCard
        title="Missão"
        items={MISSION_ITEMS}
        done={[allPass, allPass, allPass && tight]}
      />

      <div className="callout">
        <span className="tag">Regras do IAM que caem na prova</span>
        <ul style={{ margin: 0, paddingLeft: '1.2em' }}>
          {RULES.map((r) => (
            <li key={r}>
              <FormattedText text={r} />
            </li>
          ))}
        </ul>
      </div>

      <div className="lab">
        <div>
          <div style={{ display: 'grid', gap: 12 }}>
            {stmts.map((s, idx) => (
              <div key={s.id} className="console">
                <div className="bar">
                  <span>Instrução {idx + 1}</span>
                  {stmts.length > 1 ? (
                    <button
                      className="icon-btn"
                      type="button"
                      onClick={() => {
                        checkAndUpdate(stmts.filter((x) => x.id !== s.id));
                      }}
                    >
                      remover
                    </button>
                  ) : (
                    <span />
                  )}
                </div>
                <div className="body">
                  <div className="fld">
                    <label htmlFor={`ie-${s.id}`}>Efeito</label>
                    <select
                      className="field"
                      id={`ie-${s.id}`}
                      value={s.eff}
                      onChange={(e) => {
                        const eff = e.target.value === 'Deny' ? 'Deny' : 'Allow';
                        checkAndUpdate(stmts.map((x) => (x.id === s.id ? { ...x, eff } : x)));
                      }}
                    >
                      <option value="Allow">Allow</option>
                      <option value="Deny">Deny</option>
                    </select>
                  </div>

                  <div className="fld">
                    <span className="tag">Ações</span>
                    <div className="tabs">
                      {ACTIONS.map((a) => {
                        const on = s.acts.includes(a);
                        return (
                          <button
                            key={a}
                            type="button"
                            className={`chip${on ? ' sel' : ''}`}
                            aria-pressed={on}
                            onClick={() => {
                              const nextActs = on ? s.acts.filter((x) => x !== a) : [...s.acts, a];
                              checkAndUpdate(
                                stmts.map((x) => (x.id === s.id ? { ...x, acts: nextActs } : x)),
                              );
                            }}
                          >
                            {a}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="fld">
                    <label htmlFor={`ir-${s.id}`}>Recurso</label>
                    <select
                      className="field"
                      id={`ir-${s.id}`}
                      value={s.res}
                      onChange={(e) => {
                        const res = e.target.value;
                        checkAndUpdate(stmts.map((x) => (x.id === s.id ? { ...x, res } : x)));
                      }}
                    >
                      {RESOURCES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    <span className="help">
                      <code>*</code> significa tudo. Quanto mais largo, maior o risco.
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="row" style={{ marginTop: 12 }}>
            <button
              className="btn"
              type="button"
              onClick={() => {
                const nextId = Math.max(0, ...stmts.map((s) => s.id)) + 1;
                checkAndUpdate([
                  ...stmts,
                  { id: nextId, eff: 'Allow', acts: [], res: RESOURCES[0] },
                ]);
              }}
            >
              Adicionar instrução
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <span className="tag">Política gerada (JSON)</span>
          <pre className="json">{policyJson}</pre>

          <span className="tag">Testes de acesso</span>
          <div style={{ display: 'grid', gap: 8 }}>
            {results.map((r) => (
              <div
                key={r.desc}
                className={`chip ${r.good ? 'good' : 'bad'}`}
                style={{ cursor: 'default' }}
              >
                {r.good ? '✓ ' : '✗ '}
                {r.desc} → {r.got}
                {r.good ? '' : ` (esperado: ${r.want ? 'permitido' : 'negado'})`}
              </div>
            ))}
          </div>

          {allPass ? (
            tight ? (
              <div className="callout">
                <span className="tag">Missão cumprida</span>
                <p>Todos os testes passam e a política segue o privilégio mínimo. +40 XP.</p>
              </div>
            ) : (
              <div className="callout warn">
                <span className="tag">Quase</span>
                <p>
                  Passou nos testes, mas a política é larga demais (curingas em ação ou recurso).
                  Estreite para dar só o necessário.
                </p>
              </div>
            )
          ) : (
            <p className="tag">
              {passCount} de {TESTS.length} testes corretos.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
