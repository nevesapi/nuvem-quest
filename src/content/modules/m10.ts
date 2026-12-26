// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m10: Module = {
  id: 'm10',
  n: 10,
  domain: 2,
  title: 'Monitoramento, conformidade e governança',
  sub: 'CloudWatch, CloudTrail, Artifact, Config, Audit Manager, Organizations, Control Tower, Health e Trusted Advisor',
  blurb: 'Ver o que acontece, provar que está certo e manter muitas contas sob controle.',
  lessons: [
    {
      id: 'l1',
      title: 'Monitoramento e Amazon CloudWatch',
      goal: 'Definir monitoramento e explicar o que o CloudWatch oferece.',
      blocks: [
        'A progressão desejada na nuvem é: **segurança** (proteger), **monitoramento** (observar), **auditoria** (verificar) e **conformidade** (cumprir regras e regulamentos).',
        '**Monitoramento** é o processo contínuo de coletar, visualizar e acompanhar a integridade e o desempenho da infraestrutura, dos serviços e das aplicações. Ele ajuda a manter o desempenho ideal e a achar problemas cedo.',
        '### Amazon CloudWatch',
        'O **CloudWatch** monitora recursos e aplicações **em tempo real**, na AWS e on-premises, com visão integral de utilização, desempenho e integridade operacional.',
        {
          t: 'table',
          head: ['Recurso', 'Para quê'],
          rows: [
            [
              '**Métricas**',
              'Coleta números de todos os recursos, apps e serviços, como utilização de CPU do EC2',
            ],
            [
              '**Alarmes**',
              'Definem **limites** nas métricas e enviam notificações ou fazem **mudanças automáticas** nos recursos',
            ],
            ['**Painéis**', 'Páginas personalizáveis para ver vários recursos em uma só visão'],
            ['**CloudWatch Logs**', 'Centraliza logs de sistemas, aplicações e serviços'],
          ],
        },
        {
          t: 'exam',
          x: '"Monitorar métricas e disparar alarme quando a CPU passar de um limite" é **CloudWatch**. "Quem fez essa chamada de API" é **CloudTrail**.',
        },
      ],
      flow: {
        title: 'Alarme do CloudWatch em ação',
        w: 640,
        h: 270,
        nodes: [
          { id: 'ec2', l: 'Instâncias EC2', s: 'aplicação', k: 'ec2', x: 74, y: 135 },
          { id: 'cw', l: 'CloudWatch', s: 'métricas', k: 'chart', x: 250, y: 135 },
          { id: 'al', l: 'Alarme', s: 'CPU > 80%', k: 'bell', x: 420, y: 135 },
          { id: 'sns', l: 'Notificação', s: 'e-mail da equipe', k: 'mail', x: 570, y: 70 },
          { id: 'as', l: 'Auto Scaling', s: 'adiciona instâncias', k: 'gear', x: 570, y: 200 },
        ],
        links: [
          ['ec2', 'cw'],
          ['cw', 'al'],
          ['al', 'sns'],
          ['al', 'as'],
        ],
        steps: [
          {
            t: 'O CloudWatch coleta **métricas** das instâncias, como a utilização de CPU.',
            on: ['ec2', 'cw'],
            go: [['ec2', 'cw', 'métricas']],
          },
          {
            t: 'A métrica ultrapassa o **limite** definido.',
            on: ['cw', 'al'],
            bad: ['al'],
            go: [['cw', 'al', '85%']],
          },
          {
            t: 'O alarme **notifica** a equipe e aciona uma ação automática.',
            on: ['al', 'sns', 'as'],
            go: [
              ['al', 'sns', 'avisa'],
              ['al', 'as', 'escala'],
            ],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Recurso do CloudWatch e função',
        pairs: [
          ['Métricas', 'Coleta números de recursos e apps'],
          ['Alarmes', 'Notificam ou agem quando um limite é cruzado'],
          ['Painéis', 'Visão única personalizável'],
          ['CloudWatch Logs', 'Centraliza logs'],
        ],
      },
      check: [
        {
          q: 'Uma aplicação em várias instâncias EC2 tem tráfego flutuante e problemas de desempenho. Que serviço monitora métricas e aciona alarmes?',
          o: ['Amazon CloudWatch', 'AWS CloudTrail', 'AWS Artifact', 'AWS Organizations'],
          a: 0,
          e: '**CloudWatch** monitora métricas e dispara alarmes.',
        },
        {
          q: 'O que um alarme do CloudWatch pode fazer?',
          o: [
            'Enviar notificações ou mudar recursos automaticamente',
            'Auditar chamadas de API',
            'Emitir certificados',
            'Criar contas AWS',
          ],
          a: 0,
          e: 'Alarmes agem com base em limites de métricas.',
        },
      ],
      terms: [
        ['Monitoramento', 'Coletar e acompanhar continuamente a integridade e o desempenho.'],
        ['Amazon CloudWatch', 'Métricas, alarmes, painéis e logs em tempo real.'],
        ['Alarme', 'Regra com limite em uma métrica que notifica ou age.'],
      ],
    },
    {
      id: 'l2',
      title: 'Auditoria com AWS CloudTrail',
      goal: 'Explicar o que o CloudTrail registra e quando usar.',
      blocks: [
        'O **AWS CloudTrail** registra a **atividade de usuários e o uso de APIs** na AWS, on-premises e até em outros provedores. Responde: **quem** fez **o quê** e **quando**. Serve para auditoria, monitoramento de segurança, solução de problemas e prova de conformidade.',
        {
          t: 'ul',
          items: [
            '**Eventos**: ações na conta (chamadas de API, ações no console). O histórico de eventos mostra os últimos **90 dias** de eventos de gerenciamento por Região, de forma pesquisável e imutável.',
            '**Logs**: entregues como arquivos a um **bucket S3**, guardados com segurança e usados para comprovar conformidade (por exemplo PCI).',
            '**CloudTrail Insights**: analisa o padrão normal de chamadas e taxa de erros e gera eventos quando há **desvio**.',
          ],
        },
        {
          t: 'exam',
          x: 'Histórico de **chamadas de API** e **quem mudou algo**: **CloudTrail**. Guardar o histórico por mais tempo e auditar: logs no **S3**.',
        },
      ],
      flow: {
        title: 'CloudTrail registra quem fez o quê',
        w: 640,
        h: 270,
        nodes: [
          { id: 'u', l: 'Usuário IAM', s: 'ação no console ou API', k: 'user', x: 74, y: 135 },
          { id: 'a', l: 'Conta AWS', s: 'recursos', k: 'cloud', x: 250, y: 135 },
          { id: 'ct', l: 'CloudTrail', s: 'registra o evento', k: 'eye', x: 420, y: 135 },
          { id: 's3', l: 'Bucket S3', s: 'arquivos de log', k: 'bucket', x: 570, y: 70 },
          { id: 'in', l: 'Insights', s: 'detecta desvios', k: 'bell', x: 570, y: 200 },
        ],
        links: [
          ['u', 'a'],
          ['a', 'ct'],
          ['ct', 's3'],
          ['ct', 'in'],
        ],
        steps: [
          {
            t: 'Um usuário apaga um recurso por uma chamada de API.',
            on: ['u', 'a'],
            go: [['u', 'a', 'API']],
          },
          {
            t: 'O **CloudTrail** registra quem, o quê e quando.',
            on: ['a', 'ct'],
            go: [['a', 'ct', 'evento']],
          },
          {
            t: 'Os logs vão para o **S3** como trilha de auditoria.',
            on: ['ct', 's3'],
            go: [['ct', 's3', 'log']],
          },
          {
            t: 'O **Insights** avisa se o volume de chamadas fugir do normal.',
            on: ['ct', 'in'],
            bad: ['in'],
            go: [['ct', 'in', 'anomalia']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'CloudWatch ou CloudTrail?',
        buckets: ['CloudWatch', 'CloudTrail'],
        items: [
          ['Alarme quando a CPU passa de 80%', 0],
          ['Quem apagou o bucket ontem às 15h?', 1],
          ['Histórico de chamadas de API', 1],
          ['Painel de métricas em tempo real', 0],
          ['Logs de aplicações centralizados', 0],
          ['Eventos de gerenciamento dos últimos 90 dias', 1],
        ],
      },
      check: [
        {
          q: 'Uma empresa quer guardar em um bucket S3 os arquivos com a atividade de API da conta, para auditoria e conformidade. Qual serviço?',
          o: ['AWS CloudTrail', 'Amazon CloudWatch', 'AWS Config', 'AWS Health'],
          a: 0,
          e: 'O **CloudTrail** entrega logs ao S3.',
        },
        {
          q: 'O que o CloudTrail Insights faz?',
          o: [
            'Gera eventos quando chamadas ou erros fogem do padrão normal',
            'Emite certificados',
            'Faz backup de bancos',
            'Aplica patches',
          ],
          a: 0,
          e: 'Detecta **desvios** do padrão de chamadas e erros de API.',
        },
      ],
      terms: [
        ['AWS CloudTrail', 'Registra atividade de usuários e uso de APIs.'],
        ['Histórico de eventos', 'Últimos 90 dias de eventos de gerenciamento, por Região.'],
        ['CloudTrail Insights', 'Detecta atividade fora do padrão normal.'],
      ],
    },
    {
      id: 'l3',
      title: 'Conformidade: Artifact, Config e Audit Manager',
      goal: 'Escolher o serviço certo para relatórios, configuração e evidências de auditoria.',
      blocks: [
        '**Conformidade** é aderir a regulamentações, padrões do setor e políticas internas de proteção de dados. Na AWS você herda controles da infraestrutura, valida para terceiros, automatiza a conformidade e obtém relatórios sob demanda.',
        {
          t: 'table',
          head: ['Serviço', 'O que faz'],
          rows: [
            [
              '**AWS Artifact**',
              'Acesso **gratuito e sob demanda** a relatórios de conformidade e contratos. **Artifact Reports**: relatórios de auditores externos sobre a AWS. **Artifact Agreements**: revisar, aceitar e gerenciar contratos (como o de privacidade HIPAA), para uma conta ou toda a organização',
            ],
            [
              '**AWS Config**',
              'Avalia, analisa e **audita as configurações** dos recursos. Compara com o estado desejado e acompanha mudanças',
            ],
            [
              '**AWS Audit Manager**',
              'Audita **continuamente** o uso da AWS, coleta **evidências** automaticamente e simplifica a avaliação de risco e conformidade',
            ],
          ],
        },
        'O **portal de conformidade da AWS** reúne histórias de clientes, whitepapers e listas de verificação de auditoria.',
        {
          t: 'exam',
          x: '"Baixar um relatório de conformidade (SOC, ISO)": **Artifact**. "Garantir que recursos sigam regras de configuração, como só tipos de instância aprovados": **Config**. "Reunir evidências para auditoria": **Audit Manager**.',
        },
      ],
      flow: {
        title: 'Qual serviço de conformidade?',
        w: 640,
        h: 270,
        nodes: [
          { id: 'q', l: 'Necessidade', s: 'de conformidade', k: 'building', x: 74, y: 135 },
          { id: 'art', l: 'Artifact', s: 'relatórios e contratos', k: 'doc', x: 330, y: 55 },
          { id: 'cfg', l: 'Config', s: 'configurações', k: 'gear', x: 330, y: 135 },
          { id: 'aud', l: 'Audit Manager', s: 'evidências', k: 'chart', x: 330, y: 215 },
          { id: 'ok', l: 'Em conformidade', s: 'auditoria pronta', k: 'shield', x: 570, y: 135 },
        ],
        links: [
          ['q', 'art'],
          ['q', 'cfg'],
          ['q', 'aud'],
          ['art', 'ok'],
          ['cfg', 'ok'],
          ['aud', 'ok'],
        ],
        steps: [
          {
            t: 'Precisa do relatório de um auditor ou de aceitar um contrato? **Artifact**.',
            on: ['q', 'art', 'ok'],
            go: [['q', 'art', 'relatório']],
          },
          {
            t: 'Precisa checar se os recursos seguem as regras de configuração? **Config**.',
            on: ['q', 'cfg', 'ok'],
            go: [['q', 'cfg', 'regras']],
          },
          {
            t: 'Precisa coletar evidências para a auditoria? **Audit Manager**.',
            on: ['q', 'aud', 'ok'],
            go: [['q', 'aud', 'evidências']],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Serviço e função',
        pairs: [
          ['AWS Artifact', 'Relatórios de conformidade sob demanda'],
          ['Artifact Agreements', 'Aceitar contratos como o HIPAA'],
          ['AWS Config', 'Avalia configurações dos recursos'],
          ['AWS Audit Manager', 'Coleta automática de evidências'],
          ['AWS CloudTrail', 'Registra chamadas de API'],
        ],
      },
      check: [
        {
          q: 'Uma equipe quer garantir que desenvolvedores só usem uma lista aprovada de tipos de instância EC2. Qual serviço avalia e audita as configurações?',
          o: ['AWS Config', 'AWS Artifact', 'Amazon CloudWatch', 'AWS Health'],
          a: 0,
          e: '**Config** compara a configuração com o estado desejado.',
        },
        {
          q: 'Onde obter relatórios de conformidade de auditores externos, sem custo e sob demanda?',
          o: ['AWS Artifact', 'AWS Config', 'Amazon Inspector', 'AWS Backup'],
          a: 0,
          e: 'O **Artifact** é a fonte de relatórios e contratos.',
        },
      ],
      terms: [
        ['AWS Artifact', 'Relatórios de conformidade e contratos sob demanda.'],
        ['AWS Config', 'Avalia e audita configurações de recursos.'],
        ['AWS Audit Manager', 'Coleta evidências e simplifica auditorias.'],
      ],
    },
    {
      id: 'l4',
      title: 'AWS Organizations',
      goal: 'Descrever contas, UOs e SCPs e os benefícios de gerenciar várias contas.',
      blocks: [
        'O **AWS Organizations** consolida e gerencia **várias contas AWS** em um lugar central: cria contas de forma programática, aplica políticas a grupos de contas, simplifica permissões com SCPs e **otimiza custos** com cobrança consolidada.',
        {
          t: 'table',
          head: ['Conceito', 'O que é'],
          rows: [
            [
              '**Organização**',
              'Coleção de contas organizada como uma árvore, com uma **raiz** no topo',
            ],
            ['**Conta de gerenciamento**', 'Conta central que cria e administra a organização'],
            [
              '**Unidade organizacional (UO)**',
              'Agrupamento lógico de contas; pode conter contas e UOs aninhadas',
            ],
            [
              '**SCP**',
              'Política de controle de serviço: **restringe** serviços, recursos e ações de API que usuários e perfis de cada conta podem usar. Vale para UOs ou contas',
            ],
            [
              '**Conta de membro sem UO**',
              'Pode ficar direto na raiz e ainda usufrui da **cobrança consolidada**',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'SCP **não concede** permissões, apenas **limita** o que pode ser concedido. Várias contas, uma fatura e descontos por volume: **Organizations**.',
        },
      ],
      flow: {
        title: 'Árvore do AWS Organizations',
        w: 640,
        h: 270,
        nodes: [
          { id: 'mg', l: 'Gerenciamento', s: 'conta raiz', k: 'building', x: 320, y: 45 },
          { id: 'uo1', l: 'UO Produção', s: 'SCP restritiva', k: 'lock', x: 150, y: 140 },
          { id: 'uo2', l: 'UO Dev', s: 'SCP flexível', k: 'laptop', x: 490, y: 140 },
          { id: 'c1', l: 'Conta A', s: 'membro', k: 'cloud', x: 90, y: 232 },
          { id: 'c2', l: 'Conta B', s: 'membro', k: 'cloud', x: 210, y: 232 },
          { id: 'c3', l: 'Conta C', s: 'membro', k: 'cloud', x: 490, y: 232 },
        ],
        links: [
          ['mg', 'uo1'],
          ['mg', 'uo2'],
          ['uo1', 'c1'],
          ['uo1', 'c2'],
          ['uo2', 'c3'],
        ],
        steps: [
          { t: 'A **conta de gerenciamento** cria e controla a organização.', on: ['mg'] },
          {
            t: 'Contas são agrupadas em **UOs** conforme necessidades de negócio e segurança.',
            on: ['mg', 'uo1', 'uo2'],
            go: [
              ['mg', 'uo1', 'UO'],
              ['mg', 'uo2', 'UO'],
            ],
          },
          {
            t: 'Uma **SCP** na UO restringe o que as contas dela podem fazer.',
            on: ['uo1', 'c1', 'c2'],
            go: [
              ['uo1', 'c1', 'SCP'],
              ['uo1', 'c2', 'SCP'],
            ],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Conceito e definição',
        pairs: [
          ['Conta de gerenciamento', 'Cria e administra a organização'],
          ['UO', 'Agrupamento lógico de contas'],
          ['SCP', 'Restringe ações permitidas nas contas'],
          ['Cobrança consolidada', 'Uma fatura para todas as contas'],
          ['Raiz', 'Contêiner principal de toda a organização'],
        ],
      },
      check: [
        {
          q: 'Qual política limita os serviços e ações de API que usuários e perfis de cada conta de uma organização podem usar?',
          o: [
            'Política de controle de serviço (SCP)',
            'Política de bucket do S3',
            'Grupo de segurança',
            'ACL de rede',
          ],
          a: 0,
          e: 'As **SCPs** definem o limite máximo de permissões.',
        },
        {
          q: 'Uma conta de membro precisa ficar fora de qualquer UO. Ela pode usufruir da cobrança consolidada?',
          o: [
            'Sim, mesmo fora de uma UO',
            'Não, só dentro de uma UO',
            'Só com Shield Advanced',
            'Só com suporte Enterprise',
          ],
          a: 0,
          e: 'Contas na raiz também recebem a **cobrança consolidada**.',
        },
      ],
      terms: [
        ['AWS Organizations', 'Gerencia várias contas em um lugar central.'],
        ['UO', 'Unidade organizacional: grupo lógico de contas.'],
        ['SCP', 'Política que restringe o que as contas podem fazer.'],
        ['Conta de gerenciamento', 'Conta que cria e controla a organização.'],
      ],
    },
    {
      id: 'l5',
      title: 'Governança: Control Tower, Service Catalog e License Manager',
      goal: 'Distinguir os três serviços de governança.',
      blocks: [
        'Conforme a empresa cresce, fica difícil controlar contas, serviços usados e licenças.',
        {
          t: 'table',
          head: ['Serviço', 'O que faz', 'Destaques'],
          rows: [
            [
              '**AWS Control Tower**',
              'Configura e governa um ambiente **multiconta** seguro, conforme as boas práticas',
              '**Painel** de supervisão; **Account Factory** (modelo para padronizar novas contas); **controles** (barreiras de proteção); **zona de pouso** (ambiente multiconta bem arquitetado)',
            ],
            [
              '**AWS Service Catalog**',
              'Catálogo **curado** de recursos aprovados, para **autoatendimento**',
              'Implanta rede básica e ferramentas de segurança com governança consistente',
            ],
            [
              '**AWS License Manager**',
              'Gerencia **licenças de software** e custos de licenciamento',
              'Rastreia uso e limita lançamentos para evitar não conformidade; suporta **BYOL**',
            ],
          ],
        },
        {
          t: 'exam',
          x: '"Ambiente multiconta seguro e padronizado": **Control Tower**. "Usuários escolhem apenas produtos aprovados": **Service Catalog**. "Licenças de software Microsoft/Oracle": **License Manager**.',
        },
      ],
      flow: {
        title: 'Governança em escala',
        w: 640,
        h: 270,
        nodes: [
          { id: 'ct', l: 'Control Tower', s: 'zona de pouso', k: 'building', x: 100, y: 70 },
          { id: 'af', l: 'Account Factory', s: 'contas padrão', k: 'cloud', x: 330, y: 70 },
          { id: 'sc', l: 'Service Catalog', s: 'recursos aprovados', k: 'box', x: 330, y: 200 },
          { id: 'lm', l: 'License Manager', s: 'licenças', k: 'tag', x: 560, y: 200 },
          { id: 'dev', l: 'Equipes', s: 'autoatendimento', k: 'user', x: 100, y: 200 },
        ],
        links: [
          ['ct', 'af'],
          ['dev', 'sc'],
          ['sc', 'lm'],
          ['af', 'sc'],
        ],
        steps: [
          {
            t: 'A **Control Tower** monta a zona de pouso e aplica controles.',
            on: ['ct'],
            go: [['ct', 'af', 'governa']],
          },
          { t: 'A **Account Factory** cria novas contas já padronizadas.', on: ['ct', 'af'] },
          {
            t: 'As equipes escolhem recursos aprovados no **Service Catalog**.',
            on: ['dev', 'sc'],
            go: [['dev', 'sc', 'solicita']],
          },
          {
            t: 'O **License Manager** controla as licenças usadas.',
            on: ['sc', 'lm'],
            go: [['sc', 'lm', 'limites']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Qual serviço de governança?',
        buckets: ['Control Tower', 'Service Catalog', 'License Manager'],
        items: [
          ['Zona de pouso multiconta', 0],
          ['Catálogo de produtos aprovados com autoatendimento', 1],
          ['Rastreia licenças de software e BYOL', 2],
          ['Account Factory padroniza novas contas', 0],
          ['Implanta rede e segurança básicas aprovadas', 1],
          ['Bloqueia lançamentos além do limite de licença', 2],
        ],
      },
      check: [
        {
          q: 'Um cliente governamental precisa configurar e controlar um ambiente multiconta seguro e em conformidade, garantindo que as novas contas sigam requisitos aprovados. Qual serviço?',
          o: ['AWS Control Tower', 'AWS License Manager', 'Amazon CloudWatch', 'AWS Artifact'],
          a: 0,
          e: '**Control Tower** com zona de pouso e Account Factory.',
        },
        {
          q: 'Qual serviço ajuda a gerenciar licenças de software e reduzir o risco de não conformidade?',
          o: ['AWS License Manager', 'AWS Service Catalog', 'AWS Config', 'AWS Backup'],
          a: 0,
          e: '**License Manager**.',
        },
      ],
      terms: [
        ['AWS Control Tower', 'Governança de ambiente multiconta com controles e zona de pouso.'],
        ['Zona de pouso', 'Ambiente multiconta bem arquitetado.'],
        ['AWS Service Catalog', 'Catálogo curado de recursos aprovados.'],
        ['AWS License Manager', 'Gerencia licenças de software.'],
      ],
    },
    {
      id: 'l6',
      title: 'AWS Health, Trusted Advisor e IAM Access Analyzer',
      goal: 'Saber quando usar cada serviço de saúde e otimização contínua.',
      blocks: [
        {
          t: 'table',
          head: ['Serviço', 'O que faz'],
          rows: [
            [
              '**AWS Health**',
              'Fonte preferida para **eventos e mudanças** que afetam seus recursos: eventos de serviço, mudanças planejadas e notificações de conta. O **AWS Health Dashboard** mostra informações específicas da sua conta, e a API (com Premium Support) permite automação',
            ],
            [
              '**AWS Trusted Advisor**',
              'Avalia seu ambiente com **verificações** em **custo, desempenho, segurança e resiliência** com base nas boas práticas, e prioriza recomendações',
            ],
            [
              '**IAM Access Analyzer**',
              'Analisa **acesso externo** e valida políticas para atingir o **menor privilégio**',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Problema de serviço da AWS que afeta a sua conta: **Health Dashboard**. Recomendações de **custo, desempenho, segurança e resiliência**: **Trusted Advisor**. Acesso externo a recursos: **Access Analyzer**.',
        },
      ],
      flow: {
        title: 'Avaliação contínua do ambiente',
        w: 640,
        h: 270,
        nodes: [
          { id: 'env', l: 'Seu ambiente', s: 'contas e recursos', k: 'cloud', x: 74, y: 135 },
          { id: 'ta', l: 'Trusted Advisor', s: 'boas práticas', k: 'tag', x: 290, y: 55 },
          { id: 'ia', l: 'Access Analyzer', s: 'acesso externo', k: 'key', x: 290, y: 135 },
          { id: 'h', l: 'AWS Health', s: 'eventos de serviço', k: 'bell', x: 290, y: 215 },
          { id: 'act', l: 'Ação', s: 'otimizar e corrigir', k: 'gear', x: 550, y: 135 },
        ],
        links: [
          ['env', 'ta'],
          ['env', 'ia'],
          ['env', 'h'],
          ['ta', 'act'],
          ['ia', 'act'],
          ['h', 'act'],
        ],
        steps: [
          {
            t: 'O **Trusted Advisor** recomenda economizar e melhorar segurança, desempenho e resiliência.',
            on: ['env', 'ta', 'act'],
            go: [['env', 'ta', 'checagens']],
          },
          {
            t: 'O **Access Analyzer** aponta acesso externo e refina permissões.',
            on: ['env', 'ia', 'act'],
            go: [['env', 'ia', 'políticas']],
          },
          {
            t: 'O **Health** avisa sobre eventos que afetam seus recursos.',
            on: ['env', 'h', 'act'],
            go: [['env', 'h', 'eventos']],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Serviço e uso',
        pairs: [
          ['AWS Health Dashboard', 'Eventos que afetam sua conta'],
          ['AWS Trusted Advisor', 'Recomendações de custo, desempenho, segurança e resiliência'],
          ['IAM Access Analyzer', 'Acesso externo e menor privilégio'],
          ['AWS Organizations', 'Várias contas e SCPs'],
          ['AWS Config', 'Auditoria de configuração'],
        ],
      },
      check: [
        {
          q: 'Uma empresa multirregional quer reduzir custos continuamente, garantir segurança e aprender boas práticas da AWS. Qual serviço ajuda?',
          o: ['AWS Trusted Advisor', 'AWS Health', 'AWS CloudTrail', 'AWS Artifact'],
          a: 0,
          e: 'O **Trusted Advisor** cobre custo, desempenho, segurança e resiliência.',
        },
        {
          q: 'Qual serviço é a fonte preferida para eventos de serviço e mudanças planejadas que afetam seus recursos?',
          o: ['AWS Health', 'AWS Config', 'Amazon Macie', 'Amazon CloudWatch'],
          a: 0,
          e: 'O **AWS Health** notifica eventos e mudanças.',
        },
      ],
      terms: [
        ['AWS Health Dashboard', 'Informações de integridade específicas da conta.'],
        ['AWS Trusted Advisor', 'Recomendações de boas práticas em quatro áreas.'],
        ['IAM Access Analyzer', 'Analisa acesso externo e valida políticas.'],
      ],
    },
  ],
};
