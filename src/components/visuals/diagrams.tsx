import { ModuleIconPaths, PAL } from './icons';
import {
  BaseDefs,
  InteractiveGroup,
  IsoBlock,
  IsoPlate,
  NodeCard,
  PerspFrame,
  Pulse,
  hexPts,
  makeProj,
  ptsStr,
  type TipCallbacks,
} from './svg-primitives';

import type { ReactNode } from 'react';

export const TRUE_ISO_DIAGRAMS = new Set<string>([
  'beneficios-recursos.png',
  'componentes-ami.png',
  'maneiras-ami.png',
  'desafios-de-infra.png',
  'seguranca-nuvem.png',
]);

export interface DiagramRenderProps {
  readonly uid: string;
  readonly ariaLabel: string;
  readonly callbacks: TipCallbacks;
}

type DiagramBuilder = (props: DiagramRenderProps) => ReactNode;

function HexCard({
  cx,
  cy,
  color,
  title,
  sub,
  iconKey,
  tip,
  callbacks,
}: {
  cx: number;
  cy: number;
  color: string;
  title: string;
  sub: string;
  iconKey: string;
  tip: string;
  callbacks: TipCallbacks;
}) {
  const top = ptsStr(hexPts(cx, cy, 56, true));
  const dep = ptsStr(hexPts(cx, cy + 12, 56, true));
  return (
    <InteractiveGroup tip={tip} label={title} callbacks={callbacks}>
      <polygon
        points={dep}
        fill={color}
        fillOpacity={0.22}
        stroke={color}
        strokeOpacity={0.45}
        strokeWidth={1}
        strokeLinejoin="round"
      />
      <polygon
        className="iv-box"
        points={top}
        fill={PAL.card}
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <g
        transform={`translate(${cx - 12},${cy - 32})`}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ModuleIconPaths id={iconKey} />
      </g>
      <text x={cx} y={cy + 10} textAnchor="middle" className="iv-t">
        {title}
      </text>
      <text x={cx} y={cy + 25} textAnchor="middle" className="iv-s">
        {sub}
      </text>
    </InteractiveGroup>
  );
}

