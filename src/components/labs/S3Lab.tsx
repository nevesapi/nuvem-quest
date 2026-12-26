'use client';

import { useState } from 'react';

import { MissionCard } from './MissionCard';

interface StorageClass {
  readonly name: string;
  readonly price: number;
  readonly summary: string;
  readonly when: string;
}

const CLASSES: readonly StorageClass[] = [
  {
    name: 'Standard',
    price: 0.023,
    summary: 'Acesso frequente',
    when: 'Dados quentes: sites, apps, análises.',
  },
  {
    name: 'Standard-IA',
    price: 0.0125,
    summary: 'Acesso infrequente',
    when: 'Acessados raramente, mas precisam de resposta imediata.',
  },
  {
    name: 'Glacier Instant Retrieval',
    price: 0.004,
    summary: 'Arquivo, leitura imediata',
    when: 'Arquivo consultado cerca de uma vez por trimestre.',
  },
  {
    name: 'Glacier Flexible Retrieval',
    price: 0.0036,
    summary: 'Arquivo, minutos a horas',
    when: 'Backups e arquivos que podem esperar para voltar.',
  },
  {
    name: 'Glacier Deep Archive',
    price: 0.00099,
    summary: 'Arquivo de longo prazo',
    when: 'Retenção de anos (conformidade), recuperação em horas.',
  },
];

const FILES: readonly { readonly name: string; readonly gb: number }[] = [
  { name: 'relatorio.pdf', gb: 0.002 },
  { name: 'foto.jpg', gb: 0.005 },
  { name: 'backup-2022.zip', gb: 50 },
  { name: 'logs.txt', gb: 1 },
];

const MISSION_ITEMS = [
  'Crie um bucket com **bloqueio de acesso público ligado**.',
  'Envie **3 ou mais objetos**.',
  'Coloque o backup antigo em uma **classe de arquivo** (Glacier).',
  'Crie uma **regra de ciclo de vida** que mova objetos para uma classe mais barata.',
] as const;

function money(v: number): string {
  return `US$ ${v.toFixed(v < 1 ? 4 : 2)}`;
}

