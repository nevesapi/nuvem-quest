// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m8: Module = {
  id: 'm8',
  n: 8,
  domain: 3,
  title: 'IA/ML e analytics',
  sub: 'Pilha de IA/ML, SageMaker, IA generativa, Bedrock, Amazon Q e pipelines de dados',
  blurb:
    'Três níveis de IA/ML, IA generativa e o caminho dos dados: ingerir, guardar, processar e analisar.',
  lessons: [
    {
      id: 'l1',
      title: 'IA, machine learning e a pilha da AWS',
      goal: 'Definir IA e ML e identificar os três níveis da pilha de IA/ML da AWS.',
      blocks: [
        '**Inteligência artificial (IA)** é o campo amplo de criar sistemas capazes de tarefas semelhantes às humanas. **Machine learning (ML)** é um tipo de IA: treina máquinas a realizar tarefas complexas **sem instruções explícitas**, encontrando padrões ocultos em grandes volumes de dados históricos. O resultado do treinamento é um **modelo de ML**, que depois faz previsões ou decisões sobre dados novos.',
        '### Casos de uso comuns de ML',
        {
          t: 'ul',
          items: [
            '**Prever tendências**, como o preço futuro de ações.',
            '**Tomar decisões**, como encaminhar o chamador ao departamento certo.',
            '**Detectar anomalias**, como fraudes bancárias.',
            'Recomendações de produtos, como no comércio eletrônico da Amazon.com.',
          ],
        },
        '### Os três níveis da pilha de IA/ML da AWS',
        {
          t: 'table',
          head: ['Nível', 'O que é', 'Exemplo'],
          rows: [
            [
              '**1. Serviços de IA**',
              'Modelos **pré-criados** e já treinados para funções específicas, prontos para uso',
              'Comprehend, Polly, Lex, Rekognition',
            ],
            [
              '**2. Serviços de ML**',
              'Você **cria, treina e implanta** seus modelos com infraestrutura totalmente gerenciada',
              'Amazon SageMaker AI',
            ],
            [
              '**3. Frameworks e infraestrutura**',
              'Controle **total**, com chips específicos e frameworks populares',
              'PyTorch, TensorFlow, Apache MXNet, EC2 otimizado para ML',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Do nível 1 ao 3 aumentam o **controle e a habilidade exigida**, e diminui a facilidade. Pergunta com "pronto para uso, sem treinar modelo" é **nível 1**.',
        },
      ],
      flow: {
        title: 'A pilha de IA/ML: do pronto ao personalizado',
        w: 640,
        h: 270,
        nodes: [
          { id: 'u', l: 'Sua necessidade', s: 'negócio', k: 'user', x: 74, y: 135 },
          { id: 'n1', l: 'Nível 1', s: 'serviços de IA', k: 'brain', x: 280, y: 55 },
          { id: 'n2', l: 'Nível 2', s: 'SageMaker AI', k: 'gear', x: 280, y: 135 },
          { id: 'n3', l: 'Nível 3', s: 'frameworks + infra', k: 'server', x: 280, y: 215 },
          { id: 'm', l: 'Modelo pronto', s: 'previsões', k: 'chart', x: 540, y: 135 },
        ],
        links: [
          ['u', 'n1'],
          ['u', 'n2'],
          ['u', 'n3'],
          ['n1', 'm'],
          ['n2', 'm'],
          ['n3', 'm'],
        ],
        steps: [
          {
            t: '**Nível 1**: usa um modelo já treinado. Mais rápido, menos controle.',
            on: ['n1', 'm'],
            go: [['u', 'n1', 'pronto']],
          },
          {
            t: '**Nível 2**: você treina seu modelo no SageMaker AI, sem cuidar da infraestrutura.',
            on: ['n2', 'm'],
            go: [['u', 'n2', 'seus dados']],
          },
          {
            t: '**Nível 3**: controle total com frameworks e infraestrutura própria. Exige mais habilidade.',
            on: ['n3', 'm'],
            go: [['u', 'n3', 'tudo seu']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Em qual nível está?',
        buckets: [
          'Nível 1: serviços de IA',
          'Nível 2: serviços de ML',
          'Nível 3: frameworks e infra',
        ],
        items: [
          ['Modelo pré-treinado para converter texto em fala', 0],
          ['Criar, treinar e implantar seu modelo com infraestrutura gerenciada', 1],
          ['Controle total do treinamento com PyTorch', 2],
          ['Amazon Rekognition', 0],
          ['Amazon SageMaker AI', 1],
          ['Instâncias EC2 otimizadas para ML', 2],
        ],
      },
      check: [
        {
          q: 'O que é produzido como resultado do treinamento de ML?',
          o: [
            'Um modelo de ML que faz previsões ou decisões',
            'Um livro de regras explícito',
            'Um relatório de dados',
            'Um catálogo de tipos de dados',
          ],
          a: 0,
          e: 'O treinamento encontra padrões e gera um **modelo de ML**.',
        },
        {
          q: 'Qual nível da pilha entrega modelos já treinados para funções específicas?',
          o: ['Serviços de IA', 'Serviços de ML', 'Frameworks e infraestrutura', 'Nenhum'],
          a: 0,
          e: 'Os **serviços de IA** são o nível 1.',
        },
      ],
      terms: [
        ['IA', 'Campo amplo de sistemas que realizam tarefas semelhantes às humanas.'],
        [
          'Machine learning',
          'IA que aprende padrões em dados históricos para gerar um modelo, sem instruções explícitas.',
        ],
        [
          'Modelo de ML',
          'Resultado do treinamento, aplicado a dados novos para prever ou decidir.',
        ],
      ],
    },
    {
      id: 'l2',
      title: 'Nível 1: serviços de IA da AWS',
      goal: 'Associar cada serviço pré-criado ao seu caso de uso.',
      blocks: [
        'Os serviços de IA são gerenciados e prontos para usar, em três grupos.',
        {
          t: 'table',
          head: ['Grupo', 'Serviço', 'O que faz'],
          rows: [
            [
              'Linguagem',
              '**Amazon Comprehend**',
              'NLP: frases-chave, idioma e **sentimento** em documentos',
            ],
            ['Linguagem', '**Amazon Polly**', '**Texto em fala** realista'],
            [
              'Linguagem',
              '**Amazon Transcribe**',
              '**Fala em texto**, legendas e transcrição de chamadas',
            ],
            ['Linguagem', '**Amazon Translate**', 'Tradução de texto, em lote e em tempo real'],
            [
              'Pesquisa e visão',
              '**Amazon Kendra**',
              'Pesquisa inteligente com NLP em conteúdo da empresa',
            ],
            [
              'Pesquisa e visão',
              '**Amazon Rekognition**',
              'Objetos, pessoas, textos e cenas em **imagens e vídeos**',
            ],
            [
              'Pesquisa e visão',
              '**Amazon Textract**',
              'Extrai texto digitado e manuscrito, formulários e tabelas',
            ],
            [
              'Conversação e personalização',
              '**Amazon Lex**',
              'Chatbots por voz e texto (NLU + reconhecimento de fala)',
            ],
            [
              'Conversação e personalização',
              '**Amazon Personalize**',
              '**Recomendações** personalizadas a partir de dados históricos',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Decore o verbo: Polly **fala**, Transcribe **escreve o que ouve**, Translate **traduz**, Comprehend **entende sentimento**, Rekognition **vê**, Textract **lê documentos**, Lex **conversa**, Personalize **recomenda**, Kendra **pesquisa**.',
        },
      ],
      flow: {
        title: 'Do documento ao dado útil',
        w: 640,
        h: 270,
        nodes: [
          { id: 'doc', l: 'Formulário', s: 'imagem/PDF', k: 'doc', x: 74, y: 135 },
          { id: 'tx', l: 'Textract', s: 'extrai o texto', k: 'eye', x: 260, y: 135 },
          { id: 'co', l: 'Comprehend', s: 'sentimento', k: 'brain', x: 440, y: 70 },
          { id: 'tr', l: 'Translate', s: 'outro idioma', k: 'globe', x: 440, y: 200 },
          { id: 'out', l: 'Resultado', s: 'análise', k: 'chart', x: 580, y: 135 },
        ],
        links: [
          ['doc', 'tx'],
          ['tx', 'co'],
          ['tx', 'tr'],
          ['co', 'out'],
          ['tr', 'out'],
        ],
        steps: [
          {
            t: 'O **Textract** lê o formulário e extrai o texto, inclusive tabelas.',
            on: ['doc', 'tx'],
            go: [['doc', 'tx', 'documento']],
          },
          {
            t: 'O **Comprehend** descobre o sentimento e as frases-chave.',
            on: ['tx', 'co'],
            go: [['tx', 'co', 'texto']],
          },
          {
            t: 'O **Translate** traduz para outro idioma, se preciso.',
            on: ['tx', 'tr'],
            go: [['tx', 'tr', 'texto']],
          },
          {
            t: 'O resultado alimenta relatórios e decisões.',
            on: ['co', 'tr', 'out'],
            go: [
              ['co', 'out', 'insights'],
              ['tr', 'out', 'tradução'],
            ],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Serviço e função',
        pairs: [
          ['Amazon Polly', 'Converte texto em fala'],
          ['Amazon Transcribe', 'Converte fala em texto'],
          ['Amazon Translate', 'Traduz texto'],
          ['Amazon Comprehend', 'Analisa sentimento em texto'],
          ['Amazon Rekognition', 'Analisa imagens e vídeos'],
          ['Amazon Textract', 'Extrai texto de formulários'],
          ['Amazon Lex', 'Cria chatbots de voz e texto'],
          ['Amazon Personalize', 'Recomendações personalizadas'],
        ],
      },
      check: [
        {
          q: 'Uma concessionária quer analisar muitos comentários de clientes para entender o sentimento. Qual serviço usar?',
          o: ['Amazon Comprehend', 'Amazon Translate', 'Amazon Personalize', 'Amazon Textract'],
          a: 0,
          e: '**Comprehend** usa NLP para sentimento e frases-chave.',
        },
        {
          q: 'Uma empresa quer adicionar uma interface conversacional de suporte, com solução pronta. Qual serviço?',
          o: ['Amazon Lex', 'Amazon Translate', 'Amazon Personalize', 'Amazon Comprehend'],
          a: 0,
          e: '**Lex** cria chatbots de voz e texto.',
        },
        {
          q: 'Um designer precisa converter roteiros de texto em fala sem estúdio. Qual serviço?',
          o: ['Amazon Polly', 'Amazon Textract', 'Amazon Kendra', 'Amazon Translate'],
          a: 0,
          e: '**Polly** converte texto em fala.',
        },
      ],
      terms: [
        ['Amazon Comprehend', 'NLP: sentimento, frases-chave e idioma em texto.'],
        ['Amazon Rekognition', 'Análise de imagem e vídeo.'],
        ['Amazon Textract', 'Extração de texto e dados de documentos e formulários.'],
        ['Amazon Lex', 'Interfaces conversacionais de voz e texto.'],
        ['Amazon Personalize', 'Recomendações personalizadas.'],
        ['Amazon Kendra', 'Pesquisa inteligente corporativa com NLP.'],
      ],
    },
    {
      id: 'l3',
      title: 'Níveis 2 e 3: SageMaker AI, frameworks e infraestrutura',
      goal: 'Escolher entre construir modelos com SageMaker AI ou com controle total.',
      blocks: [
        'No **nível 2**, o **Amazon SageMaker AI** é um serviço totalmente gerenciado para **criar, treinar e implantar** seus próprios modelos sem se preocupar com a infraestrutura.',
        {
          t: 'ul',
          items: [
            '**Escolha de ferramentas**: data scientists usam o IDE e analistas de negócios usam a interface sem código.',
            '**Infraestrutura totalmente gerenciada**: foco no modelo, não nos servidores.',
            '**Fluxos de trabalho reproduzíveis**: automatiza e padroniza MLOps, com transparência e auditabilidade.',
          ],
        },
        'No **nível 3**, organizações com necessidades muito especializadas querem **controle total do treinamento**.',
        {
          t: 'ul',
          items: [
            '**Frameworks de ML**: bibliotecas com componentes otimizados, como **PyTorch, Apache MXNet e TensorFlow**.',
            '**Infraestrutura**: instâncias **EC2 otimizadas para ML**, Amazon EMR e Amazon ECS.',
          ],
        },
        {
          t: 'tip',
          x: 'Regra rápida: "sem gerenciar infraestrutura, mas com meu próprio modelo" é **SageMaker AI**. "Controle total com PyTorch" é **nível 3**.',
        },
      ],
      flow: {
        title: 'Ciclo no SageMaker AI',
        w: 640,
        h: 270,
        nodes: [
          { id: 'd', l: 'Dados', s: 'S3', k: 'bucket', x: 74, y: 135 },
          { id: 'c', l: 'Criar', s: 'IDE ou sem código', k: 'laptop', x: 232, y: 135 },
          { id: 't', l: 'Treinar', s: 'infra gerenciada', k: 'gear', x: 394, y: 135 },
          { id: 'i', l: 'Implantar', s: 'endpoint', k: 'cloud', x: 560, y: 135 },
        ],
        links: [
          ['d', 'c'],
          ['c', 't'],
          ['t', 'i'],
        ],
        steps: [
          { t: 'Os dados de treinamento ficam, por exemplo, no S3.', on: ['d'] },
          {
            t: 'Cientistas de dados criam o modelo no IDE, e analistas, na interface sem código.',
            on: ['d', 'c'],
            go: [['d', 'c', 'dados']],
          },
          {
            t: 'O SageMaker AI **treina** em infraestrutura gerenciada.',
            on: ['c', 't'],
            go: [['c', 't', 'treino']],
          },
          {
            t: 'O modelo é **implantado** e passa a fazer previsões.',
            on: ['t', 'i'],
            go: [['t', 'i', 'modelo']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'SageMaker AI ou controle total?',
        buckets: ['SageMaker AI', 'Frameworks e infraestrutura'],
        items: [
          ['Interface sem código para analistas de negócios', 0],
          ['Controle total do processo de treinamento', 1],
          ['Infraestrutura totalmente gerenciada', 0],
          ['PyTorch e TensorFlow', 1],
          ['Fluxos de MLOps reproduzíveis', 0],
          ['Instâncias EC2 otimizadas para ML', 1],
        ],
      },
      check: [
        {
          q: 'Uma empresa quer criar seu próprio modelo de ML sem gerenciar a infraestrutura, para data scientists e analistas de negócios. Qual serviço?',
          o: ['Amazon SageMaker AI', 'Amazon Kendra', 'Amazon EC2', 'Amazon Lex'],
          a: 0,
          e: 'O **SageMaker AI** é o serviço de ML totalmente gerenciado.',
        },
        {
          q: 'O que é um framework de ML?',
          o: [
            'Uma biblioteca de software com componentes pré-construídos e otimizados',
            'Uma instância EC2 para treino',
            'Um IDE com acesso simplificado',
            'Um serviço gerenciado pré-treinado',
          ],
          a: 0,
          e: 'PyTorch, TensorFlow e MXNet são **frameworks**.',
        },
      ],
      terms: [
        [
          'Amazon SageMaker AI',
          'Serviço gerenciado para criar, treinar e implantar modelos de ML.',
        ],
        [
          'Framework de ML',
          'Biblioteca com componentes otimizados para construir modelos, como PyTorch.',
        ],
        ['MLOps', 'Práticas para automatizar e padronizar o ciclo de vida de ML.'],
      ],
    },
    {
      id: 'l4',
      title: 'IA generativa: JumpStart, Bedrock e Amazon Q',
      goal: 'Distinguir os serviços de IA generativa e quando usar cada um.',
      blocks: [
        '**Aprendizado profundo (DL)** é um subconjunto do ML com redes de **camadas de neurônios artificiais**. A **IA generativa** é um tipo de DL baseado em modelos enormes chamados **modelos de base (FMs)**, pré-treinados em vastas coleções de dados e adaptáveis a várias tarefas. **LLMs** são FMs de linguagem; FMs também criam imagens, vídeo e música.',
        {
          t: 'table',
          head: ['Serviço', 'O que é', 'Casos de uso'],
          rows: [
            [
              '**Amazon SageMaker JumpStart**',
              'Hub de ML com FMs e soluções pré-criadas, implantáveis em poucos cliques',
              'Implantação rápida, ajuste fino com seus dados, protótipos',
            ],
            [
              '**Amazon Bedrock**',
              'Serviço **totalmente gerenciado** com FMs da Amazon e de startups (como Claude e Stable Diffusion) por **uma única API**',
              'Apps de IA generativa corporativos, conteúdo multimodal (texto e imagem), atendentes conversacionais',
            ],
            [
              '**Amazon Q Business**',
              'Assistente que responde com base nos dados da sua empresa',
              'Perguntas, fluxos automatizados, extração de informações',
            ],
            [
              '**Amazon Q Developer**',
              'Assistente de código integrado a IDEs',
              'Gerar funções, revisar código, segurança',
            ],
          ],
        },
        {
          t: 'exam',
          x: '"Acesso a vários FMs por uma única API, sem gerenciar infraestrutura" é **Bedrock**. "Hub para implantar modelos pré-treinados" é **JumpStart**. "Assistente de IA nos dados da empresa" é **Amazon Q Business**. "Ajuda a programar" é **Amazon Q Developer**.',
        },
      ],
      flow: {
        title: 'Aplicação usando o Amazon Bedrock',
        w: 640,
        h: 270,
        nodes: [
          { id: 'app', l: 'Sua aplicação', s: 'design, chat', k: 'laptop', x: 74, y: 135 },
          { id: 'api', l: 'API do Bedrock', s: 'uma única API', k: 'plug', x: 270, y: 135 },
          { id: 'f1', l: 'Modelo A', s: 'Amazon', k: 'brain', x: 520, y: 60 },
          { id: 'f2', l: 'Modelo B', s: 'Claude', k: 'brain', x: 520, y: 135 },
          { id: 'f3', l: 'Modelo C', s: 'Stable Diffusion', k: 'brain', x: 520, y: 210 },
        ],
        links: [
          ['app', 'api'],
          ['api', 'f1'],
          ['api', 'f2'],
          ['api', 'f3'],
        ],
        steps: [
          {
            t: 'A aplicação envia um pedido de texto ou imagem à **API única**.',
            on: ['app', 'api'],
            go: [['app', 'api', 'prompt']],
          },
          {
            t: 'O Bedrock dá acesso a **modelos de base** de várias empresas.',
            on: ['api', 'f1', 'f2', 'f3'],
            go: [
              ['api', 'f1', ''],
              ['api', 'f2', ''],
              ['api', 'f3', ''],
            ],
          },
          {
            t: 'Sem gerenciar infraestrutura, a aplicação recebe o conteúdo gerado.',
            on: ['f2', 'api', 'app'],
            go: [
              ['f2', 'api', 'resposta'],
              ['api', 'app', 'conteúdo'],
            ],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Serviço e uso',
        pairs: [
          ['Amazon Bedrock', 'FMs de vários provedores por uma API'],
          ['SageMaker JumpStart', 'Hub de modelos pré-criados'],
          ['Amazon Q Business', 'Assistente com os dados da empresa'],
          ['Amazon Q Developer', 'Recomendações de código'],
          ['Modelo de base (FM)', 'Modelo enorme pré-treinado e adaptável'],
          ['LLM', 'FM treinado em linguagem humana'],
        ],
      },
      check: [
        {
          q: 'Uma agência quer adicionar geração de texto e imagens a um app existente sem gerenciar infraestrutura. Qual serviço?',
          o: ['Amazon Bedrock', 'Amazon EC2', 'Amazon Textract', 'AWS Glue'],
          a: 0,
          e: 'O **Bedrock** entrega FMs por uma API gerenciada.',
        },
        {
          q: 'Como são chamados os modelos enormes pré-treinados que sustentam a IA generativa?',
          o: ['Modelos de base', 'Modelos generativos', 'Modelos massivos', 'Modelos de atributo'],
          a: 0,
          e: 'São os **modelos de base (FMs)**.',
        },
        {
          q: 'Qual produto ajuda desenvolvedores com recomendações de código dentro do IDE?',
          o: ['Amazon Q Developer', 'Amazon Q Business', 'Amazon Comprehend', 'Amazon Lex'],
          a: 0,
          e: '**Q Developer** é o assistente de código.',
        },
      ],
      terms: [
        ['Aprendizado profundo', 'ML com redes neurais de várias camadas.'],
        ['IA generativa', 'DL com modelos de base que criam texto, imagem, vídeo e mais.'],
        ['Modelo de base (FM)', 'Modelo muito grande, pré-treinado e adaptável a muitas tarefas.'],
        ['Amazon Bedrock', 'Acesso gerenciado a FMs por uma única API.'],
        ['Amazon Q', 'Assistente de IA generativa em duas versões: Business e Developer.'],
      ],
    },
    {
      id: 'l5',
      title: 'Data analytics e pipelines de dados',
      goal: 'Descrever o ETL e os serviços de cada fase de um pipeline de dados na AWS.',
      blocks: [
        'IA/ML e analytics dependem de dados limpos e acessíveis. O processo **ETL** faz isso: **E**xtrair de várias origens, **T**ransformar para um formato consistente e **C**arregar (Load) em um destino, como um data warehouse. Um **pipeline de dados** é a linha de montagem automatizada que repete esse processo.',
        {
          t: 'table',
          head: ['Fase', 'Serviço', 'Resumo'],
          rows: [
            [
              'Ingestão',
              '**Kinesis Data Streams**',
              'Tempo real, terabytes de apps, streams e sensores',
            ],
            [
              'Ingestão',
              '**Amazon Data Firehose**',
              'Quase em tempo real, entrega em segundos a lakes e warehouses',
            ],
            ['Armazenamento', '**Amazon S3**', 'Data lake: dados brutos, estruturados ou não'],
            [
              'Armazenamento',
              '**Amazon Redshift**',
              'Data warehouse: petabytes, colunar, consultas SQL complexas',
            ],
            ['Catálogo', '**AWS Glue Data Catalog**', 'Repositório central de metadados'],
            ['Processamento', '**AWS Glue**', 'ETL gerenciado'],
            ['Processamento', '**Amazon EMR**', 'Big data em grande escala (Spark, Hadoop)'],
            ['Análise', '**Amazon Athena**', 'SQL sem servidor direto nos dados (S3 e outros)'],
            ['Visualização', '**Amazon QuickSight**', 'Painéis e relatórios interativos'],
            [
              'Busca e logs',
              '**Amazon OpenSearch Service**',
              'Pesquisa e monitoramento de logs, rastreamentos e métricas',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Dados brutos de qualquer formato: **S3** (data lake). Dados estruturados para análise SQL pesada: **Redshift**. Consulta SQL direta sem servidor: **Athena**. Dashboards: **QuickSight**.',
        },
      ],
      flows: [
        {
          title: 'Pipeline de dados de um e-commerce',
          w: 640,
          h: 270,
          groups: [
            { l: 'Ingestão', x: 6, y: 10, w: 150, h: 250 },
            { l: 'Processamento', x: 168, y: 10, w: 190, h: 250 },
            { l: 'Entrega', x: 370, y: 10, w: 264, h: 250 },
          ],
          nodes: [
            { id: 'vendas', l: 'Vendas e cliques', s: 'origens', k: 'globe', x: 81, y: 80 },
            { id: 'kin', l: 'Kinesis', s: 'ingestão', k: 'queue', x: 81, y: 190 },
            { id: 'glue', l: 'AWS Glue', s: 'ETL', k: 'gear', x: 263, y: 80 },
            { id: 's3', l: 'S3', s: 'data lake', k: 'bucket', x: 263, y: 190 },
            { id: 'ath', l: 'Athena', s: 'e QuickSight', k: 'chart', x: 450, y: 80 },
            { id: 'sm', l: 'SageMaker AI', s: 'treino de modelos', k: 'brain', x: 450, y: 190 },
            { id: 'rs', l: 'Redshift', s: 'warehouse', k: 'db', x: 582, y: 135 },
          ],
          links: [
            ['vendas', 'kin'],
            ['kin', 's3'],
            ['s3', 'glue'],
            ['glue', 'rs'],
            ['s3', 'ath'],
            ['s3', 'sm'],
            ['rs', 'ath'],
          ],
          steps: [
            {
              t: '**Ingestão**: vendas e cliques chegam ao Kinesis.',
              on: ['vendas', 'kin'],
              go: [['vendas', 'kin', 'eventos']],
              grp: [0],
            },
            {
              t: 'Os dados brutos são guardados no **S3**, o data lake.',
              on: ['kin', 's3'],
              go: [['kin', 's3', 'dados brutos']],
              grp: [1],
            },
            {
              t: 'O **Glue** limpa e transforma os dados (ETL).',
              on: ['s3', 'glue'],
              go: [['s3', 'glue', 'transforma']],
              grp: [1],
            },
            {
              t: 'Dados prontos vão ao **Redshift**.',
              on: ['glue', 'rs'],
              go: [['glue', 'rs', 'carrega']],
              grp: [2],
            },
            {
              t: 'Analistas consultam e visualizam no **Athena e QuickSight**.',
              on: ['s3', 'ath', 'rs'],
              go: [
                ['s3', 'ath', 'SQL'],
                ['rs', 'ath', 'SQL'],
              ],
              grp: [2],
            },
            {
              t: 'Os mesmos dados **treinam modelos** no SageMaker AI.',
              on: ['s3', 'sm'],
              go: [['s3', 'sm', 'treino']],
              grp: [2],
            },
          ],
        },
      ],
      game: {
        t: 'order',
        title: 'Ordem de um pipeline de dados',
        items: [
          'Ingestão (Kinesis ou Firehose)',
          'Armazenamento (S3 ou Redshift)',
          'Catalogação (Glue Data Catalog)',
          'Processamento (Glue ou EMR)',
          'Análise e visualização (Athena, QuickSight)',
        ],
      },
      check: [
        {
          q: 'Quais serviços servem para ingestão de dados? (Selecione DOIS.)',
          o: [
            'Amazon Kinesis Data Streams',
            'Amazon Data Firehose',
            'Amazon QuickSight',
            'AWS Glue',
          ],
          a: [0, 1],
          e: '**Kinesis Data Streams** (tempo real) e **Firehose** (quase em tempo real) ingerem dados.',
        },
        {
          q: 'Qual serviço é a melhor opção para armazenar grandes volumes de dados não estruturados em um data lake?',
          o: ['Amazon S3', 'Amazon Redshift', 'Amazon QuickSight', 'AWS Glue Data Catalog'],
          a: 0,
          e: 'O **S3** é o data lake mais popular.',
        },
        {
          q: 'Quais serviços servem para visualização de dados? (Selecione DOIS.)',
          o: ['Amazon QuickSight', 'Amazon OpenSearch Service', 'Amazon Data Firehose', 'AWS Glue'],
          a: [0, 1],
          e: 'QuickSight (painéis) e OpenSearch (painéis de logs e métricas).',
        },
      ],
      terms: [
        ['ETL', 'Extrair, transformar e carregar dados.'],
        ['Data lake', 'Armazena grandes volumes de dados brutos, como no S3.'],
        [
          'Data warehouse',
          'Armazenamento estruturado e otimizado para consultas, como o Redshift.',
        ],
        ['AWS Glue', 'Serviço de ETL gerenciado, com catálogo de metadados.'],
        ['Amazon Athena', 'Consultas SQL sem servidor sobre dados no S3 e outras fontes.'],
        ['Amazon QuickSight', 'Painéis e relatórios interativos.'],
      ],
    },
  ],
};