export const DIAGRAM_BUILDERS: Readonly<Record<string, DiagramBuilder>> = {
  'beneficios-recursos.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    const pr = makeProj(360, 42, 1.15, 0.45);
    return (
      <svg className="iv-svg" viewBox="0 0 720 272" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <IsoPlate
          proj={pr}
          x={0}
          y={0}
          w={210}
          d={210}
          th={10}
          color={PAL.cyan}
          fill="#0e1726"
          grid
          step={30}
          topOp={0.72}
          glow={gl}
        />
        <Pulse d="M322,130 L240,86" color={PAL.lime} dur={2.5} begin={0} />
        <Pulse d="M398,130 L480,86" color={PAL.cyan} dur={2.5} begin={0.45} />
        <Pulse d="M322,148 L240,196" color={PAL.orange} dur={2.5} begin={0.9} />
        <Pulse d="M398,148 L480,196" color={PAL.purple} dur={2.5} begin={1.35} />
        <IsoBlock proj={pr} x={76} y={76} w={58} d={58} h={26} color={PAL.teal} z={2} op={0.28} />
        <text x={360} y={106} textAnchor="middle" className="iv-t" style={{ fontSize: 12 }}>
          Nuvem
        </text>
        <text x={360} y={120} textAnchor="middle" className="iv-s">
          Sob demanda
        </text>
        <NodeCard
          x={26}
          y={48}
          w={214}
          h={70}
          title="Provisione em minutos"
          sub="EC2 sem esperar hardware"
          color={PAL.lime}
          iconKey="m3"
          tip="Sem compra antecipada nem semanas esperando entrega física."
          callbacks={callbacks}
        />
        <NodeCard
          x={480}
          y={48}
          w={214}
          h={70}
          title="Escala sob demanda"
          sub="Aumente ou reduza"
          color={PAL.cyan}
          iconKey="m10"
          tip="Elasticidade vertical e horizontal acompanhando a carga real."
          callbacks={callbacks}
        />
        <NodeCard
          x={26}
          y={162}
          w={214}
          h={70}
          title="Pague só executando"
          sub="Cobrança por segundo/hora"
          color={PAL.orange}
          iconKey="m11"
          tip="Desligou a instância? A cobrança de computação cessa."
          callbacks={callbacks}
        />
        <NodeCard
          x={480}
          y={162}
          w={214}
          h={70}
          title="Pare ao concluir"
          sub="Encerre workloads"
          color={PAL.purple}
          iconKey="m9"
          tip="Testes e lotes podem ser desligados assim que terminam."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'etapas.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    const pat = `p-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 198" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} patId={pat} />
        <PerspFrame
          x={20}
          y={22}
          w={680}
          h={152}
          color={PAL.eblue}
          label="CICLO DE USO · AMAZON EC2"
          grid
          fill="#0e1624"
          op={0.65}
          th={8}
        />
        <Pulse d="M222,108 L266,108" color={PAL.lime} dur={2} begin={0} />
        <Pulse d="M454,108 L498,108" color={PAL.cyan} dur={2} begin={0.6} />
        <NodeCard
          x={42}
          y={66}
          w={180}
          h={84}
          title="01 · Iniciar"
          sub="AMI + tipo + rede"
          color={PAL.eblue}
          iconKey="m3"
          tip="Escolha a imagem (AMI), família de instância, VPC e volume EBS."
          callbacks={callbacks}
        />
        <NodeCard
          x={266}
          y={66}
          w={188}
          h={84}
          title="02 · Conectar"
          sub="SSH / RDP / Console"
          color={PAL.lime}
          iconKey="m5"
          tip="Acesse a instância pela rede segura usando chave ou Session Manager."
          callbacks={callbacks}
        />
        <NodeCard
          x={498}
          y={66}
          w={180}
          h={84}
          title="03 · Usar"
          sub="Rode a aplicação"
          color={PAL.teal}
          iconKey="m2"
          tip="Instale dependências, sirva tráfego e monitore o custo."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'tipos-de-instacias.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    const items = [
      {
        x: 24,
        t: 'Uso geral',
        s: 'CPU = RAM',
        c: PAL.cyan,
        k: 'm13',
        h: 20,
        tip: 'Equilíbrio entre CPU, memória e rede. Ideal para sites e apps com demanda incerta.',
      },
      {
        x: 162,
        t: 'Computação',
        s: 'Alta CPU',
        c: PAL.orange,
        k: 'm2',
        h: 40,
        tip: 'Família C: jogos, HPC, modelagem científica e processamento intenso.',
      },
      {
        x: 300,
        t: 'Memória',
        s: 'Muita RAM',
        c: PAL.purple,
        k: 'm8',
        h: 32,
        tip: 'Família R/X: bancos em memória, analytics pesado e big data.',
      },
      {
        x: 438,
        t: 'Acelerada',
        s: 'GPU / ML',
        c: PAL.lime,
        k: 'm3',
        h: 46,
        tip: 'Família G/P: renderização gráfica, vídeo e treino de IA/ML.',
      },
      {
        x: 576,
        t: 'Armazenamento',
        s: 'I/O rápido',
        c: PAL.teal,
        k: 'm7',
        h: 26,
        tip: 'Família I: disco local NVMe para bancos massivos e data warehouse.',
      },
    ];
    return (
      <svg className="iv-svg" viewBox="0 0 720 220" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={12}
          y={18}
          w={696}
          h={182}
          color={PAL.eblue}
          label="FAMÍLIAS DE INSTÂNCIA EC2"
          grid
          fill="#0d1522"
          op={0.58}
          th={8}
        />
        <Pulse d="M82,118 L636,118" color={PAL.lime} dur={3.6} begin={0} r={2.8} />
        {items.map((it, i) => (
          <g key={it.t} transform={`translate(0,${i % 2 === 0 ? -10 : 10})`}>
            <rect
              x={it.x + 28}
              y={168 - it.h}
              width={64}
              height={it.h}
              rx={5}
              fill={it.c}
              fillOpacity={0.14}
              stroke={it.c}
              strokeOpacity={0.35}
              strokeWidth={0.8}
            />
            <NodeCard
              x={it.x}
              y={70}
              w={120}
              h={82}
              title={it.t}
              sub={it.s}
              color={it.c}
              iconKey={it.k}
              tip={it.tip}
              callbacks={callbacks}
            />
          </g>
        ))}
      </svg>
    );
  },

  'componentes-ami.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    const pr = makeProj(148, 66, 0.9, 0.42);
    const pr2 = makeProj(512, 24, 0.86, 0.4);
    const pr3 = makeProj(512, 152, 0.86, 0.4);
    return (
      <svg className="iv-svg" viewBox="0 0 720 278" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <IsoPlate
          proj={pr}
          x={0}
          y={0}
          w={116}
          d={110}
          th={12}
          color={PAL.teal}
          fill="#10202e"
          grid
          step={22}
          glow={gl}
        />
        <IsoBlock proj={pr} x={22} y={18} w={32} d={32} h={18} color={PAL.teal} z={2} op={0.3} />
        <IsoBlock proj={pr} x={62} y={18} w={32} d={32} h={18} color={PAL.cyan} z={2} op={0.3} />
        <IsoBlock proj={pr} x={22} y={60} w={72} d={28} h={14} color={PAL.lime} z={2} op={0.26} />
        <NodeCard
          x={50}
          y={182}
          w={196}
          h={52}
          title="AMI (Molde Inicial)"
          sub="SO + software + config"
          color={PAL.teal}
          tip="Modelo imutável contendo sistema operacional, pacotes e configurações."
          callbacks={callbacks}
        />
        <Pulse d="M244,126 C318,108 378,80 448,58" color={PAL.lime} dur={2.3} begin={0} />
        <Pulse d="M244,138 C318,158 378,178 448,194" color={PAL.cyan} dur={2.3} begin={0.7} />
        <text x={342} y={138} textAnchor="middle" className="iv-s" style={{ fill: PAL.lime }}>
          iniciar instâncias
        </text>
        <IsoPlate
          proj={pr2}
          x={0}
          y={0}
          w={96}
          d={72}
          th={8}
          color={PAL.orange}
          fill="#131b29"
          grid
          step={20}
        />
        <IsoBlock
          proj={pr2}
          x={12}
          y={14}
          w={20}
          d={20}
          h={16}
          color={PAL.orange}
          z={1}
          op={0.32}
        />
        <IsoBlock
          proj={pr2}
          x={38}
          y={22}
          w={20}
          d={20}
          h={16}
          color={PAL.orange}
          z={1}
          op={0.32}
        />
        <IsoBlock
          proj={pr2}
          x={64}
          y={30}
          w={20}
          d={20}
          h={16}
          color={PAL.orange}
          z={1}
          op={0.32}
        />
        <NodeCard
          x={446}
          y={102}
          w={152}
          h={38}
          title="Grupo EC2 · A"
          sub="cópias idênticas"
          color={PAL.orange}
          tip="Novas instâncias nascem com exatamente a mesma configuração da AMI."
          callbacks={callbacks}
        />
        <IsoPlate
          proj={pr3}
          x={0}
          y={0}
          w={96}
          d={72}
          th={8}
          color={PAL.lime}
          fill="#131b29"
          grid
          step={20}
        />
        <IsoBlock proj={pr3} x={12} y={14} w={20} d={20} h={16} color={PAL.lime} z={1} op={0.28} />
        <IsoBlock proj={pr3} x={38} y={22} w={20} d={20} h={16} color={PAL.lime} z={1} op={0.28} />
        <IsoBlock proj={pr3} x={64} y={30} w={20} d={20} h={16} color={PAL.lime} z={1} op={0.28} />
        <NodeCard
          x={446}
          y={228}
          w={152}
          h={38}
          title="Grupo EC2 · B"
          sub="mesmo molde"
          color={PAL.lime}
          tip="Permite replicar o mesmo ambiente em outra AZ ou Região."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'maneiras-ami.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 226" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <Pulse d="M360,26 L160,72" color={PAL.lime} dur={2.3} begin={0} />
        <Pulse d="M360,26 L360,72" color={PAL.cyan} dur={2.3} begin={0.4} />
        <Pulse d="M360,26 L560,72" color={PAL.purple} dur={2.3} begin={0.8} />
        <circle cx={360} cy={26} r={8} fill={PAL.card} stroke={`url(#${g})`} strokeWidth={2} />
        <HexCard
          cx={160}
          cy={134}
          color={PAL.lime}
          title="Criar a sua"
          sub="imagem própria"
          iconKey="m2"
          tip="Customize uma instância e salve como AMI privada para sua equipe."
          callbacks={callbacks}
        />
        <HexCard
          cx={360}
          cy={134}
          color={PAL.cyan}
          title="AMIs da AWS"
          sub="prontas p/ uso"
          iconKey="m1"
          tip="Linux, Ubuntu ou Windows mantidos e atualizados pela AWS."
          callbacks={callbacks}
        />
        <HexCard
          cx={560}
          cy={134}
          color={PAL.purple}
          title="Marketplace"
          sub="de terceiros"
          iconKey="m11"
          tip="Compre ou teste soluções prontas de fornecedores independentes."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'repetibilidade-ami.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    const steps = [
      {
        x: 24,
        t: 'Mesma config',
        s: 'molde único',
        c: PAL.teal,
        k: 'm6',
        tip: 'Todas as instâncias partem do mesmo SO e pacotes.',
      },
      {
        x: 196,
        t: 'Automação',
        s: 'deploy rápido',
        c: PAL.lime,
        k: 'm3',
        tip: 'Provisione servidores sem etapas manuais sujeitas a erro.',
      },
      {
        x: 368,
        t: 'Consistência',
        s: 'dev = produção',
        c: PAL.cyan,
        k: 'm13',
        tip: 'O que funciona no teste se repete em produção.',
      },
      {
        x: 540,
        t: 'Auto Scaling',
        s: 'com confiança',
        c: PAL.eblue,
        k: 'm10',
        tip: 'Lance cópias extras automaticamente nos picos.',
      },
    ];
    return (
      <svg className="iv-svg" viewBox="0 0 720 190" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <path
          d="M18,86 L652,86 L652,66 L702,102 L652,138 L652,118 L18,118 Z"
          fill={`url(#${g})`}
          fillOpacity={0.16}
          stroke={`url(#${g})`}
          strokeOpacity={0.58}
          strokeWidth={1.2}
        />
        <Pulse d="M32,102 L684,102" color={PAL.lime} dur={3} begin={0} />
        {steps.map((s) => (
          <NodeCard
            key={s.t}
            x={s.x}
            y={54}
            w={152}
            h={86}
            title={s.t}
            sub={s.s}
            color={s.c}
            iconKey={s.k}
            tip={s.tip}
            callbacks={callbacks}
          />
        ))}
      </svg>
    );
  },

  'desafios-de-infra.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    const pr = makeProj(360, 14, 0.85, 0.42);
    return (
      <svg className="iv-svg" viewBox="0 0 720 242" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <IsoPlate
          proj={pr}
          x={0}
          y={0}
          w={88}
          d={88}
          th={8}
          color={PAL.muted}
          fill="#141a24"
          grid
          step={22}
        />
        <IsoBlock proj={pr} x={16} y={16} w={26} d={26} h={30} color={PAL.muted} z={1} op={0.35} />
        <IsoBlock proj={pr} x={48} y={28} w={26} d={26} h={20} color={PAL.orange} z={1} op={0.28} />
        <text x={360} y={100} textAnchor="middle" className="iv-s">
          Data center físico (on-premises)
        </text>
        <Pulse d="M186,168 L206,168" color={PAL.orange} dur={2.1} begin={0} />
        <Pulse d="M358,168 L378,168" color={PAL.orange} dur={2.1} begin={0.4} />
        <Pulse d="M530,168 L550,168" color={PAL.red} dur={2.1} begin={0.8} />
        <NodeCard
          x={26}
          y={124}
          w={156}
          h={86}
          title="1. CapEx alto"
          sub="gasto antecipado"
          color={PAL.orange}
          iconKey="m11"
          tip="Comprar hardware físico exige grande investimento inicial."
          callbacks={callbacks}
        />
        <NodeCard
          x={198}
          y={124}
          w={156}
          h={86}
          title="2. Espera longa"
          sub="entrega de racks"
          color={PAL.orange}
          iconKey="m12"
          tip="Pode levar semanas ou meses para os servidores chegarem."
          callbacks={callbacks}
        />
        <NodeCard
          x={370}
          y={124}
          w={156}
          h={86}
          title="3. Instalação"
          sub="espaço e energia"
          color={PAL.red}
          iconKey="m6"
          tip="Montagem física, refrigeração, cabeamento e espaço próprio."
          callbacks={callbacks}
        />
        <NodeCard
          x={542}
          y={124}
          w={152}
          h={86}
          title="4. Operação"
          sub="configuração manual"
          color={PAL.red}
          iconKey="m10"
          tip="Patches, rede e substituição de peças ficam com sua equipe."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'alta-demanda.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 228" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={386}
          y={20}
          w={314}
          h={184}
          color={PAL.orange}
          label="AUTO SCALING · 4 INSTÂNCIAS"
          grid
          dash="6 5"
          fill="#121a28"
          op={0.78}
          glow={gl}
        />
        <Pulse d="M162,116 L216,116" color={PAL.lime} dur={1.8} begin={0} />
        <Pulse d="M342,108 L406,82" color={PAL.orange} dur={1.9} begin={0.15} />
        <Pulse d="M342,114 L556,82" color={PAL.orange} dur={2.1} begin={0.45} />
        <Pulse d="M342,120 L406,154" color={PAL.cyan} dur={1.9} begin={0.75} />
        <Pulse d="M342,126 L556,154" color={PAL.lime} dur={2.1} begin={1.05} />
        <NodeCard
          x={22}
          y={76}
          w={140}
          h={80}
          title="Pico de usuários"
          sub="tráfego alto"
          color={PAL.cyan}
          iconKey="m1"
          tip="Aumento repentino de acessos aciona o escalonamento horizontal."
          callbacks={callbacks}
        />
        <NodeCard
          x={212}
          y={76}
          w={130}
          h={80}
          title="ELB"
          sub="distribui carga"
          color={PAL.purple}
          iconKey="m5"
          tip="O Elastic Load Balancer reparte o tráfego entre todas as instâncias saudáveis."
          callbacks={callbacks}
        />
        <NodeCard
          x={406}
          y={56}
          w={128}
          h={52}
          title="EC2 · 01"
          sub="ativa"
          color={PAL.orange}
          tip="Instância base em execução."
          callbacks={callbacks}
        />
        <NodeCard
          x={554}
          y={56}
          w={128}
          h={52}
          title="EC2 · 02"
          sub="ativa"
          color={PAL.orange}
          tip="Instância base em execução."
          callbacks={callbacks}
        />
        <NodeCard
          x={406}
          y={128}
          w={128}
          h={52}
          title="EC2 · 03"
          sub="+ nova"
          color={PAL.cyan}
          tip="Instância adicionada automaticamente pela política de scaling."
          callbacks={callbacks}
        />
        <NodeCard
          x={554}
          y={128}
          w={128}
          h={52}
          title="EC2 · 04"
          sub="+ nova"
          color={PAL.lime}
          tip="Segunda instância adicionada para absorver o pico."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'baixa-demanda.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    const slotTip = 'Instância removida automaticamente: você para de pagar por capacidade ociosa.';
    return (
      <svg className="iv-svg" viewBox="0 0 720 228" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={386}
          y={20}
          w={314}
          h={184}
          color={PAL.teal}
          label="AUTO SCALING · 2 INSTÂNCIAS"
          grid
          dash="6 5"
          fill="#101926"
          op={0.78}
        />
        <Pulse d="M162,116 L216,116" color={PAL.teal} dur={2.7} begin={0} />
        <Pulse d="M342,110 L406,82" color={PAL.orange} dur={2.5} begin={0.3} />
        <Pulse d="M342,122 L554,82" color={PAL.orange} dur={2.5} begin={0.9} />
        <NodeCard
          x={22}
          y={76}
          w={140}
          h={80}
          title="Poucos usuários"
          sub="tráfego baixo"
          color={PAL.muted}
          iconKey="m1"
          tip="Quando a demanda cai, o grupo reduz a capacidade automaticamente."
          callbacks={callbacks}
        />
        <NodeCard
          x={212}
          y={76}
          w={130}
          h={80}
          title="ELB"
          sub="rota otimizada"
          color={PAL.purple}
          iconKey="m5"
          tip="O tráfego é dividido apenas entre as instâncias que permanecem ligadas."
          callbacks={callbacks}
        />
        <NodeCard
          x={406}
          y={56}
          w={128}
          h={52}
          title="EC2 · 01"
          sub="ativa"
          color={PAL.orange}
          tip="Mantida ativa conforme o mínimo configurado."
          callbacks={callbacks}
        />
        <NodeCard
          x={554}
          y={56}
          w={128}
          h={52}
          title="EC2 · 02"
          sub="ativa"
          color={PAL.orange}
          tip="Mantida ativa para redundância básica."
          callbacks={callbacks}
        />
        <InteractiveGroup tip={slotTip} label="Slot liberado 1" callbacks={callbacks}>
          <rect
            x={406}
            y={128}
            width={128}
            height={52}
            rx={11}
            fill="none"
            stroke={PAL.muted}
            strokeDasharray="4 4"
            strokeWidth={1.2}
          />
          <text x={470} y={152} textAnchor="middle" className="iv-s">
            slot liberado
          </text>
          <text x={470} y={166} textAnchor="middle" className="iv-s" style={{ fill: PAL.lime }}>
            sem cobrança
          </text>
        </InteractiveGroup>
        <InteractiveGroup tip={slotTip} label="Slot liberado 2" callbacks={callbacks}>
          <rect
            x={554}
            y={128}
            width={128}
            height={52}
            rx={11}
            fill="none"
            stroke={PAL.muted}
            strokeDasharray="4 4"
            strokeWidth={1.2}
          />
          <text x={618} y={152} textAnchor="middle" className="iv-s">
            slot liberado
          </text>
          <text x={618} y={166} textAnchor="middle" className="iv-s" style={{ fill: PAL.lime }}>
            sem cobrança
          </text>
        </InteractiveGroup>
      </svg>
    );
  },

  'balanceamento-de-carga.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 228" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={386}
          y={20}
          w={314}
          h={184}
          color={PAL.purple}
          label="HEALTH CHECK · ALTA DISPONIBILIDADE"
          grid
          dash="6 5"
          fill="#121a28"
          op={0.78}
        />
        <Pulse d="M162,116 L216,116" color={PAL.cyan} dur={1.9} begin={0} />
        <Pulse d="M342,108 L406,82" color={PAL.lime} dur={2} begin={0.1} />
        <Pulse d="M342,114 L554,82" color={PAL.lime} dur={2.2} begin={0.45} />
        <Pulse d="M342,122 L406,154" color={PAL.lime} dur={2} begin={0.8} />
        <path
          d="M342,130 L554,154"
          fill="none"
          stroke={PAL.red}
          strokeDasharray="4 4"
          strokeWidth={1.6}
        />
        <text
          x={454}
          y={188}
          textAnchor="middle"
          className="iv-s"
          style={{ fill: PAL.red, fontWeight: 700 }}
        >
          ✕ rota cortada para EC2 · 04
        </text>
        <NodeCard
          x={22}
          y={76}
          w={140}
          h={80}
          title="Usuários"
          sub="requisições"
          color={PAL.cyan}
          iconKey="m1"
          tip="O usuário continua navegando sem perceber a instância com erro."
          callbacks={callbacks}
        />
        <NodeCard
          x={212}
          y={76}
          w={130}
          h={80}
          title="ELB"
          sub="desvia da falha"
          color={PAL.purple}
          iconKey="m5"
          tip="Detecta a falha no health check e envia tráfego só para destinos saudáveis."
          callbacks={callbacks}
        />
        <NodeCard
          x={406}
          y={56}
          w={128}
          h={52}
          title="EC2 · 01"
          sub="✓ saudável"
          color={PAL.lime}
          tip="Recebendo tráfego normalmente."
          callbacks={callbacks}
        />
        <NodeCard
          x={554}
          y={56}
          w={128}
          h={52}
          title="EC2 · 02"
          sub="✓ saudável"
          color={PAL.lime}
          tip="Recebendo tráfego normalmente."
          callbacks={callbacks}
        />
        <NodeCard
          x={406}
          y={128}
          w={128}
          h={52}
          title="EC2 · 03"
          sub="✓ saudável"
          color={PAL.lime}
          tip="Recebendo tráfego normalmente."
          callbacks={callbacks}
        />
        <NodeCard
          x={554}
          y={128}
          w={128}
          h={52}
          title="EC2 · 04"
          sub="✕ falha"
          color={PAL.red}
          tip="Instância reprovada no health check: o ELB corta o envio de tráfego."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'monolitic-service.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 226" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={134}
          y={18}
          w={452}
          h={186}
          color={PAL.red}
          label="SERVIÇO ÚNICO MONOLÍTICO (ACOPLAMENTO FORTE)"
          grid
          fill="#1a1322"
          op={0.9}
          th={12}
          glow={gl}
        />
        <path
          d="M326,84 L394,84 M326,156 L394,156 M250,112 L250,128 M470,112 L470,128"
          stroke={PAL.red}
          strokeOpacity={0.7}
          strokeWidth={1.6}
          strokeDasharray="3 3"
        />
        <NodeCard
          x={170}
          y={56}
          w={156}
          h={56}
          title="Pedidos"
          sub="mesmo processo"
          color={PAL.orange}
          tip="Se este módulo travar, todo o sistema monolítico cai junto."
          callbacks={callbacks}
        />
        <NodeCard
          x={394}
          y={56}
          w={156}
          h={56}
          title="Inventário"
          sub="mesmo banco"
          color={PAL.orange}
          tip="Acoplado ao mesmo ciclo de deploy dos demais módulos."
          callbacks={callbacks}
        />
        <NodeCard
          x={170}
          y={128}
          w={156}
          h={56}
          title="Pagamentos"
          sub="mesmo código"
          color={PAL.red}
          tip="Para escalar apenas pagamentos, é preciso replicar o sistema inteiro."
          callbacks={callbacks}
        />
        <NodeCard
          x={394}
          y={128}
          w={156}
          h={56}
          title="Envio"
          sub="mesma falha"
          color={PAL.red}
          tip="Falha em cadeia: um gargalo afeta todos os clientes."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'micro-services.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 226" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={110}
          y={18}
          w={500}
          h={186}
          color={PAL.cyan}
          label="MICROSSERVIÇOS INDEPENDENTES (ACOPLAMENTO FRACO)"
          grid
          dash="6 5"
          fill="#0d1522"
          op={0.55}
          th={8}
        />
        <Pulse d="M310,84 L410,84" color={PAL.lime} dur={2.3} begin={0} />
        <Pulse d="M230,114 L230,134" color={PAL.cyan} dur={2.3} begin={0.45} />
        <Pulse d="M490,114 L490,134" color={PAL.cyan} dur={2.3} begin={0.9} />
        <Pulse d="M310,162 L410,162" color={PAL.eblue} dur={2.3} begin={1.35} />
        <NodeCard
          x={150}
          y={56}
          w={160}
          h={56}
          title="Pedidos"
          sub="escala própria"
          color={PAL.lime}
          tip="Deploy e escala independentes; comunica por API ou fila."
          callbacks={callbacks}
        />
        <NodeCard
          x={410}
          y={56}
          w={160}
          h={56}
          title="Inventário"
          sub="serviço isolado"
          color={PAL.cyan}
          tip="Falhas aqui não derrubam o checkout nem pagamentos."
          callbacks={callbacks}
        />
        <NodeCard
          x={150}
          y={134}
          w={160}
          h={56}
          title="Pagamentos"
          sub="alta resiliência"
          color={PAL.purple}
          tip="Isolado para reforçar segurança e conformidade."
          callbacks={callbacks}
        />
        <NodeCard
          x={410}
          y={134}
          w={160}
          h={56}
          title="Envio"
          sub="assíncrono"
          color={PAL.teal}
          tip="Pode processar mensagens no próprio ritmo via SQS."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'sqs.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    const sqsTip =
      'Amazon SQS: buffer gerenciado que guarda mensagens até um consumidor processá-las, sem perder nada em picos.';
    return (
      <svg className="iv-svg" viewBox="0 0 720 226" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={18}
          y={16}
          w={684}
          h={192}
          color={PAL.cyan}
          label="DESACOPLAMENTO COM FILA DO AMAZON SQS"
          grid
          fill="#0e1726"
          op={0.62}
          th={8}
        />
        <Pulse d="M162,148 L210,148" color={PAL.cyan} dur={2} begin={0} />
        <Pulse d="M282,114 L310,72" color={PAL.lime} dur={2.1} begin={0.4} />
        <Pulse d="M444,72 L520,142" color={PAL.orange} dur={2.2} begin={0.85} />
        <NodeCard
          x={32}
          y={110}
          w={130}
          h={76}
          title="Cliente"
          sub="envia problema"
          color={PAL.cyan}
          iconKey="m1"
          tip="O usuário abre uma solicitação sem esperar o processamento final."
          callbacks={callbacks}
        />
        <NodeCard
          x={210}
          y={110}
          w={142}
          h={76}
          title="Atendente"
          sub="adiciona ticket"
          color={PAL.teal}
          iconKey="m10"
          tip="O produtor coloca a mensagem na fila SQS e segue livre para o próximo cliente."
          callbacks={callbacks}
        />
        <InteractiveGroup tip={sqsTip} label="Fila do SQS" callbacks={callbacks}>
          <rect
            className="iv-box"
            x={292}
            y={38}
            width={152}
            height={58}
            rx={12}
            fill={PAL.card}
            stroke={PAL.lime}
            strokeWidth={1.8}
          />
          <text x={368} y={56} textAnchor="middle" className="iv-t" style={{ fill: PAL.lime }}>
            Fila do SQS
          </text>
          <rect
            x={310}
            y={65}
            width={32}
            height={19}
            rx={4}
            fill={PAL.lime}
            fillOpacity={0.28}
            stroke={PAL.lime}
            strokeWidth={1}
          />
          <rect
            x={352}
            y={65}
            width={32}
            height={19}
            rx={4}
            fill={PAL.cyan}
            fillOpacity={0.28}
            stroke={PAL.cyan}
            strokeWidth={1}
          />
          <rect
            x={394}
            y={65}
            width={32}
            height={19}
            rx={4}
            fill={PAL.eblue}
            fillOpacity={0.28}
            stroke={PAL.eblue}
            strokeWidth={1}
          />
        </InteractiveGroup>
        <NodeCard
          x={518}
          y={110}
          w={166}
          h={76}
          title="Especialista"
          sub="processa no ritmo"
          color={PAL.orange}
          iconKey="m2"
          tip="Consumidor lê da fila quando disponível e confirma a conclusão."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'diagrama.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 318" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={170}
          y={14}
          w={532}
          h={286}
          color={PAL.teal}
          label="NUVEM AWS · REGIÃO"
          grid
          dash="6 5"
          fill="#0b1522"
          op={0.72}
          th={8}
        />
        <PerspFrame
          x={186}
          y={46}
          w={498}
          h={240}
          color={PAL.purple}
          label="AMAZON VPC (REDE PRIVADA ISOLADA)"
          fill="#111829"
          op={0.82}
          th={10}
          glow={gl}
        />
        <PerspFrame
          x={324}
          y={72}
          w={166}
          h={194}
          color={PAL.lime}
          label="ZONA A"
          grid
          dash="5 4"
          fill="#0e1f22"
          op={0.88}
          th={6}
        />
        <PerspFrame
          x={504}
          y={72}
          w={166}
          h={194}
          color={PAL.cyan}
          label="ZONA B"
          grid
          dash="5 4"
          fill="#0e1c2b"
          op={0.88}
          th={6}
        />
        <Pulse d="M124,162 L198,162" color={PAL.cyan} dur={1.8} begin={0} />
        <Pulse d="M298,154 L340,130" color={PAL.lime} dur={2} begin={0.25} />
        <Pulse d="M298,160 L518,130" color={PAL.cyan} dur={2.2} begin={0.55} />
        <Pulse d="M406,162 L406,192" color={PAL.orange} dur={1.8} begin={0.9} />
        <Pulse d="M588,162 L588,192" color={PAL.orange} dur={1.8} begin={1.2} />
        <NodeCard
          x={16}
          y={126}
          w={108}
          h={72}
          title="Usuário"
          sub="internet"
          color={PAL.cyan}
          iconKey="m4"
          tip="Acessa a aplicação via HTTPS vindo da internet pública."
          callbacks={callbacks}
        />
        <NodeCard
          x={198}
          y={126}
          w={100}
          h={72}
          title="IGW"
          sub="Internet GW"
          color={PAL.purple}
          iconKey="m5"
          tip="Porta de entrada e saída entre a internet pública e a Amazon VPC."
          callbacks={callbacks}
        />
        <NodeCard
          x={340}
          y={106}
          w={134}
          h={56}
          title="Sub-rede pública 1"
          sub="Instâncias EC2"
          color={PAL.orange}
          tip="Rota para o IGW: recebe tráfego HTTP/HTTPS da internet."
          callbacks={callbacks}
        />
        <NodeCard
          x={340}
          y={192}
          w={134}
          h={56}
          title="Sub-rede privada 1"
          sub="Bancos de dados"
          color={PAL.purple}
          tip="Sem rota direta à internet: protege dados e sistemas internos."
          callbacks={callbacks}
        />
        <NodeCard
          x={520}
          y={106}
          w={134}
          h={56}
          title="Sub-rede pública 2"
          sub="Instâncias EC2"
          color={PAL.orange}
          tip="Segunda sub-rede pública em outra AZ para alta disponibilidade."
          callbacks={callbacks}
        />
        <NodeCard
          x={520}
          y={192}
          w={134}
          h={56}
          title="Sub-rede privada 2"
          sub="Bancos de dados"
          color={PAL.purple}
          tip="Standby/réplica do banco isolado na Zona de Disponibilidade B."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'beneficios-vpc.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 198" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={20}
          y={18}
          w={680}
          h={160}
          color={PAL.purple}
          label="BENEFÍCIOS DO AMAZON VPC"
          grid
          fill="#111829"
          op={0.78}
          th={9}
          glow={gl}
        />
        <Pulse d="M226,106 L268,106" color={PAL.lime} dur={2.1} begin={0} />
        <Pulse d="M452,106 L494,106" color={PAL.cyan} dur={2.1} begin={0.6} />
        <NodeCard
          x={42}
          y={62}
          w={184}
          h={86}
          title="Mais segurança"
          sub="isolamento lógico"
          color={PAL.lime}
          iconKey="m5"
          tip="Sub-redes privadas isolam dados e bancos da internet aberta."
          callbacks={callbacks}
        />
        <NodeCard
          x={268}
          y={62}
          w={184}
          h={86}
          title="Economiza tempo"
          sub="rede definida"
          color={PAL.cyan}
          iconKey="m10"
          tip="Defina faixas de IP, rotas e gateways rapidamente sem hardware físico."
          callbacks={callbacks}
        />
        <NodeCard
          x={494}
          y={62}
          w={184}
          h={86}
          title="Controle total"
          sub="regras granulares"
          color={PAL.purple}
          iconKey="m9"
          tip="Grupos de segurança (stateful) e NACLs (stateless) protegem o tráfego."
          callbacks={callbacks}
        />
      </svg>
    );
  },

  'seguranca-nuvem.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    const pr = makeProj(360, 30, 0.86, 0.36);
    return (
      <svg className="iv-svg" viewBox="0 0 720 344" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <InteractiveGroup
          tip="Segurança DA nuvem (AWS): hardware físico, data centers, Regiões, AZs, virtualização e software base."
          label="Camada AWS: segurança da nuvem"
          callbacks={callbacks}
        >
          <IsoPlate
            proj={pr}
            x={0}
            y={0}
            w={152}
            d={152}
            th={22}
            color={PAL.orange}
            fill="#261a10"
            grid
            step={28}
            z={-136}
            topOp={0.94}
          />
        </InteractiveGroup>
        <InteractiveGroup
          tip="Varia por serviço: criptografia no servidor, proteção de tráfego de rede, patches de SO/plataforma e firewall."
          label="Camada compartilhada"
          callbacks={callbacks}
        >
          <IsoPlate
            proj={pr}
            x={0}
            y={0}
            w={152}
            d={152}
            th={22}
            color={PAL.cyan}
            fill="#0e2234"
            grid
            step={28}
            z={-68}
            topOp={0.94}
          />
        </InteractiveGroup>
        <InteractiveGroup
          tip="Segurança NA nuvem (Cliente): seus dados, IAM, MFA e criptografia no lado do cliente."
          label="Camada do cliente: segurança na nuvem"
          callbacks={callbacks}
        >
          <IsoPlate
            proj={pr}
            x={0}
            y={0}
            w={152}
            d={152}
            th={22}
            color={PAL.lime}
            fill="#0e261f"
            grid
            step={28}
            z={0}
            topOp={0.94}
            glow={gl}
          />
        </InteractiveGroup>
        <Pulse d="M192,85 L229,85" color={PAL.lime} dur={2.2} begin={0} />
        <Pulse d="M192,153 L229,153" color={PAL.cyan} dur={2.2} begin={0.45} />
        <Pulse d="M192,221 L229,221" color={PAL.orange} dur={2.2} begin={0.9} />
        <Pulse d="M491,85 L528,85" color={PAL.lime} dur={2.2} begin={0.2} />
        <Pulse d="M491,153 L528,153" color={PAL.cyan} dur={2.2} begin={0.65} />
        <Pulse d="M491,221 L528,221" color={PAL.orange} dur={2.2} begin={1.1} />
        <NodeCard
          x={20}
          y={61}
          w={172}
          h={48}
          title="Camada de Dados"
          sub="você decide"
          color={PAL.lime}
          tip="Você decide quais dados armazenar e quem tem acesso."
          callbacks={callbacks}
        />
        <NodeCard
          x={20}
          y={129}
          w={172}
          h={48}
          title="SO · Rede · Apps"
          sub="depende do modelo"
          color={PAL.cyan}
          tip="Security Groups, NACLs e patches variam conforme IaaS vs. gerenciado."
          callbacks={callbacks}
        />
        <NodeCard
          x={20}
          y={197}
          w={172}
          h={48}
          title="Camada Física"
          sub="infraestrutura AWS"
          color={PAL.orange}
          tip="Proteção física e redundância das Regiões e AZs."
          callbacks={callbacks}
        />
        <NodeCard
          x={528}
          y={57}
          w={172}
          h={56}
          title="Cliente · NA nuvem"
          sub="Dados + IAM + cripto"
          color={PAL.lime}
          tip="Seus dados, permissões IAM e criptografia no lado do cliente."
          callbacks={callbacks}
        />
        <NodeCard
          x={528}
          y={125}
          w={172}
          h={56}
          title="Compartilhado"
          sub="varia por serviço"
          color={PAL.cyan}
          tip="No EC2 você atualiza o SO; no Lambda/S3 a AWS cuida da plataforma."
          callbacks={callbacks}
        />
        <NodeCard
          x={528}
          y={193}
          w={172}
          h={56}
          title="AWS · DA nuvem"
          sub="Hardware + infra"
          color={PAL.orange}
          tip="Data centers, energia, rede física, hipervisor e software base."
          callbacks={callbacks}
        />
        <text x={360} y={328} textAnchor="middle" className="iv-s">
          Passe o mouse nas placas 3D para comparar quem cuida de cada camada
        </text>
      </svg>
    );
  },

  'otimizacao-custos.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 330" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={16}
          y={12}
          w={688}
          h={306}
          color={PAL.teal}
          label="NUVEM AWS · REGIÃO"
          grid
          dash="6 5"
          fill="#0b1522"
          op={0.72}
          th={8}
        />
        <PerspFrame
          x={108}
          y={42}
          w={456}
          h={260}
          color={PAL.purple}
          label="AMAZON VPC"
          fill="#111829"
          op={0.84}
          th={10}
          glow={gl}
        />
        <PerspFrame
          x={128}
          y={129}
          w={194}
          h={157}
          color={PAL.orange}
          label="AZ A"
          grid
          dash="5 4"
          fill="#161a24"
          op={0.9}
          th={5}
        />
        <PerspFrame
          x={350}
          y={129}
          w={194}
          h={157}
          color={PAL.orange}
          label="AZ B"
          grid
          dash="5 4"
          fill="#161a24"
          op={0.9}
          th={5}
        />
        <Pulse d="M336,68 L336,84" color={PAL.purple} dur={1.7} begin={0} />
        <Pulse d="M336,120 L225,158" color={PAL.orange} dur={2} begin={0.25} />
        <Pulse d="M336,120 L447,158" color={PAL.orange} dur={2} begin={0.55} />
        <Pulse d="M225,208 L225,228" color={PAL.cyan} dur={1.8} begin={0.85} />
        <Pulse d="M447,208 L447,228" color={PAL.cyan} dur={1.8} begin={1.15} />
        <Pulse d="M298,250 L374,250" color={PAL.lime} dur={2} begin={0.2} />
        <Pulse d="M374,262 L298,262" color={PAL.cyan} dur={2} begin={1} />
        <Pulse d="M564,182 L584,182" color={PAL.teal} dur={2.3} begin={0.4} />
        <NodeCard
          x={272}
          y={26}
          w={128}
          h={42}
          title="Internet GW"
          sub="entrada"
          color={PAL.purple}
          tip="Gateway da Internet gerenciado pela AWS."
          callbacks={callbacks}
        />
        <NodeCard
          x={246}
          y={82}
          w={180}
          h={42}
          title="ALB + Auto Scaling"
          sub="remove excesso"
          color={PAL.purple}
          tip="Elastic Load Balancing e Auto Scaling desligam o excesso fora dos picos."
          callbacks={callbacks}
        />
        <NodeCard
          x={148}
          y={158}
          w={154}
          h={50}
          title="EC2 · Instância"
          sub="Rightsizing / Spot"
          color={PAL.orange}
          tip="Compute Optimizer sugere tamanho certo; Spot dá até ~90% de desconto."
          callbacks={callbacks}
        />
        <NodeCard
          x={370}
          y={158}
          w={154}
          h={50}
          title="EC2 · Instância"
          sub="Rightsizing / Spot"
          color={PAL.orange}
          tip="Alta disponibilidade com instâncias dimensionadas à demanda real."
          callbacks={callbacks}
        />
        <NodeCard
          x={148}
          y={228}
          w={154}
          h={46}
          title="Amazon RDS"
          sub="primário"
          color={PAL.purple}
          tip="Escalonamento automático de armazenamento e dimensionamento correto."
          callbacks={callbacks}
        />
        <NodeCard
          x={370}
          y={228}
          w={154}
          h={46}
          title="RDS Réplica"
          sub="ElastiCache"
          color={PAL.purple}
          tip="Réplicas de leitura e cache em memória reduzem a carga no primário."
          callbacks={callbacks}
        />
        <text x={336} y={246} textAnchor="middle" className="iv-s" style={{ fill: PAL.lime }}>
          replicação
        </text>
        <NodeCard
          x={584}
          y={146}
          w={108}
          h={72}
          title="Amazon S3"
          sub="ciclo de vida"
          color={PAL.teal}
          iconKey="m6"
          tip="Use Intelligent-Tiering, Glacier Deep Archive e Endpoint da VPC (sem internet pública)."
          callbacks={callbacks}
        />
        <text x={574} y={172} textAnchor="middle" className="iv-s" style={{ fill: PAL.teal }}>
          VPCE
        </text>
      </svg>
    );
  },

  'well-architected-modelo.png': ({ uid, ariaLabel, callbacks }) => {
    const g = `g-${uid}`;
    const gl = `gl-${uid}`;
    return (
      <svg className="iv-svg" viewBox="0 0 720 344" role="group" aria-label={ariaLabel}>
        <BaseDefs gid={g} glowId={gl} />
        <PerspFrame
          x={136}
          y={70}
          w={444}
          h={196}
          color={PAL.teal}
          label="REGIÃO · ARQUITETURA WELL-ARCHITECTED"
          grid
          dash="6 5"
          fill="#0b1522"
          op={0.72}
          th={8}
        />
        <PerspFrame
          x={152}
          y={98}
          w={412}
          h={156}
          color={PAL.purple}
          label="AMAZON VPC · 2 ZONAS DE DISPONIBILIDADE"
          fill="#111829"
          op={0.85}
          th={9}
          glow={gl}
        />
        <Pulse d="M112,178 L164,178" color={PAL.cyan} dur={1.9} begin={0} />
        <Pulse d="M262,172 L292,150" color={PAL.orange} dur={2} begin={0.25} />
        <Pulse d="M262,184 L292,216" color={PAL.orange} dur={2} begin={0.55} />
        <Pulse d="M396,150 L438,150" color={PAL.purple} dur={2} begin={0.85} />
        <Pulse d="M396,216 L438,216" color={PAL.purple} dur={2} begin={1.15} />
        <Pulse d="M488,172 L488,194" color={PAL.lime} dur={1.8} begin={0.4} />
        <Pulse d="M580,178 L600,178" color={PAL.orange} dur={2.3} begin={0.7} />
        <NodeCard
          x={154}
          y={12}
          w={134}
          h={44}
          title="S3 + IAM / MFA"
          sub="Segurança"
          color={PAL.lime}
          tip="Pilar Segurança: dados estáticos no S3, menor privilégio e MFA."
          callbacks={callbacks}
        />
        <NodeCard
          x={300}
          y={12}
          w={134}
          h={44}
          title="Compute Opt."
          sub="Desempenho"
          color={PAL.cyan}
          tip="Pilar Eficiência de Desempenho: dimensionamento ideal."
          callbacks={callbacks}
        />
        <NodeCard
          x={446}
          y={12}
          w={134}
          h={44}
          title="CloudWatch"
          sub="Confiabilidade"
          color={PAL.teal}
          tip="Monitoramento, logs e alarmes acionando autorrecuperação."
          callbacks={callbacks}
        />
        <NodeCard
          x={16}
          y={144}
          w={96}
          h={68}
          title="Usuários"
          sub="CloudFront"
          color={PAL.cyan}
          iconKey="m4"
          tip="Edge cache no CloudFront reduz latência e alivia a origem."
          callbacks={callbacks}
        />
        <NodeCard
          x={164}
          y={144}
          w={98}
          h={68}
          title="IGW + ALB"
          sub="entrada"
          color={PAL.purple}
          iconKey="m5"
          tip="Gateway da internet e Application Load Balancer."
          callbacks={callbacks}
        />
        <NodeCard
          x={292}
          y={128}
          w={104}
          h={44}
          title="EC2 · AZ A"
          sub="Auto Scaling"
          color={PAL.orange}
          tip="Excelência operacional: grupo escalável entre AZs."
          callbacks={callbacks}
        />
        <NodeCard
          x={292}
          y={194}
          w={104}
          h={44}
          title="EC2 · AZ B"
          sub="Auto Scaling"
          color={PAL.orange}
          tip="Sobrevive à queda de uma AZ inteira."
          callbacks={callbacks}
        />
        <NodeCard
          x={438}
          y={128}
          w={102}
          h={44}
          title="RDS Prim."
          sub="AZ A"
          color={PAL.purple}
          tip="Banco relacional gerenciado com replicação síncrona."
          callbacks={callbacks}
        />
        <NodeCard
          x={438}
          y={194}
          w={102}
          h={44}
          title="RDS Stby."
          sub="AZ B"
          color={PAL.purple}
          tip="Failover automático em caso de incidente."
          callbacks={callbacks}
        />
        <NodeCard
          x={600}
          y={144}
          w={104}
          h={68}
          title="Lambda"
          sub="serverless"
          color={PAL.orange}
          iconKey="m3"
          tip="Tarefas assíncronas e eventos sem gerenciar servidores."
          callbacks={callbacks}
        />
        <NodeCard
          x={154}
          y={286}
          w={134}
          h={44}
          title="Cost Explorer"
          sub="Tendências"
          color={PAL.lime}
          tip="Pilar Otimização de Custos: analisa histórico e prevê gastos."
          callbacks={callbacks}
        />
        <NodeCard
          x={300}
          y={286}
          w={134}
          h={44}
          title="AWS Budgets"
          sub="Alertas"
          color={PAL.lime}
          tip="Avisa quando o custo previsto ultrapassa o orçamento."
          callbacks={callbacks}
        />
        <NodeCard
          x={446}
          y={286}
          w={134}
          h={44}
          title="CUR · Sustent."
          sub="Uso eficiente"
          color={PAL.teal}
          tip="Relatório detalhado para reduzir desperdício e energia."
          callbacks={callbacks}
        />
      </svg>
    );
  },
};
