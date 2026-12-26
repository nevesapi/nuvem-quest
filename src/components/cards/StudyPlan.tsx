'use client';

import { useAppActions, useAppState } from '@/components/shell/AppProvider';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { DAILY_GOAL, todayCount } from '@/lib/xp';

import { BackupBox } from './BackupBox';

const WEEKS: readonly (readonly [string, string, string])[] = [
  [
    'Semana 1',
    'Módulos 1 e 2',
    'Conceitos de nuvem, EC2 e preços. Faça o Lab EC2. Meta: quiz dos dois módulos acima de 70%.',
  ],
  [
    'Semana 2',
    'Módulos 3 e 4',
    'Lambda, contêineres, Regiões e CloudFormation. Cartões todos os dias, 15 minutos.',
  ],
  ['Semana 3', 'Módulos 5 e 6', 'VPC, segurança de rede e armazenamento. Faça o Lab S3.'],
  [
    'Semana 4',
    'Módulos 7 e 8',
    'Bancos de dados, IA/ML e analytics. Atenção às pistas de cada serviço.',
  ],
  [
    'Semana 5',
    'Módulos 9 e 10',
    'Segurança (30% da prova) e governança. Faça o Lab IAM. Refaça os erros.',
  ],
  [
    'Semana 6',
    'Módulos 11 a 13',
    'Preços, suporte, migração e arquitetura (Well-Architected). Dois simulados completos antes de agendar.',
  ],
];

const TIPS = [
  'Leia a pergunta inteira e destaque palavras como MELHOR, MENOR CUSTO, MENOS ESFORÇO OPERACIONAL e ALTA DISPONIBILIDADE.',
  'Elimine duas alternativas absurdas antes de decidir.',
  'Em questões de "selecione DUAS", cada uma precisa estar certa. Não há nota parcial.',
  'Nunca deixe em branco: não há penalidade por erro.',
  'Marque as dúvidas e volte no fim. Você tem cerca de 1 minuto e 20 segundos por questão.',
] as const;

const OFFICIAL_LINKS: readonly (readonly [string, string])[] = [
  [
    'Guia oficial do exame CLF-C02',
    'https://docs.aws.amazon.com/aws-certification/latest/examguides/cloud-practitioner-02.html',
  ],
  ['AWS Skill Builder', 'https://skillbuilder.aws/'],
  ['Calculadora de preços da AWS', 'https://calculator.aws/'],
  ['Nível gratuito da AWS', 'https://aws.amazon.com/free/'],
];

export function StudyPlan() {
  const state = useAppState();
  const { hydrated, now } = useAppActions();

  const curWeek =
    hydrated && state.start
      ? Math.min(WEEKS.length - 1, Math.max(0, Math.floor((now - state.start) / (7 * 864e5))))
      : -1;
  const doneToday = hydrated ? todayCount(state, now) : 0;

  return (
    <>
      <Breadcrumbs items={[{ label: 'Mapa', href: '/' }, { label: 'Plano' }]} />
      <h1>Plano de 6 semanas</h1>
      <p>Cerca de 8 horas por semana. Ajuste o ritmo à sua rotina, o que importa é a constância.</p>

      <ol className="tl">
        {WEEKS.map(([wk, title, desc], wi) => {
          const isNow = wi === curWeek;
          return (
            <li key={wk} className={isNow ? 'now' : undefined}>
              <span className="dot">{wk.replace('Semana ', 'S')}</span>
              <div className="card tlc">
                <div>
                  <h3>
                    {title}
                    {isNow ? (
                      <span className="tag" style={{ marginLeft: 10 }}>
                        você está aqui
                      </span>
                    ) : null}
                  </h3>
                  <p>{desc}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="tag" style={{ marginTop: 16 }}>
        Meta diária sugerida: {DAILY_GOAL} questões (hoje: {doneToday}) e 10 minutos de cartões.
      </p>

      <h2 style={{ marginTop: 30 }}>Estratégia para o dia da prova</h2>
      <div className="callout exam">
        <span className="tag">Cai na prova</span>
        <ul style={{ margin: 0, paddingLeft: '1.2em' }}>
          {TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <BackupBox />

      <h2 style={{ marginTop: 30 }}>Fontes oficiais</h2>
      <ul className="prose">
        {OFFICIAL_LINKS.map(([label, url]) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
