// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m7: Module = {
  id: 'm7',
  n: 7,
  domain: 3,
  title: 'Bancos de dados',
  sub: 'RDS, Aurora, DynamoDB, ElastiCache, DocumentDB, AWS Backup e Neptune',
  blurb:
    'Não existe um banco para tudo: escolha o serviço pelo tipo de dado e pelo padrão de acesso.',
  lessons: [
    {
      id: 'l1',
      title: 'Bancos de dados e responsabilidade compartilhada',
      goal: 'Descrever como o modelo de responsabilidade compartilhada se aplica aos serviços de banco de dados.',
      blocks: [
        'A AWS oferece bancos **relacionais**, **não relacionais**, **caches em memória** e serviços para casos específicos, como documentos e grafos. A pergunta de partida é: qual banco atende ao meu negócio, em vez de forçar os dados a caber em um banco só.',
        '### Três categorias de gerenciamento',
        {
          t: 'table',
          head: ['Categoria', 'O que a AWS faz', 'O que o cliente faz', 'Exemplo'],
          rows: [
            [
              '**Totalmente gerenciado**',
              'Quase tudo: provisionamento, scaling, patches, backups, desempenho, monitoramento',
              'Projetar as estruturas de dados e controlar o acesso',
              'DynamoDB',
            ],
            [
              '**Gerenciado**',
              'Tarefas de rotina: backups, patches, hardware',
              'Configuração do banco, otimização de consultas, ajuste de desempenho',
              'RDS',
            ],
            [
              '**Não gerenciado**',
              'Apenas a infraestrutura base do EC2',
              'Instalação, patches, segurança, backups, alta disponibilidade, desempenho',
              'MySQL instalado em uma instância EC2',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Quanto mais gerenciado o serviço, **menor** a responsabilidade do cliente. Banco instalado por você no EC2 é **não gerenciado**: a maior parte do trabalho é sua.',
        },
      ],
      flow: {
        title: 'Quanto você cuida em cada opção',
        w: 640,
        h: 270,
        nodes: [
          { id: 'c', l: 'Você', s: 'cliente', k: 'user', x: 74, y: 135 },
          { id: 'd', l: 'DynamoDB', s: 'totalmente gerenciado', k: 'db', x: 250, y: 55 },
          { id: 'r', l: 'RDS', s: 'gerenciado', k: 'db', x: 250, y: 135 },
          { id: 'e', l: 'MySQL no EC2', s: 'não gerenciado', k: 'ec2', x: 250, y: 215 },
          { id: 'a', l: 'AWS', s: 'provedor', k: 'cloud', x: 566, y: 135 },
        ],
        links: [
          ['c', 'd'],
          ['c', 'r'],
          ['c', 'e'],
          ['d', 'a'],
          ['r', 'a'],
          ['e', 'a'],
        ],
        steps: [
          {
            t: 'No **DynamoDB** você só desenha os dados e controla o acesso. A AWS cuida do resto.',
            on: ['d', 'a'],
            go: [['c', 'd', 'dados + acesso']],
          },
          {
            t: 'No **RDS** a AWS faz backup e patch. Você ajusta configuração e consultas.',
            on: ['r', 'a'],
            go: [['c', 'r', 'configuração']],
          },
          {
            t: 'No **EC2** você instala, atualiza, protege e faz o backup de tudo.',
            on: ['e', 'c'],
            go: [['c', 'e', 'tudo seu']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Quem cuida do quê?',
        buckets: ['Cliente', 'AWS'],
        items: [
          ['Projetar as estruturas de dados no DynamoDB', 0],
          ['Aplicar patches no RDS', 1],
          ['Instalar o MySQL em uma instância EC2', 0],
          ['Provisionar o hardware do RDS', 1],
          ['Otimizar consultas no RDS', 0],
          ['Backups automáticos do DynamoDB', 1],
        ],
      },
      check: [
        {
          q: 'Uma empresa instala o MySQL em uma instância EC2. Em qual categoria esse banco está?',
          o: ['Não gerenciado', 'Gerenciado', 'Totalmente gerenciado', 'Serverless'],
          a: 0,
          e: 'Quando você instala e administra o banco, ele é **não gerenciado** e a responsabilidade é quase toda sua.',
        },
        {
          q: 'Qual serviço exige do cliente apenas o projeto dos dados e o controle de acesso?',
          o: ['Amazon DynamoDB', 'MySQL em EC2', 'Um banco instalado on-premises', 'Amazon EBS'],
          a: 0,
          e: 'O DynamoDB é **totalmente gerenciado**.',
        },
      ],
      terms: [
        [
          'Totalmente gerenciado',
          'A AWS faz quase todas as tarefas operacionais. O cliente projeta os dados e controla o acesso.',
        ],
        [
          'Gerenciado',
          'A AWS cuida de backups, patches e hardware. O cliente cuida de configuração e consultas.',
        ],
        [
          'Não gerenciado',
          'O cliente instala e administra tudo, como um banco em uma instância EC2.',
        ],
      ],
    },
    {
      id: 'l2',
      title: 'Bancos relacionais: RDS e Aurora',
      goal: 'Explicar o que o RDS gerencia e quando usar Aurora.',
      blocks: [
        'Bancos **relacionais** guardam dados em tabelas ligadas entre si e usam **SQL**. São ótimos para dados estruturados e consistentes, como o inventário de um restaurante (ID, produto, tamanho, preço).',
        '### Amazon RDS',
        'O **Amazon RDS** é um serviço relacional **gerenciado**: cuida de backups, patches e provisionamento de hardware. Suporta Aurora, MySQL, PostgreSQL, Microsoft SQL Server, MariaDB e Oracle Database, o que facilita migrar bancos existentes.',
        {
          t: 'ul',
          items: [
            '**Multi-AZ**: replica os dados para uma instância em espera em outra AZ e faz **failover automático**.',
            '**Réplicas de leitura**: descarregam o tráfego de leitura da instância primária.',
            '**Backups automáticos** e **snapshots** manuais (recuperação pontual ou arquivamento).',
            '**Segurança**: isolamento de rede (VPC), criptografia em repouso e em trânsito.',
            'Pague pelo que usa e sem custo inicial de hardware.',
          ],
        },
        '### Amazon Aurora',
        'O **Aurora** é um banco relacional gerenciado, compatível com **MySQL e PostgreSQL**, projetado para reduzir operações de E/S desnecessárias.',
        {
          t: 'ul',
          items: [
            'Até **5 vezes** o throughput do MySQL padrão e **3 vezes** o do PostgreSQL.',
            'Armazenamento cresce sozinho de **10 GB a 128 TB**.',
            '**Seis cópias** dos dados em **três AZs**, disponibilidade de **99,99%**.',
            'Backup contínuo no S3 com recuperação pontual.',
            'Casos de uso: jogos, mídia e conteúdo, analytics em tempo real.',
          ],
        },
        {
          t: 'exam',
          x: '"Banco relacional gerenciado, compatível com MySQL/PostgreSQL, com alto desempenho e 6 cópias em 3 AZs" é **Aurora**. "Alta disponibilidade com instância em espera" no RDS é **Multi-AZ**.',
        },
      ],
      flow: {
        title: 'RDS Multi-AZ com failover',
        w: 640,
        h: 270,
        groups: [
          { l: 'AZ A', x: 150, y: 20, w: 200, h: 230 },
          { l: 'AZ B', x: 380, y: 20, w: 200, h: 230 },
        ],
        nodes: [
          { id: 'app', l: 'Aplicação', s: 'cliente do banco', k: 'laptop', x: 62, y: 135 },
          { id: 'p', l: 'Primária', s: 'RDS', k: 'db', x: 250, y: 130 },
          { id: 's', l: 'Em espera', s: 'RDS standby', k: 'db', x: 480, y: 130 },
        ],
        links: [
          ['app', 'p'],
          ['p', 's'],
          ['app', 's'],
        ],
        steps: [
          {
            t: 'A aplicação lê e grava na instância **primária**.',
            on: ['app', 'p'],
            go: [['app', 'p', 'SQL']],
            grp: [0],
          },
          {
            t: 'Cada gravação é **replicada** para a instância em espera, em outra AZ.',
            on: ['p', 's'],
            go: [['p', 's', 'replicação']],
            grp: [0, 1],
          },
          { t: 'A AZ A falha.', on: ['p'], bad: ['p'], grp: [0] },
          {
            t: 'O RDS faz **failover automático**: a instância em espera assume.',
            on: ['app', 's'],
            go: [['app', 's', 'failover']],
            grp: [1],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'RDS ou Aurora?',
        buckets: ['Amazon RDS', 'Amazon Aurora'],
        items: [
          ['Oferece Oracle e Microsoft SQL Server', 0],
          ['Seis cópias dos dados em três AZs', 1],
          ['Instância em espera com Multi-AZ', 0],
          ['Até 5x o throughput do MySQL padrão', 1],
          ['Armazenamento cresce de 10 GB a 128 TB', 1],
          ['Compatível com MariaDB', 0],
        ],
      },
      check: [
        {
          q: 'Qual recurso do RDS mantém uma instância em espera em outra AZ e faz failover automático?',
          o: ['Implantação Multi-AZ', 'Réplica de leitura', 'Snapshot manual', 'Instance store'],
          a: 0,
          e: '**Multi-AZ** é para disponibilidade. Réplica de leitura é para desempenho de leitura.',
        },
        {
          q: 'Qual serviço relacional é compatível com MySQL e PostgreSQL e replica dados em três AZs com seis cópias?',
          o: ['Amazon Aurora', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon Neptune'],
          a: 0,
          e: 'O **Aurora** replica em 3 AZs com 6 cópias.',
        },
        {
          q: 'Quais mecanismos o Amazon RDS suporta?',
          o: [
            'MySQL, PostgreSQL, MariaDB, Oracle e SQL Server',
            'Somente MySQL',
            'Somente bancos NoSQL',
            'MongoDB e Redis',
          ],
          a: 0,
          e: 'O RDS suporta vários mecanismos relacionais, inclusive o Aurora.',
        },
      ],
      terms: [
        ['Amazon RDS', 'Serviço de banco relacional gerenciado, com vários mecanismos.'],
        ['Multi-AZ', 'Instância em espera em outra AZ com failover automático.'],
        ['Réplica de leitura', 'Cópia que atende às leituras e alivia a instância primária.'],
        [
          'Amazon Aurora',
          'Banco relacional gerenciado compatível com MySQL e PostgreSQL, com alto desempenho.',
        ],
        ['AWS DMS', 'Database Migration Service: migra bancos mantendo o de origem operacional.'],
      ],
    },
    {
      id: 'l3',
      title: 'Bancos NoSQL: Amazon DynamoDB',
      goal: 'Reconhecer quando um banco chave-valor é a melhor escolha.',
      blocks: [
        'Bancos **NoSQL** (não relacionais) organizam os dados em **pares chave-valor**: cada item tem uma chave única e atributos. Nem todo item precisa ter os mesmos atributos, e você pode adicionar ou remover atributos a qualquer momento (**esquema flexível**).',
        {
          t: 'table',
          head: ['Chave', 'Atributos'],
          rows: [
            [
              '1',
              'Nome: João Silva · Endereço: Qualquer Rua, 123 · Bebida favorita: café com leite',
            ],
            [
              '2',
              'Nome: Maria das Graças · Endereço: Rua Principal, 100 · Aniversário: 5 de julho',
            ],
          ],
        },
        'O **Amazon DynamoDB** é NoSQL **totalmente gerenciado**, com desempenho rápido e previsível para dados de documentos e chave-valor.',
        {
          t: 'ul',
          items: [
            'Escala o throughput **automaticamente**, sem limite prático de tamanho de tabela.',
            'Respostas em **milissegundos de um dígito**, em qualquer escala.',
            'Disponibilidade de **99,999%**, dados replicados em três instalações por Região, com cópias em outras Regiões (tabelas globais).',
            'Criptografia e segurança integradas.',
            'Casos de uso: jogos, serviços financeiros e apps móveis com usuários no mundo todo.',
          ],
        },
        {
          t: 'exam',
          x: '"Esquema flexível, latência de milissegundos, escala automática, totalmente gerenciado" é **DynamoDB**.',
        },
      ],
      flow: {
        title: 'Item chave-valor no DynamoDB',
        w: 640,
        h: 270,
        nodes: [
          { id: 'app', l: 'Aplicação', s: 'jogo ou app móvel', k: 'user', x: 74, y: 135 },
          { id: 'ddb', l: 'DynamoDB', s: 'tabela', k: 'db', x: 320, y: 135 },
          { id: 'it', l: 'Item', s: 'chave + atributos', k: 'doc', x: 566, y: 70 },
          { id: 'srv', l: 'Servidores', s: 'SSD e réplicas', k: 'server', x: 566, y: 200 },
        ],
        links: [
          ['app', 'ddb'],
          ['ddb', 'it'],
          ['ddb', 'srv'],
        ],
        steps: [
          {
            t: 'A aplicação envia uma consulta pela **chave** do item.',
            on: ['app', 'ddb'],
            go: [['app', 'ddb', 'chave']],
          },
          {
            t: 'O DynamoDB devolve o item com seus **atributos** em milissegundos.',
            on: ['ddb', 'it'],
            go: [['ddb', 'it', 'item']],
          },
          {
            t: 'Por trás, os dados ficam distribuídos e replicados em vários servidores.',
            on: ['ddb', 'srv'],
            go: [['ddb', 'srv', 'replicação']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Relacional ou NoSQL?',
        buckets: ['Relacional (RDS)', 'NoSQL (DynamoDB)'],
        items: [
          ['Tabelas ligadas e consultas SQL', 0],
          ['Pares chave-valor com esquema flexível', 1],
          ['Tempo de resposta em milissegundos de um dígito em qualquer escala', 1],
          ['Inventário com colunas fixas', 0],
          ['Itens com atributos diferentes entre si', 1],
          ['Disponibilidade de 99,999% com tabelas globais', 1],
        ],
      },
      check: [
        {
          q: 'Que serviço oferece NoSQL totalmente gerenciado com latência de milissegundos de um dígito?',
          o: ['Amazon DynamoDB', 'Amazon RDS', 'Amazon Redshift', 'AWS Backup'],
          a: 0,
          e: 'O **DynamoDB** é NoSQL chave-valor e totalmente gerenciado.',
        },
        {
          q: 'Como os bancos NoSQL organizam os dados?',
          o: [
            'Em itens identificados por chaves únicas, com atributos flexíveis',
            'Somente em tabelas com colunas fixas',
            'Somente como arquivos em um bucket',
            'Em grafos de relacionamentos',
          ],
          a: 0,
          e: 'Itens chave-valor com **esquema flexível**.',
        },
      ],
      terms: [
        ['NoSQL', 'Banco não relacional, normalmente chave-valor, com esquema flexível.'],
        [
          'DynamoDB',
          'Banco NoSQL totalmente gerenciado com latência de milissegundos e escala automática.',
        ],
        ['Esquema flexível', 'Itens podem ter atributos diferentes e mudar a qualquer momento.'],
      ],
    },
    {
      id: 'l4',
      title: 'Cache em memória: Amazon ElastiCache',
      goal: 'Explicar como um cache reduz a carga do banco e acelera as respostas.',
      blocks: [
        'Um **cache em memória** guarda dados acessados com frequência na **RAM**, centenas ou milhares de vezes mais rápida que disco. A aplicação consulta o cache primeiro e só vai à fonte original se não achar. Resultado: menos carga no banco e respostas mais rápidas.',
        'O **Amazon ElastiCache** é o cache em memória **totalmente gerenciado**, compatível com **Redis, Valkey e Memcached**. Ele detecta e substitui nós com falha.',
        {
          t: 'ul',
          items: [
            'Casos de uso: dados de **sessão**, aceleração de consultas ao banco e **tabelas de classificação** de jogos.',
            '**Alta disponibilidade**: promove uma réplica a primária sem intervenção.',
            '**Multi-AZ**: primária e réplicas em AZs diferentes.',
            '**Criptografia** em repouso e em trânsito (TLS).',
            'Adicione ou remova nós conforme a demanda.',
          ],
        },
        {
          t: 'tip',
          x: 'Cache não substitui o banco. Ele fica **na frente** do banco para guardar o que é lido muitas vezes.',
        },
      ],
      flow: {
        title: 'Aplicação, cache e banco',
        w: 640,
        h: 270,
        nodes: [
          { id: 'app', l: 'Aplicação', s: 'consulta', k: 'laptop', x: 74, y: 135 },
          { id: 'c', l: 'ElastiCache', s: 'cache na RAM', k: 'box', x: 320, y: 70 },
          { id: 'db', l: 'Banco', s: 'fonte original', k: 'db', x: 320, y: 205 },
        ],
        links: [
          ['app', 'c'],
          ['app', 'db'],
          ['c', 'db'],
        ],
        steps: [
          {
            t: 'A aplicação pergunta primeiro ao **cache**.',
            on: ['app', 'c'],
            go: [['app', 'c', 'consulta']],
          },
          {
            t: '**Cache hit**: o dado está na RAM e a resposta volta em instantes.',
            on: ['c', 'app'],
            go: [['c', 'app', 'hit']],
          },
          {
            t: '**Cache miss**: a aplicação busca no banco.',
            on: ['app', 'db'],
            go: [['app', 'db', 'miss']],
          },
          {
            t: 'O resultado é guardado no cache para as próximas consultas.',
            on: ['db', 'c'],
            go: [['db', 'c', 'grava']],
          },
        ],
      },
      game: {
        t: 'order',
        title: 'Ordem de uma consulta com cache',
        items: [
          'A aplicação consulta o cache',
          'O dado não está no cache (miss)',
          'A aplicação busca no banco',
          'O resultado é guardado no cache',
          'Próximas consultas vêm da RAM',
        ],
      },
      check: [
        {
          q: 'Qual serviço oferece cache em memória gerenciado compatível com Redis, Valkey e Memcached?',
          o: ['Amazon ElastiCache', 'Amazon DynamoDB', 'Amazon Aurora', 'AWS Backup'],
          a: 0,
          e: 'O **ElastiCache** é o cache em memória gerenciado.',
        },
        {
          q: 'Qual o principal benefício de um cache em memória na frente do banco?',
          o: [
            'Reduzir a carga do banco e acelerar as respostas',
            'Fazer backup automático dos dados',
            'Armazenar grafos de relacionamento',
            'Migrar bancos para a nuvem',
          ],
          a: 0,
          e: 'Dados frequentes na RAM aliviam o banco primário.',
        },
      ],
      terms: [
        [
          'Cache em memória',
          'Camada de alta velocidade na RAM para dados acessados com frequência.',
        ],
        ['Amazon ElastiCache', 'Cache gerenciado para Redis, Valkey e Memcached.'],
        ['Cache hit / miss', 'Hit: o dado estava no cache. Miss: foi preciso buscar no banco.'],
      ],
    },
    {
      id: 'l5',
      title: 'Serviços adicionais: DocumentDB, AWS Backup e Neptune',
      goal: 'Associar cada serviço especializado ao seu caso de uso.',
      blocks: [
        'A AWS recomenda **bancos específicos para cargas específicas**. Três serviços completam o módulo.',
        {
          t: 'table',
          head: ['Serviço', 'Para quê', 'Destaques'],
          rows: [
            [
              '**Amazon DocumentDB**',
              'Dados semiestruturados, documentos tipo JSON com esquema dinâmico',
              'Compatível com **MongoDB**; armazenamento até 64 TB; até 15 réplicas de leitura. Uso: gestão de conteúdo, catálogos, perfis de usuário',
            ],
            [
              '**AWS Backup**',
              'Proteção de dados centralizada',
              'Um painel para backups de EBS, EFS, bancos e on-premises; agendamento, criptografia, cópia entre Regiões e relatórios de conformidade',
            ],
            [
              '**Amazon Neptune**',
              'Banco de **grafos** para dados altamente conectados',
              'Bilhões de relacionamentos em milissegundos; uso: redes sociais, detecção de fraudes, recomendações',
            ],
          ],
        },
        {
          t: 'exam',
          x: '**MongoDB** aponta para DocumentDB. **Relacionamentos complexos / grafos / fraude** aponta para Neptune. **Backup centralizado em vários serviços** aponta para AWS Backup.',
        },
      ],
      flow: {
        title: 'Escolhendo o serviço especializado',
        w: 640,
        h: 270,
        nodes: [
          { id: 'n', l: 'Sua necessidade', s: 'dado e acesso', k: 'brain', x: 74, y: 135 },
          { id: 'doc', l: 'DocumentDB', s: 'documentos JSON', k: 'doc', x: 330, y: 55 },
          { id: 'bk', l: 'AWS Backup', s: 'proteção central', k: 'shield', x: 330, y: 135 },
          { id: 'nep', l: 'Neptune', s: 'grafos', k: 'globe', x: 330, y: 215 },
          { id: 'r', l: 'Caso de uso', s: 'resultado', k: 'chart', x: 566, y: 135 },
        ],
        links: [
          ['n', 'doc'],
          ['n', 'bk'],
          ['n', 'nep'],
          ['doc', 'r'],
          ['bk', 'r'],
          ['nep', 'r'],
        ],
        steps: [
          {
            t: 'Catálogo e perfis em **JSON** com esquema que muda: **DocumentDB**.',
            on: ['n', 'doc', 'r'],
            go: [['n', 'doc', 'documentos']],
          },
          {
            t: 'Várias estratégias de backup para unificar: **AWS Backup**.',
            on: ['n', 'bk', 'r'],
            go: [['n', 'bk', 'backups']],
          },
          {
            t: 'Conexões entre pessoas, fraude e recomendação: **Neptune**.',
            on: ['n', 'nep', 'r'],
            go: [['n', 'nep', 'relações']],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Combine o serviço com a necessidade',
        pairs: [
          ['Amazon DocumentDB', 'Compatível com MongoDB'],
          ['AWS Backup', 'Painel único de backups'],
          ['Amazon Neptune', 'Banco de grafos'],
          ['Amazon ElastiCache', 'Cache em memória'],
          ['Amazon DynamoDB', 'NoSQL chave-valor'],
          ['Amazon Aurora', 'Relacional com 6 cópias em 3 AZs'],
        ],
      },
      check: [
        {
          q: 'Qual problema o AWS Backup resolve?',
          o: [
            'Abordagens de backup fragmentadas em diferentes serviços',
            'Conectividade lenta entre Regiões',
            'Alto custo de instâncias sob demanda',
            'Criação de modelos de machine learning',
          ],
          a: 0,
          e: 'Ele centraliza e automatiza os backups.',
        },
        {
          q: 'Qual é o principal atributo do Amazon DocumentDB?',
          o: [
            'Compatibilidade com MongoDB',
            'Compatibilidade com Amazon S3',
            'Integração nativa com Lambda',
            'Hospedagem de instâncias EC2',
          ],
          a: 0,
          e: 'DocumentDB é compatível com as APIs e ferramentas do **MongoDB**.',
        },
        {
          q: 'Qual é a vantagem do Amazon Neptune?',
          o: [
            'Consultas de baixa latência em dados altamente conectados',
            'Menor custo para armazenamento simples',
            'Tradução de SQL para grafos',
            'Processamento de linguagem natural',
          ],
          a: 0,
          e: 'Neptune é um banco de **grafos** para relacionamentos complexos.',
        },
      ],
      terms: [
        ['Amazon DocumentDB', 'Banco de documentos JSON compatível com MongoDB.'],
        [
          'AWS Backup',
          'Serviço que centraliza e automatiza backups em vários serviços e on-premises.',
        ],
        ['Amazon Neptune', 'Banco de grafos para dados altamente conectados.'],
        ['Banco de grafos', 'Modelo que guarda entidades e as relações entre elas.'],
      ],
    },
  ],
};
