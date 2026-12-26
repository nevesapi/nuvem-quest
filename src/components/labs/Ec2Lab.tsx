'use client';

import { useEffect, useState } from 'react';

import { MissionCard } from './MissionCard';

interface InstanceType {
  readonly code: string;
  readonly family: string;
  readonly rate: number;
  readonly help: string;
}

const TYPES: readonly InstanceType[] = [
  {
    code: 't3.micro',
    family: 'Uso geral',
    rate: 0.0104,
    help: 'Pequena, boa para testes e sites leves.',
  },
  {
    code: 'm5.large',
    family: 'Uso geral',
    rate: 0.096,
    help: 'Equilíbrio de CPU, memória e rede.',
  },
  {
    code: 'c5.large',
    family: 'Otimizada para computação',
    rate: 0.085,
    help: 'Muito processador: HPC, jogos, ML.',
  },
  {
    code: 'r5.large',
    family: 'Otimizada para memória',
    rate: 0.126,
    help: 'Muita RAM: bancos em memória, big data.',
  },
  {
    code: 'g5.xlarge',
    family: 'Computação acelerada',
    rate: 1.006,
    help: 'Com GPU: gráficos e machine learning.',
  },
  {
    code: 'i3.large',
    family: 'Otimizada para armazenamento',
    rate: 0.156,
    help: 'Disco local rápido: I/O intenso.',
  },
];

const AMIS: readonly { readonly name: string; readonly mult: number }[] = [
  { name: 'Amazon Linux 2023', mult: 1 },
  { name: 'Ubuntu Server', mult: 1 },
  { name: 'Windows Server', mult: 1.9 },
];

const MISSION_ITEMS = [
  'Lance uma instância de **Uso geral** (o servidor web terá demanda incerta).',
  'Abra a porta **HTTP 80** para a internet, mas **não** deixe o SSH aberto para o mundo todo.',
  'Deixe rodar alguns segundos e depois **pare** a instância (veja o custo de computação parar).',
  '**Encerre** (terminate) a instância para zerar a cobrança.',
] as const;

interface SimInstance {
  readonly id: number;
  readonly name: string;
  readonly type: string;
  readonly ami: string;
  readonly mult: number;
  readonly spot: boolean;
  readonly gb: number;
  readonly st: 'running' | 'stopped' | 'terminated';
}

const STATUS_LABELS = {
  running: 'em execução',
  stopped: 'parada',
  terminated: 'encerrada',
} as const;

function money(v: number): string {
  return `US$ ${v.toFixed(v < 1 ? 4 : 2)}`;
}

