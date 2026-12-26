// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m12: Module = {
  id: 'm12',
  n: 12,
  domain: 1,
  title: 'Introdução à migração',
  sub: 'Fases, AWS CAF, sete estratégias, ferramentas de migração e transferência de dados',
  blurb:
    'Como levar um ambiente on-premises para a AWS: planejar, escolher a estratégia e mover aplicações, bancos e dados.',
  lessons: [
    {
      id: 'l1',
      title: 'As três fases da migração e o AWS CAF',
      goal: 'Descrever as fases de uma grande migração e as seis perspectivas do AWS CAF.',
      blocks: [
        '**Migração para a nuvem** é mover ativos digitais, recursos de TI, aplicações e bancos de dados da infraestrutura on-premises para a AWS, com planejamento, implementação e gerenciamento contínuo.',
        '### Três fases',
        {
          t: 'table',
          head: ['Fase', 'O que acontece', 'Serviços de apoio'],
          rows: [
            [
              '**Avaliação**',
              'Criar o caso de negócios e avaliar a prontidão',
              'Migration Evaluator',
            ],
            [
              '**Mobilização**',
              'Preparar a organização e reunir recursos para a migração',
              'Application Discovery Service, Migration Hub',
            ],
            [
              '**Migração e modernização**',
              'Executar a estratégia e o plano e modernizar',
              'Application Migration Service, DMS, DataSync, Transfer Family, Snow Family (e Migration Hub para acompanhar)',
            ],
          ],
        },
        '### AWS Cloud Adoption Framework (AWS CAF)',
        'O **AWS CAF** reúne experiência e boas práticas da AWS para empresas que vão migrar: reduz risco, melhora a sustentabilidade e a transparência corporativa e ajuda a reduzir custos operacionais e aumentar a produtividade. Ele tem **seis perspectivas**:',
        {
          t: 'table',
          head: ['Perspectiva', 'Foco', 'Papéis comuns'],
          rows: [
            [
              '**Negócios**',
              'Alinhar TI aos resultados de negócio e criar o caso para a nuvem',
              'Gerentes de negócios e financeiros, donos de orçamento',
            ],
            [
              '**Pessoas**',
              'Gerenciar mudanças, habilidades, treinamento e contratações',
              'RH, gerentes de pessoas',
            ],
            [
              '**Governança**',
              'Alinhar estratégia de TI e de negócio, maximizar valor e minimizar riscos',
              'CIO, gerentes de programa, enterprise architects',
            ],
            [
              '**Plataforma**',
              'Princípios e padrões para novas soluções e migração de workloads; modelos de arquitetura',
              'CTO, gerentes de TI, arquitetos de soluções',
            ],
            [
              '**Segurança**',
              'Visibilidade, auditoria, controle e agilidade',
              'CISO, gerentes e analistas de segurança',
            ],
            [
              '**Operações**',
              'Operar e recuperar workloads no nível acordado',
              'Gerentes de operações e de suporte de TI',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Decore as seis perspectivas do CAF: **Negócios, Pessoas, Governança, Plataforma, Segurança e Operações**. "Princípios e padrões para implementar soluções e migrar workloads" é **Plataforma**.',
        },
      ],
      flow: {
        title: 'Fases da migração',
        w: 640,
        h: 270,
        nodes: [
          { id: 'on', l: 'On-premises', s: 'ambiente atual', k: 'building', x: 74, y: 135 },
          { id: 'a', l: 'Avaliação', s: 'caso de negócios', k: 'chart', x: 235, y: 135 },
          { id: 'm', l: 'Mobilização', s: 'descoberta e plano', k: 'gear', x: 395, y: 135 },
          { id: 'mm', l: 'Migração', s: 'e modernização', k: 'cloud', x: 556, y: 135 },
        ],
        links: [
          ['on', 'a'],
          ['a', 'm'],
          ['m', 'mm'],
        ],
        steps: [
          {
            t: 'Na **avaliação**, o Migration Evaluator ajuda a montar o caso de negócios com custos projetados.',
            on: ['on', 'a'],
            go: [['on', 'a', 'avalia']],
          },
          {
            t: 'Na **mobilização**, descobre o inventário (Application Discovery Service) e centraliza no Migration Hub.',
            on: ['a', 'm'],
            go: [['a', 'm', 'planeja']],
          },
          {
            t: 'Na **migração e modernização**, os dados e aplicações vão para a AWS.',
            on: ['m', 'mm'],
            go: [['m', 'mm', 'migra']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Em que fase?',
        buckets: ['Avaliação', 'Mobilização', 'Migração e modernização'],
        items: [
          ['Criar o caso de negócios', 0],
          ['Migration Evaluator', 0],
          ['Descobrir o inventário de servidores', 1],
          ['AWS Application Discovery Service', 1],
          ['Mover aplicações com o Application Migration Service', 2],
          ['Migrar bancos de dados com o DMS', 2],
        ],
      },
      check: [
        {
          q: 'Qual perspectiva do AWS CAF inclui princípios e padrões para implementar soluções na nuvem e migrar workloads?',
          o: ['Plataforma', 'Pessoas', 'Governança', 'Operações'],
          a: 0,
          e: '**Plataforma** trata de princípios, padrões e modelos de arquitetura.',
        },
        {
          q: 'Em qual fase se cria o caso de negócios para a migração?',
          o: ['Avaliação', 'Mobilização', 'Migração e modernização', 'Otimização'],
          a: 0,
          e: 'A **avaliação** cria o caso de negócios.',
        },
      ],
      terms: [
        ['AWS CAF', 'Framework com boas práticas e seis perspectivas para preparar a migração.'],
        ['Avaliação', 'Fase que cria o caso de negócios e avalia a prontidão.'],
        ['Mobilização', 'Fase de descoberta e planejamento.'],
        ['Migração e modernização', 'Fase de execução do plano.'],
      ],
    },
    {
      id: 'l2',
      title: 'Sete estratégias de migração',
      goal: 'Reconhecer cada uma das sete estratégias e quando usá-la.',
      blocks: [
        'A escolha depende da complexidade das aplicações, das metas de negócio, dos prazos e dos recursos. Muitas organizações combinam estratégias.',
        {
          t: 'table',
          head: ['Estratégia', 'Também chamada', 'Resumo'],
          rows: [
            [
              '**Realocar**',
              'Relocate',
              'Mudar o local de hospedagem para a nuvem, quando já são VMs ou contêineres',
            ],
            [
              '**Redefinir a hospedagem**',
              'Rehost, **lift-and-shift**',
              'Mover as aplicações **sem alterações**. Comum em grandes migrações legadas que precisam escalar rápido',
            ],
            [
              '**Redefinir a plataforma**',
              'Replatform, lift, tinker and shift',
              'Fazer **algumas otimizações** na nuvem sem mudar a arquitetura central',
            ],
            [
              '**Refatorar**',
              'Re-architecting',
              'Reimaginar a arquitetura com recursos **nativos da nuvem**, por necessidade de escala, atributos ou desempenho',
            ],
            [
              '**Recomprar**',
              'Repurchase',
              'Trocar licença tradicional por **SaaS**, como migrar um CRM para um software de vendas em SaaS',
            ],
            ['**Reter**', 'Retain', 'Manter aplicações essenciais no ambiente de origem'],
            ['**Retirar**', 'Retire', 'Desativar aplicações que não são mais necessárias'],
          ],
        },
        {
          t: 'exam',
          x: '"Sem alterações, rápido" é **rehost / lift-and-shift**. "Trocar por SaaS" é **recomprar**. "Reescrever com recursos nativos da nuvem" é **refatorar**. "Desligar o que não se usa" é **retirar**.',
        },
      ],
      flow: {
        title: 'Do menor ao maior esforço de mudança',
        w: 640,
        h: 270,
        nodes: [
          { id: 'app', l: 'Aplicação', s: 'on-premises', k: 'server', x: 74, y: 135 },
          { id: 'rh', l: 'Rehost', s: 'sem alterações', k: 'box', x: 300, y: 50 },
          { id: 'rp', l: 'Replatform', s: 'otimiza um pouco', k: 'gear', x: 300, y: 135 },
          { id: 'rf', l: 'Refactor', s: 'nativo da nuvem', k: 'cloud', x: 300, y: 220 },
          { id: 'rb', l: 'Repurchase', s: 'vira SaaS', k: 'tag', x: 540, y: 50 },
          { id: 'rt', l: 'Retain / Retire', s: 'manter ou desligar', k: 'lock', x: 540, y: 200 },
        ],
        links: [
          ['app', 'rh'],
          ['app', 'rp'],
          ['app', 'rf'],
          ['app', 'rb'],
          ['app', 'rt'],
        ],
        steps: [
          {
            t: '**Rehost**: move como está, o caminho mais rápido.',
            on: ['app', 'rh'],
            go: [['app', 'rh', 'lift-and-shift']],
          },
          {
            t: '**Replatform**: pequenos ajustes, como um banco gerenciado.',
            on: ['app', 'rp'],
            go: [['app', 'rp', 'otimiza']],
          },
          {
            t: '**Refactor**: reescreve com recursos nativos da nuvem.',
            on: ['app', 'rf'],
            go: [['app', 'rf', 'reprojeta']],
          },
          {
            t: '**Repurchase**, **Retain** e **Retire**: trocar por SaaS, manter ou desligar.',
            on: ['app', 'rb', 'rt'],
            go: [
              ['app', 'rb', 'SaaS'],
              ['app', 'rt', 'fica/sai'],
            ],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Estratégia e descrição',
        pairs: [
          ['Rehost', 'Mover sem alterações (lift-and-shift)'],
          ['Replatform', 'Otimizações sem mudar a arquitetura'],
          ['Refactor', 'Reprojetar com recursos nativos da nuvem'],
          ['Repurchase', 'Trocar por um modelo SaaS'],
          ['Retain', 'Manter no ambiente de origem'],
          ['Retire', 'Remover aplicações desnecessárias'],
          ['Relocate', 'Mudar a hospedagem de VMs e contêineres'],
        ],
      },
      check: [
        {
          q: 'Uma empresa precisa migrar centenas de aplicações legadas rapidamente, sem alterá-las. Qual estratégia?',
          o: ['Redefinir a hospedagem (rehost)', 'Refatorar', 'Recomprar', 'Retirar'],
          a: 0,
          e: '**Rehost** é o lift-and-shift.',
        },
        {
          q: 'A empresa troca o sistema de CRM por um software de vendas em SaaS. Qual estratégia?',
          o: ['Recomprar', 'Reter', 'Realocar', 'Redefinir a plataforma'],
          a: 0,
          e: 'Trocar licença por SaaS é **recomprar**.',
        },
      ],
      terms: [
        ['Lift-and-shift', 'Rehost: mover sem alterações.'],
        ['Refatorar', 'Reprojetar a aplicação para recursos nativos da nuvem.'],
        ['Recomprar', 'Passar para SaaS.'],
        ['Reter / Retirar', 'Manter onde está / desativar.'],
      ],
    },
    {
      id: 'l3',
      title: 'Ferramentas de migração e migração de bancos',
      goal: 'Associar cada ferramenta à fase certa e entender o DMS e o SCT.',
      blocks: [
        {
          t: 'table',
          head: ['Ferramenta', 'Fase', 'Função'],
          rows: [
            [
              '**Migration Evaluator**',
              'Avaliação',
              'Caso de negócios baseado em dados, com custos projetados e reutilização de licenças',
            ],
            [
              '**Application Discovery Service**',
              'Mobilização',
              'Descobre o **inventário e as conexões** dos servidores on-premises',
            ],
            [
              '**AWS Migration Hub**',
              'Mobilização e migração',
              'Hub central para descobrir, planejar e **acompanhar** a migração; **sem custo**',
            ],
            [
              '**Application Migration Service**',
              'Migração',
              'Move e melhora aplicações de qualquer infraestrutura de origem com SO compatível, mantendo as operações durante a replicação',
            ],
            [
              '**Parceiros com competência em migração**',
              'Todas',
              'Ajuda especializada do programa de parceiros da AWS',
            ],
          ],
        },
        '### Migração de bancos de dados',
        {
          t: 'ul',
          items: [
            '**AWS DMS**: migra bancos de forma rápida e segura, com **alta disponibilidade e baixo tempo de inatividade**, e replica dados continuamente. Suporta migrações **homogêneas** e **heterogêneas**.',
            '**AWS SCT** (Schema Conversion Tool): converte **esquemas e objetos de código** (procedimentos, visões, funções) entre mecanismos diferentes, com estimativa de esforço.',
          ],
        },
        {
          t: 'exam',
          x: 'Origem e destino de **mecanismos diferentes** (por exemplo Oracle para PostgreSQL): **SCT** converte o esquema e o **DMS** migra os dados.',
        },
      ],
      flow: {
        title: 'Migração heterogênea de banco',
        w: 640,
        h: 270,
        nodes: [
          { id: 'src', l: 'Banco comercial', s: 'on-premises', k: 'db', x: 74, y: 135 },
          { id: 'sct', l: 'AWS SCT', s: 'converte o esquema', k: 'gear', x: 260, y: 60 },
          { id: 'dms', l: 'AWS DMS', s: 'migra e replica dados', k: 'plug', x: 330, y: 200 },
          { id: 'dst', l: 'Aurora / RDS', s: 'código aberto', k: 'db', x: 566, y: 135 },
        ],
        links: [
          ['src', 'sct'],
          ['sct', 'dst'],
          ['src', 'dms'],
          ['dms', 'dst'],
        ],
        steps: [
          { t: 'O banco comercial de origem tem objetos de código próprios.', on: ['src'] },
          {
            t: 'O **SCT** converte esquema e objetos para o mecanismo de destino.',
            on: ['src', 'sct', 'dst'],
            go: [
              ['src', 'sct', 'esquema'],
              ['sct', 'dst', 'convertido'],
            ],
          },
          {
            t: 'O **DMS** migra e replica os dados com o mínimo de indisponibilidade.',
            on: ['src', 'dms', 'dst'],
            go: [
              ['src', 'dms', 'dados'],
              ['dms', 'dst', 'replicação'],
            ],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Ferramenta e fase',
        buckets: ['Avaliação', 'Mobilização', 'Migração'],
        items: [
          ['Migration Evaluator', 0],
          ['Application Discovery Service', 1],
          ['AWS Migration Hub', 1],
          ['Application Migration Service', 2],
          ['AWS DMS', 2],
          ['Criar o caso de negócios com custos projetados', 0],
        ],
      },
      check: [
        {
          q: 'Um cliente começa a migração e não sabe montar o caso de negócios. Qual serviço ajuda?',
          o: ['Migration Evaluator', 'AWS DataSync', 'AWS DMS', 'AWS Backup'],
          a: 0,
          e: 'O **Migration Evaluator** apoia a fase de avaliação.',
        },
        {
          q: 'Uma empresa quer trocar um banco comercial por um de código aberto e converter todos os objetos. Qual serviço converte esquemas e objetos de código?',
          o: ['AWS SCT', 'AWS DMS', 'AWS Backup', 'Amazon Macie'],
          a: 0,
          e: 'O **SCT** converte esquemas e objetos.',
        },
        {
          q: 'Qual ferramenta centraliza a visão e o acompanhamento de todas as tarefas de migração?',
          o: ['AWS Migration Hub', 'Amazon CloudWatch', 'AWS Config', 'AWS Health'],
          a: 0,
          e: 'O **Migration Hub** é o ponto único de acompanhamento.',
        },
      ],
      terms: [
        ['Migration Evaluator', 'Caso de negócios baseado em dados.'],
        ['Application Discovery Service', 'Descobre inventário e conexões on-premises.'],
        ['AWS Migration Hub', 'Hub central e gratuito para acompanhar a migração.'],
        ['AWS DMS', 'Database Migration Service.'],
        ['AWS SCT', 'Schema Conversion Tool.'],
      ],
    },
    {
      id: 'l4',
      title: 'Transferência de dados on-line e off-line',
      goal: 'Escolher o serviço certo para mover dados para a AWS.',
      blocks: [
        'Ao mover dados, considere **segurança**, **validação** (chegou inteiro), **agendamento** e **largura de banda**.',
        {
          t: 'table',
          head: ['Serviço', 'Tipo', 'Quando usar'],
          rows: [
            [
              '**AWS DataSync**',
              'On-line',
              'Automatiza e acelera a cópia de grandes volumes entre armazenamento on-premises e AWS (como S3), com controle de banda, **agendamento**, filtros e relatórios',
            ],
            [
              '**AWS Transfer Family**',
              'On-line',
              'Transferência de arquivos totalmente gerenciada para o S3 por protocolos como **FTP, SFTP e FTPS**',
            ],
            [
              '**AWS Direct Connect**',
              'On-line',
              'Conexão **privada dedicada**, rápida, confiável e segura, que também serve para mover dados',
            ],
            [
              '**AWS Snowball Edge**',
              '**Off-line**',
              'Dispositivo físico (Storage Optimized) para vários petabytes quando a banda é limitada, o local é remoto ou o volume é grande demais para a internet',
            ],
          ],
        },
        {
          t: 'warn',
          x: 'Atualização: a AWS descontinuou o **Snowcone** (2024) e o **Snowmobile**, e o **Snowball Edge** passou a atender só clientes existentes (nov/2025). O material do curso ainda cita esses dispositivos e a prova pode cobrar o conceito (transferência física offline), então estude a ideia. Confirme no guia oficial do exame o que ainda é cobrado.',
        },
        {
          t: 'exam',
          x: 'Sem internet boa ou petabytes de dados: **Snowball Edge**. Agendar e automatizar cópias on-premises para o S3: **DataSync**. Parceiros que usam **SFTP**: **Transfer Family**.',
        },
      ],
      flow: {
        title: 'On-line ou off-line?',
        w: 640,
        h: 270,
        nodes: [
          { id: 'dc', l: 'Dados locais', s: 'TB ou PB', k: 'building', x: 74, y: 135 },
          { id: 'ds', l: 'DataSync', s: 'on-line agendado', k: 'plug', x: 290, y: 55 },
          { id: 'dx', l: 'Direct Connect', s: 'link dedicado', k: 'router', x: 290, y: 135 },
          { id: 'sn', l: 'Snowball Edge', s: 'dispositivo físico', k: 'box', x: 290, y: 215 },
          { id: 's3', l: 'Amazon S3', s: 'destino na AWS', k: 'bucket', x: 560, y: 135 },
        ],
        links: [
          ['dc', 'ds'],
          ['dc', 'dx'],
          ['dc', 'sn'],
          ['ds', 's3'],
          ['dx', 's3'],
          ['sn', 's3'],
        ],
        steps: [
          {
            t: 'Boa banda e quer automatizar: **DataSync** envia pela rede, com agendamento e relatórios.',
            on: ['dc', 'ds', 's3'],
            go: [
              ['dc', 'ds', 'agendado'],
              ['ds', 's3', 'on-line'],
            ],
          },
          {
            t: 'Quer um canal privado e estável: **Direct Connect**.',
            on: ['dc', 'dx', 's3'],
            go: [
              ['dc', 'dx', 'privado'],
              ['dx', 's3', 'on-line'],
            ],
          },
          {
            t: 'Sem internet ou volume enorme: o **Snowball Edge** é carregado e **enviado fisicamente** à AWS.',
            on: ['dc', 'sn', 's3'],
            go: [
              ['dc', 'sn', 'cópia local'],
              ['sn', 's3', 'envio físico'],
            ],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Qual serviço de transferência?',
        buckets: ['DataSync', 'Transfer Family', 'Direct Connect', 'Snowball Edge'],
        items: [
          ['Agendar migrações fora do horário de pico com relatórios de tarefas', 0],
          ['Receber arquivos de parceiros por SFTP no S3', 1],
          ['Conexão privada dedicada para a VPC', 2],
          ['Local remoto sem internet com petabytes', 3],
          ['Controle de uso de largura de banda', 0],
          ['Protocolos FTP, SFTP e FTPS', 1],
        ],
      },
      check: [
        {
          q: 'Uma empresa de saúde migra grandes volumes para o S3 e quer automatizar, agendar para horários fora de pico e acompanhar relatórios de tarefas. Qual serviço?',
          o: ['AWS DataSync', 'AWS Snowball Edge', 'AWS Transfer Family', 'AWS Direct Connect'],
          a: 0,
          e: 'O **DataSync** agenda e reporta transferências.',
        },
        {
          q: 'Qual solução move petabytes de dados quando não há conexão de internet adequada?',
          o: ['AWS Snowball Edge', 'AWS DataSync', 'Amazon CloudFront', 'AWS Transfer Family'],
          a: 0,
          e: 'O **Snowball Edge** é a transferência off-line.',
        },
      ],
      terms: [
        ['AWS DataSync', 'Automatiza e acelera a transferência on-line de dados.'],
        ['AWS Transfer Family', 'Transferência de arquivos gerenciada por FTP, SFTP e FTPS.'],
        ['AWS Direct Connect', 'Conexão privada dedicada com a AWS.'],
        ['AWS Snowball Edge', 'Dispositivo físico para migrar dados off-line.'],
      ],
    },
  ],
};