export function S3Lab({ onComplete }: { onComplete: () => void }) {
  const [bucketName, setBucketName] = useState('');
  const [blockPublic, setBlockPublic] = useState(true);
  const [versioning, setVersioning] = useState(false);
  const [msg, setMsg] = useState('');

  const [bucket, setBucket] = useState<{ name: string; block: boolean; ver: boolean } | null>(null);
  const [selectedFile, setSelectedFile] = useState(FILES[0]?.name ?? 'relatorio.pdf');
  const [selectedClass, setSelectedClass] = useState('Standard');
  const [objects, setObjects] = useState<readonly { name: string; gb: number; cls: string }[]>([]);
  const [ruleDays, setRuleDays] = useState(30);
  const [ruleTarget, setRuleTarget] = useState('Standard-IA');
  const [rules, setRules] = useState<readonly { days: number; to: string }[]>([]);
  const [completed, setCompleted] = useState(false);

  const hasGlacier = objects.some((o) => o.cls.startsWith('Glacier'));
  const missionState = [
    Boolean(bucket?.block),
    objects.length >= 3,
    hasGlacier,
    rules.length > 0,
  ] as const;

  const verifyDone = (b: typeof bucket, objs: typeof objects, rls: typeof rules) => {
    if (
      !completed &&
      b?.block &&
      objs.length >= 3 &&
      objs.some((o) => o.cls.startsWith('Glacier')) &&
      rls.length > 0
    ) {
      setCompleted(true);
      onComplete();
    }
  };

  const handleCreateBucket = () => {
    const v = bucketName.trim();
    if (!/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(v)) {
      setMsg(
        'Nome inválido: use de 3 a 63 caracteres, só letras minúsculas, números, ponto e hífen. Sem espaços nem sublinhado.',
      );
      return;
    }
    const created = { name: v, block: blockPublic, ver: versioning };
    setBucket(created);
    setMsg('Bucket criado. Nomes de bucket são únicos no mundo todo.');
    verifyDone(created, objects, rules);
  };

  const handleUpload = () => {
    const file = FILES.find((f) => f.name === selectedFile);
    if (!file) return;
    const next = [...objects, { name: file.name, gb: file.gb, cls: selectedClass }];
    setObjects(next);
    verifyDone(bucket, next, rules);
  };

  const handleAddRule = () => {
    const next = [...rules, { days: Math.max(1, ruleDays || 30), to: ruleTarget }];
    setRules(next);
    verifyDone(bucket, objects, next);
  };

  const currentClassInfo = CLASSES.find((c) => c.name === selectedClass) ?? CLASSES[0];
  const totalCost = objects.reduce(
    (sum, o) => sum + o.gb * (CLASSES.find((c) => c.name === o.cls)?.price ?? 0),
    0,
  );
  const stdCost = objects.reduce((sum, o) => sum + o.gb * (CLASSES[0]?.price ?? 0.023), 0);
  const savingsPct = stdCost > 0 ? Math.round((1 - totalCost / stdCost) * 100) : 0;

  return (
    <>
      <MissionCard title="Missão" items={MISSION_ITEMS} done={missionState} />

      <div className="lab">
        <div className="console">
          <div className="bar">
            <span>Console simulado · S3 · Criar bucket</span>
            <span>sa-east-1</span>
          </div>
          <div className="body">
            <div className="fld">
              <label htmlFor="s3n">Nome do bucket</label>
              <input
                className="field"
                id="s3n"
                placeholder="ex.: meus-dados-2026"
                value={bucketName}
                onChange={(e) => {
                  setBucketName(e.target.value);
                }}
              />
              <span className="help">
                Único globalmente. Só minúsculas, números, ponto e hífen.
              </span>
            </div>

            <label htmlFor="s3b" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                type="checkbox"
                id="s3b"
                checked={blockPublic}
                onChange={(e) => {
                  setBlockPublic(e.target.checked);
                }}
              />
              Bloquear todo o acesso público (recomendado)
            </label>

            <label htmlFor="s3v" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                type="checkbox"
                id="s3v"
                checked={versioning}
                onChange={(e) => {
                  setVersioning(e.target.checked);
                }}
              />
              Ligar versionamento
            </label>

            <button className="btn pri" type="button" onClick={handleCreateBucket}>
              Criar bucket
            </button>
            {msg ? (
              <p className="tag" aria-live="polite">
                {msg}
              </p>
            ) : null}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          {!bucket ? (
            <p className="tag">Crie um bucket para começar.</p>
          ) : (
            <>
              <div className="card">
                <b>s3://{bucket.name}</b>
                <p className="tag" style={{ margin: '4px 0 0' }}>
                  Acesso público: {bucket.block ? 'bloqueado' : 'PERMITIDO (arriscado)'} ·
                  Versionamento: {bucket.ver ? 'ligado' : 'desligado'}
                </p>
              </div>

              <div className="console">
                <div className="bar">
                  <span>Enviar objeto</span>
                  <span>upload</span>
                </div>
                <div className="body">
                  <div className="fld">
                    <label htmlFor="s3f">Arquivo</label>
                    <select
                      className="field"
                      id="s3f"
                      value={selectedFile}
                      onChange={(e) => {
                        setSelectedFile(e.target.value);
                      }}
                    >
                      {FILES.map((f) => (
                        <option key={f.name} value={f.name}>
                          {f.name} ({f.gb < 1 ? `${Math.round(f.gb * 1024)} MB` : `${f.gb} GB`})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="fld">
                    <label htmlFor="s3c">Classe de armazenamento</label>
                    <select
                      className="field"
                      id="s3c"
                      value={selectedClass}
                      onChange={(e) => {
                        setSelectedClass(e.target.value);
                      }}
                    >
                      {CLASSES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    {currentClassInfo ? (
                      <span className="help">
                        {currentClassInfo.summary}. {currentClassInfo.when}
                      </span>
                    ) : null}
                  </div>
                  <button className="btn pri" type="button" onClick={handleUpload}>
                    Enviar
                  </button>
                </div>
              </div>

              {objects.length > 0 ? (
                <>
                  <div className="tbl">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">Objeto</th>
                          <th scope="col">Classe</th>
                          <th scope="col">Custo/mês</th>
                        </tr>
                      </thead>
                      <tbody>
                        {objects.map((o, i) => {
                          const rate = CLASSES.find((c) => c.name === o.cls)?.price ?? 0;
                          return (
                            <tr key={`${o.name}-${i}`}>
                              <td>{o.name}</td>
                              <td>{o.cls}</td>
                              <td>{money(o.gb * rate)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <p className="tag">
                    Total: {money(totalCost)}/mês. Tudo no Standard custaria {money(stdCost)}/mês.
                    Economia de {savingsPct}%. (Valores ilustrativos.)
                  </p>
                </>
              ) : null}

              <div className="console">
                <div className="bar">
                  <span>Regra de ciclo de vida</span>
                  <span>automação</span>
                </div>
                <div className="body">
                  <div className="fld">
                    <label htmlFor="s3d">Após quantos dias</label>
                    <input
                      type="number"
                      className="field"
                      id="s3d"
                      min={1}
                      value={ruleDays}
                      onChange={(e) => {
                        setRuleDays(Number(e.target.value));
                      }}
                    />
                  </div>
                  <div className="fld">
                    <label htmlFor="s3t">Mover para</label>
                    <select
                      className="field"
                      id="s3t"
                      value={ruleTarget}
                      onChange={(e) => {
                        setRuleTarget(e.target.value);
                      }}
                    >
                      {CLASSES.slice(1).map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <span className="help">
                      Ciclo de vida move objetos antigos para classes mais baratas, ou os expira,
                      sem intervenção manual.
                    </span>
                  </div>
                  <button className="btn" type="button" onClick={handleAddRule}>
                    Criar regra
                  </button>
                  {rules.length > 0 ? (
                    <ul style={{ margin: 0, paddingLeft: '1.1em' }}>
                      {rules.map((r, i) => (
                        <li key={`${r.days}-${r.to}-${i}`}>
                          Após {r.days} dias: mover para {r.to}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>

              {missionState.every(Boolean) ? (
                <div className="callout">
                  <span className="tag">Missão cumprida</span>
                  <p>
                    Bucket privado, objetos em classes diferentes e ciclo de vida criado. +40 XP.
                  </p>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>

      <div className="tbl" style={{ marginTop: 18 }}>
        <table>
          <thead>
            <tr>
              <th scope="col">Classe</th>
              <th scope="col">Pense em</th>
              <th scope="col">Quando usar</th>
            </tr>
          </thead>
          <tbody>
            {CLASSES.map((c) => (
              <tr key={c.name}>
                <td>{c.name}</td>
                <td>{c.summary}</td>
                <td>{c.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