export function Ec2Lab({ onComplete }: { onComplete: () => void }) {
  const [name, setName] = useState('servidor-web');
  const [ami, setAmi] = useState('Amazon Linux 2023');
  const [typeCode, setTypeCode] = useState('t3.micro');
  const [buy, setBuy] = useState<'od' | 'spot'>('od');
  const [ssh, setSsh] = useState<'world' | 'me' | 'none'>('world');
  const [httpOpen, setHttpOpen] = useState(false);
  const [gb, setGb] = useState(8);

  const [insts, setInsts] = useState<readonly SimInstance[]>([]);
  const [spent, setSpent] = useState(0);
  const [logs, setLogs] = useState<readonly string[]>(['Log de eventos aparece aqui.']);
  const [flags, setFlags] = useState({ launched: false, ok: false, stopped: false, ended: false });
  const [completed, setCompleted] = useState(false);

  const selectedType = TYPES.find((t) => t.code === typeCode) ?? TYPES[0];

  const hasActive = insts.some((i) => i.st !== 'terminated');

  useEffect(() => {
    if (!hasActive) return;
    const id = setInterval(() => {
      setSpent((prev) => {
        let delta = 0;
        for (const inst of insts) {
          if (inst.st === 'terminated') continue;
          const tInfo = TYPES.find((t) => t.code === inst.type);
          const compute = (tInfo?.rate ?? 0) * inst.mult * (inst.spot ? 0.3 : 1);
          const disk = inst.gb * 0.0001;
          if (inst.st === 'running') delta += compute;
          delta += disk;
        }
        return prev + delta;
      });
    }, 1000);
    return () => {
      clearInterval(id);
    };
  }, [hasActive, insts]);

  const checkCompletion = (nextFlags: typeof flags, extraLog?: string) => {
    setFlags(nextFlags);
    const allDone = nextFlags.launched && nextFlags.ok && nextFlags.stopped && nextFlags.ended;
    if (allDone && !completed) {
      setCompleted(true);
      onComplete();
      setLogs((prev) => [
        '› Missão cumprida: +40 XP',
        ...(extraLog ? [`› ${extraLog}`] : []),
        ...prev,
      ]);
    } else if (extraLog) {
      setLogs((prev) => [`› ${extraLog}`, ...prev]);
    }
  };

  const handleLaunch = () => {
    const tInfo = TYPES.find((t) => t.code === typeCode) ?? TYPES[0];
    const amiInfo = AMIS.find((a) => a.name === ami) ?? AMIS[0];
    if (!tInfo || !amiInfo) return;
    const nextId = insts.length + 1;
    const inst: SimInstance = {
      id: nextId,
      name: `${name.trim() || 'instancia'}-${nextId}`,
      type: tInfo.code,
      ami: amiInfo.name,
      mult: amiInfo.mult,
      spot: buy === 'spot',
      gb: Math.max(8, Math.min(200, gb || 8)),
      st: 'running',
    };
    setInsts((prev) => [...prev, inst]);

    const msgs: string[] = [
      `Lançada ${inst.name} (${inst.type}).${ssh === 'world' ? ' Aviso: SSH aberto para o mundo todo é um risco de segurança.' : ''}`,
    ];
    if (tInfo.family !== 'Uso geral') msgs.push('Dica: a missão pede a família Uso geral.');
    if (amiInfo.name === 'Windows Server') {
      msgs.push('Windows Server inclui licença e custa cerca de o dobro.');
    }

    const nextFlags = {
      ...flags,
      launched: flags.launched || tInfo.family === 'Uso geral',
      ok: flags.ok || (tInfo.family === 'Uso geral' && httpOpen && ssh !== 'world'),
    };
    setLogs((prev) => [...msgs.map((m) => `› ${m}`), ...prev]);
    checkCompletion(nextFlags);
  };

  const updateState = (id: number, nextSt: SimInstance['st'], instName: string) => {
    setInsts((prev) => prev.map((i) => (i.id === id ? { ...i, st: nextSt } : i)));
    if (nextSt === 'stopped') {
      checkCompletion(
        { ...flags, stopped: true },
        `${instName} parada. Computação não cobra, mas o disco EBS continua cobrando.`,
      );
    } else if (nextSt === 'running') {
      setLogs((prev) => [`› ${instName} iniciada de novo.`, ...prev]);
    } else {
      checkCompletion(
        { ...flags, ended: true },
        `${instName} encerrada. Instância e disco removidos, cobrança zerada.`,
      );
    }
  };

  return (
    <>
      <MissionCard
        title="Missão"
        items={MISSION_ITEMS}
        done={[flags.launched, flags.ok, flags.stopped, flags.ended]}
      />
      <div className="lab">
        <div className="console">
          <div className="bar">
            <span>Console simulado · EC2 · Lançar instância</span>
            <span>sa-east-1</span>
          </div>
          <div className="body">
            <div className="fld">
              <label htmlFor="ec2n">Nome</label>
              <input
                className="field"
                id="ec2n"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
              />
            </div>

            <div className="fld">
              <label htmlFor="ec2a">Imagem (AMI)</label>
              <select
                className="field"
                id="ec2a"
                value={ami}
                onChange={(e) => {
                  setAmi(e.target.value);
                }}
              >
                {AMIS.map((a) => (
                  <option key={a.name} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
              <span className="help">
                A AMI é o modelo com SO e software. Windows tem licença embutida.
              </span>
            </div>

            <div className="fld">
              <label htmlFor="ec2t">Tipo de instância</label>
              <select
                className="field"
                id="ec2t"
                value={typeCode}
                onChange={(e) => {
                  setTypeCode(e.target.value);
                }}
              >
                {TYPES.map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.code} · {t.family} · {money(t.rate)}/h
                  </option>
                ))}
              </select>
              <span className="help">{selectedType?.help}</span>
            </div>

            <div className="fld">
              <label htmlFor="ec2b">Opção de compra</label>
              <select
                className="field"
                id="ec2b"
                value={buy}
                onChange={(e) => {
                  setBuy(e.target.value === 'spot' ? 'spot' : 'od');
                }}
              >
                <option value="od">Sob demanda</option>
                <option value="spot">Spot (cerca de 70% mais barato, pode ser interrompida)</option>
              </select>
            </div>

            <div className="fld">
              <label htmlFor="ec2s">Grupo de segurança (firewall da instância)</label>
              <select
                className="field"
                id="ec2s"
                value={ssh}
                onChange={(e) => {
                  const v = e.target.value;
                  setSsh(v === 'me' || v === 'none' ? v : 'world');
                }}
              >
                <option value="world">SSH (22) aberto para 0.0.0.0/0 (qualquer lugar)</option>
                <option value="me">SSH (22) só do meu IP</option>
                <option value="none">Sem SSH</option>
              </select>
            </div>

            <label htmlFor="ec2h" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                type="checkbox"
                id="ec2h"
                checked={httpOpen}
                onChange={(e) => {
                  setHttpOpen(e.target.checked);
                }}
              />
              HTTP (80) aberto para a internet
            </label>

            <div className="fld">
              <label htmlFor="ec2g">Armazenamento EBS (GB)</label>
              <input
                type="number"
                className="field"
                id="ec2g"
                min={8}
                max={200}
                value={gb}
                onChange={(e) => {
                  setGb(Number(e.target.value));
                }}
              />
            </div>

            <button className="btn pri" type="button" onClick={handleLaunch}>
              Lançar instância
            </button>
          </div>
        </div>

        <div className="console">
          <div className="bar">
            <span>Painel · Instâncias</span>
            <span>1 s = 1 hora simulada</span>
          </div>
          <div className="body">
            <div>
              <span className="tag">Custo acumulado (valores fictícios para treino)</span>
              <div className="ledger">{money(spent)}</div>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {insts.length === 0 ? (
                <p className="tag">Nenhuma instância ainda.</p>
              ) : (
                insts.map((i) => (
                  <div key={i.id} className="inst">
                    <div className="row" style={{ justifyContent: 'space-between' }}>
                      <b>{i.name}</b>
                      <span
                        className={`state ${i.st === 'running' ? 'run' : i.st === 'stopped' ? 'stop' : 'term'}`}
                      >
                        {STATUS_LABELS[i.st]}
                      </span>
                    </div>
                    <span className="tag">
                      {i.type} · {i.ami} · {i.spot ? 'spot' : 'sob demanda'} · {i.gb} GB
                    </span>
                    {i.st !== 'terminated' ? (
                      <div className="row">
                        {i.st === 'running' ? (
                          <button
                            className="btn sm"
                            type="button"
                            onClick={() => {
                              updateState(i.id, 'stopped', i.name);
                            }}
                          >
                            Parar
                          </button>
                        ) : (
                          <button
                            className="btn sm"
                            type="button"
                            onClick={() => {
                              updateState(i.id, 'running', i.name);
                            }}
                          >
                            Iniciar
                          </button>
                        )}
                        <button
                          className="btn sm ghost"
                          type="button"
                          onClick={() => {
                            updateState(i.id, 'terminated', i.name);
                          }}
                        >
                          Encerrar
                        </button>
                      </div>
                    ) : null}
                  </div>
                ))
              )}
            </div>

            <div className="log" aria-live="polite">
              {logs.map((line, i) => (
                <div key={`${i}-${line}`}>{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
