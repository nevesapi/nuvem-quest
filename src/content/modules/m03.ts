// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m3: Module = {
  id: 'm3',
  n: 3,
  domain: 3,
  title: 'Serviços computacionais',
  sub: 'Sem servidor, Lambda, contêineres (ECS, EKS, ECR, Fargate) e outros serviços de computação',
  blurb:
    'Quanto menos servidor você gerencia, menos responsabilidade você carrega. Aqui você aprende a escolher o nível certo.',
  lessons: [
    {
      id: 'l1',
      title: 'Não gerenciado, gerenciado e sem servidor',
      goal: 'Ordenar os serviços de computação pelo nível de controle e de responsabilidade.',
      blocks: [
        'Pense em uma escada. Em cima, **controle total e trabalho total**. Embaixo, **menos controle e menos trabalho**.',
        {
          t: 'table',
          head: ['Nível', 'Exemplo', 'Você cuida de', 'A AWS cuida de'],
          rows: [
            [
              'Não gerenciado',
              'Amazon EC2',
              'SO, patches, rede, firewall, aplicação, escala',
              'Hardware, virtualização, instalações',
            ],
            [
              'Gerenciado',
              'Amazon ECS e Amazon EKS com instâncias EC2',
              'Aplicação, as instâncias EC2 e algumas configurações',
              'Boa parte da operação (orquestração, escala do plano de controle)',
            ],
            [
              'Totalmente gerenciado / sem servidor',
              'AWS Lambda, AWS Fargate, Elastic Beanstalk, AWS Batch',
              'Seu código (e seus dados e acessos)',
              'Servidores, SO, escala, disponibilidade',
            ],
          ],
        },
        {
          t: 'tip',
          x: '**Sem servidor** não significa que não existam servidores. Significa que você não provisiona, não corrige e não escala nenhum.',
        },
        {
          t: 'exam',
          x: 'Quanto mais gerenciado o serviço, **menor a responsabilidade do cliente**. No Lambda, a responsabilidade do cliente é basicamente o **código da aplicação** (mais acessos e dados).',
        },
      ],
      game: {
        t: 'classify',
        title: 'Em que degrau está?',
        buckets: ['Não gerenciado', 'Gerenciado', 'Sem servidor'],
        items: [
          ['Amazon EC2', 0],
          ['AWS Lambda', 2],
          ['AWS Elastic Beanstalk', 1],
          ['AWS Fargate', 2],
          ['Servidor virtual com SO que você corrige', 0],
          ['Você envia o código e a AWS escala sozinha', 2],
          ['Amazon ECS rodando em instâncias EC2 suas', 1],
        ],
      },
      check: [
        {
          q: 'O que está no escopo de responsabilidade do cliente ao gerenciar um serviço sem servidor como o AWS Lambda?',
          o: [
            'Nada, a AWS gerencia tudo',
            'O código da aplicação',
            'O sistema operacional, a configuração de rede e a pilha de aplicações',
            'Os servidores físicos e o hardware de rede',
          ],
          a: 1,
          e: 'Em serviços sem servidor o cliente cuida do **código**. SO e infraestrutura são da AWS.',
          d: 2,
        },
      ],
      terms: [
        [
          'Sem servidor (serverless)',
          'Você não provisiona nem gerencia servidores. A AWS cuida de escala e disponibilidade.',
        ],
        [
          'Serviço gerenciado',
          'A AWS assume boa parte da operação, e você mantém algumas configurações.',
        ],
        ['Serviço não gerenciado', 'Você controla e mantém SO, rede e aplicação (ex.: EC2).'],
      ],
    },
    {
      id: 'l2',
      title: 'AWS Lambda',
      goal: 'Descrever como o Lambda funciona e reconhecer seus casos de uso.',
      blocks: [
        'O **AWS Lambda** executa seu código **em resposta a eventos**, sem servidores para gerenciar. Você sobe a função, define o gatilho e o Lambda cuida do resto: escala automática, alta disponibilidade e manutenção.',
        {
          t: 'ul',
          items: [
            '**Gatilhos**: upload no S3, requisição de API, mensagem em fila, agendamento, mudança em banco de dados.',
            '**Cobrança**: por número de execuções e tempo de execução (em milissegundos). Sem execução, sem custo.',
            '**Limite de tempo**: uma execução dura no máximo **15 minutos**. Tarefas que passam disso não cabem no Lambda.',
            '**Linguagens**: runtimes padrão como Java, Python e Node.js, e você pode criar um runtime personalizado. Integra-se facilmente a outros serviços da AWS.',
          ],
        },
        '### Casos de uso',
        {
          t: 'ul',
          items: [
            '**Processamento de imagens em tempo real** quando o usuário envia uma foto.',
            '**Conteúdo personalizado** em um agregador de notícias.',
            '**Eventos em tempo real** de um jogo online.',
          ],
        },
        {
          t: 'exam',
          x: 'Cenário típico de Lambda: "processar automaticamente cada arquivo enviado ao S3". Cenários que **não** são Lambda: servidor web que exige controle do SO, banco relacional e tarefas de várias horas.',
        },
      ],
      flow: {
        title: 'Foto enviada, miniatura gerada',
        h: 250,
        nodes: [
          { id: 'u', l: 'Usuário', k: 'user', x: 70, y: 125 },
          { id: 's3', l: 'Bucket S3', s: 'fotos originais', k: 'bucket', x: 235, y: 125 },
          { id: 'fn', l: 'Função Lambda', s: 'redimensiona', k: 'fn', x: 410, y: 125 },
          { id: 'out', l: 'Bucket S3', s: 'miniaturas', k: 'bucket', x: 575, y: 125 },
        ],
        links: [
          ['u', 's3'],
          ['s3', 'fn'],
          ['fn', 'out'],
        ],
        steps: [
          {
            t: 'O usuário **envia uma foto** para o bucket do S3.',
            on: ['u', 's3'],
            go: [['u', 's3', 'foto']],
          },
          {
            t: 'O upload gera um **evento** que dispara a função Lambda. Nenhum servidor estava ligado esperando.',
            on: ['s3', 'fn'],
            go: [['s3', 'fn', 'evento']],
          },
          {
            t: 'A função redimensiona a imagem. Se mil fotos chegarem juntas, o Lambda **roda mil execuções em paralelo**.',
            on: ['fn'],
          },
          {
            t: 'A miniatura é salva em outro bucket. Você paga apenas pelos **milissegundos** executados.',
            on: ['fn', 'out'],
            go: [['fn', 'out', 'mini']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Lambda ou outra opção?',
        buckets: ['Bom para Lambda', 'Melhor outra opção'],
        items: [
          ['Processar cada imagem enviada ao S3', 0],
          ['Responder a eventos de um jogo em tempo real', 0],
          ['Servidor web de alto tráfego com controle total do SO', 1],
          ['Banco relacional com conexões frequentes', 1],
          ['Simulação de várias horas de duração', 1],
          ['Função rápida acionada por uma requisição de API', 0],
        ],
      },
      check: [
        {
          q: 'Qual cenário é o MELHOR para usar o AWS Lambda?',
          o: [
            'Hospedar um servidor web de alto tráfego com controle total sobre o SO',
            'Processar automaticamente imagens conforme os usuários as carregam em um bucket do Amazon S3',
            'Executar um banco de dados relacional com consultas complexas e conexões frequentes',
            'Executar uma grande workload de alto desempenho que leva várias horas',
          ],
          a: 1,
          e: 'Lambda é **orientado a eventos**, rápido e sem servidor. As outras opções pedem EC2, RDS ou Batch.',
        },
      ],
      terms: [
        [
          'AWS Lambda',
          'Executa código em resposta a eventos, sem servidores. Máximo de 15 minutos por execução.',
        ],
        [
          'Orientado a eventos',
          'O código roda quando algo acontece (upload, requisição, mensagem).',
        ],
      ],
    },
    {
      id: 'l3',
      title: 'Contêineres e orquestração',
      goal: 'Explicar contêineres e escolher entre ECS, EKS, ECR e Fargate.',
      blocks: [
        'Um **contêiner** empacota a aplicação com todas as suas dependências em uma unidade portátil. Funciona igual no notebook, no teste e na produção. Resolve o clássico "na minha máquina funciona".',
        {
          t: 'ul',
          items: [
            '**Contêiner x VM**: contêineres compartilham o SO do host, então são mais leves e iniciam mais rápido. VMs rodam um SO completo cada uma, via hipervisor.',
            '**Orquestração**: com centenas de contêineres, você precisa de uma ferramenta que inicie, pare, escale e monitore tudo.',
          ],
        },
        {
          t: 'table',
          head: ['Serviço', 'Função', 'Lembre-se'],
          rows: [
            [
              'Amazon ECR',
              'Registro de imagens de contêiner',
              'Armazena, gerencia e implanta imagens no padrão OCI',
            ],
            [
              'Amazon ECS',
              'Orquestrador de contêineres da AWS (Docker)',
              'ECS com EC2: controle total da infraestrutura. ECS com Fargate: sem servidores, bom para tráfego variável',
            ],
            [
              'Amazon EKS',
              'Kubernetes gerenciado',
              'Kubernetes de código aberto. Também roda com EC2 (controle total) ou com Fargate (sem gerenciar servidores)',
            ],
            [
              'AWS Fargate',
              'Computação sem servidor para contêineres',
              'Funciona com ECS e EKS. Você não gerencia instâncias',
            ],
          ],
        },
        {
          t: 'exam',
          x: '"Kubernetes" aponta para **EKS**. "Não quero gerenciar servidores" com contêineres aponta para **Fargate**. "Guardar a imagem do contêiner" aponta para **ECR**.',
        },
      ],
      flow: {
        title: 'Da imagem ao contêiner em execução',
        h: 250,
        nodes: [
          { id: 'dev', l: 'Equipe dev', s: 'cria a imagem', k: 'laptop', x: 70, y: 125 },
          { id: 'ecr', l: 'Amazon ECR', s: 'registro', k: 'box', x: 225, y: 125 },
          { id: 'orq', l: 'ECS ou EKS', s: 'orquestra', k: 'gear', x: 395, y: 125 },
          { id: 'fg', l: 'Fargate', s: 'sem servidor', k: 'cloud', x: 565, y: 60 },
          { id: 'ec2', l: 'Instâncias EC2', s: 'opção com controle', k: 'ec2', x: 565, y: 195 },
        ],
        links: [
          ['dev', 'ecr'],
          ['ecr', 'orq'],
          ['orq', 'fg'],
          ['orq', 'ec2'],
        ],
        steps: [
          {
            t: 'A equipe empacota o app e as dependências em uma **imagem de contêiner**.',
            on: ['dev'],
          },
          {
            t: 'A imagem é guardada com segurança no **ECR**.',
            on: ['dev', 'ecr'],
            go: [['dev', 'ecr', 'imagem']],
          },
          {
            t: 'O **ECS** ou o **EKS** puxa a imagem e decide quantos contêineres iniciar, escalar e monitorar.',
            on: ['ecr', 'orq'],
            go: [['ecr', 'orq', 'imagem']],
          },
          {
            t: 'Os contêineres rodam no **Fargate** (sem servidores para gerenciar) ou em **instâncias EC2** (mais controle).',
            on: ['orq', 'fg', 'ec2'],
            go: [
              ['orq', 'fg', 'rodar'],
              ['orq', 'ec2', 'rodar'],
            ],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Serviço e função',
        pairs: [
          ['Amazon ECR', 'Guarda as imagens de contêiner'],
          ['Amazon ECS', 'Orquestra contêineres Docker na AWS'],
          ['Amazon EKS', 'Executa Kubernetes gerenciado'],
          ['AWS Fargate', 'Roda contêineres sem gerenciar servidores'],
        ],
      },
      check: [
        {
          q: 'Uma empresa guarda a imagem do contêiner de um app de fotos com segurança, usará Kubernetes para orquestração e não quer gerenciar servidores. Qual combinação atende melhor?',
          o: ['ECR, EKS e Fargate', 'ECR, ECS e EC2', 'ECR, Lambda e EC2', 'S3, ECS e EC2'],
          a: 0,
          e: 'ECR guarda a imagem, **EKS** é o Kubernetes e **Fargate** elimina servidores.',
        },
      ],
      terms: [
        ['Contêiner', 'Pacote portátil com a aplicação e suas dependências.'],
        ['Amazon ECR', 'Registro de imagens de contêiner.'],
        ['Amazon ECS', 'Orquestrador de contêineres da AWS.'],
        ['Amazon EKS', 'Kubernetes gerenciado na AWS.'],
        ['AWS Fargate', 'Computação sem servidor para contêineres (ECS e EKS).'],
      ],
    },
    {
      id: 'l4',
      title: 'Outros serviços de computação',
      goal: 'Associar cada serviço ao problema que ele resolve.',
      blocks: [
        {
          t: 'table',
          head: ['Serviço', 'O que faz', 'Cenário'],
          rows: [
            [
              'AWS Elastic Beanstalk',
              'Você envia o código e ele provisiona, balanceia e escala o ambiente.',
              'Quero publicar a aplicação web sem estudar a infraestrutura',
            ],
            [
              'AWS Batch',
              'Serviço totalmente gerenciado que agenda e escala trabalhos em lote automaticamente.',
              'Computação científica, risco financeiro, transcodificação de mídia, big data, treino de ML, genômica',
            ],
            [
              'Amazon Lightsail',
              'Pacote simples (computação, armazenamento e rede) com preço previsível.',
              'Blog ou site pequeno, sem configurações complexas',
            ],
            [
              'AWS Outposts',
              'Nuvem híbrida totalmente gerenciada: infraestrutura e serviços da AWS no seu data center.',
              'Baixa latência, locais remotos, modernizar legados, conformidade ou residência de dados',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Pista rápida: "freelancer, blog, custo simples" = **Lightsail**. "Milhares de jobs em lote" = **Batch**. "Só quero subir meu código" = **Elastic Beanstalk**. "AWS no meu prédio" = **Outposts**.',
        },
      ],
      game: {
        t: 'match',
        title: 'Cenário e serviço',
        pairs: [
          ['Blog de cliente com tráfego mínimo e custo previsível', 'Amazon Lightsail'],
          ['Milhares de simulações paralelas de proteínas', 'AWS Batch'],
          ['Subir o código web e deixar a AWS cuidar do ambiente', 'AWS Elastic Beanstalk'],
          ['Rodar AWS dentro do data center da empresa', 'AWS Outposts'],
        ],
      },
      check: [
        {
          q: 'Uma empresa farmacêutica executa milhares de simulações em paralelo, sem interação em tempo real, e quer agendamento e escala automáticos. Qual serviço?',
          o: ['AWS Batch', 'AWS Elastic Beanstalk', 'AWS Lambda', 'Amazon Lightsail'],
          a: 0,
          e: 'Trabalhos de computação pesada em lote são a especialidade do **AWS Batch**.',
        },
      ],
      terms: [
        ['AWS Elastic Beanstalk', 'Sobe o código e a AWS cria e gerencia o ambiente (PaaS).'],
        ['AWS Batch', 'Executa trabalhos em lote em grande escala.'],
        ['Amazon Lightsail', 'Servidores simples com preço previsível, para projetos pequenos.'],
        ['AWS Outposts', 'Infraestrutura AWS no seu próprio data center.'],
      ],
    },
  ],
  quiz: [
    {
      q: 'O que está no escopo de responsabilidade do cliente ao gerenciar um serviço sem servidor como o AWS Lambda?',
      o: [
        'Nada, a AWS gerencia tudo',
        'O código da aplicação',
        'O sistema operacional, a configuração de rede e a pilha de aplicações',
        'Os servidores físicos e o hardware de rede',
      ],
      a: 1,
      e: 'No Lambda você cuida do **código**.',
      d: 2,
    },
    {
      q: 'Um freelancer cria um blog para um cliente com tráfego mínimo. Ele quer uma solução básica e econômica, com armazenamento e computação em um único pacote, sem configurações complexas. Qual serviço?',
      o: ['AWS Batch', 'AWS Lambda', 'AWS Fargate', 'Amazon Lightsail'],
      a: 3,
      e: '**Lightsail** é o pacote simples com preço previsível.',
    },
    {
      q: 'Um desenvolvedor lança um microsserviço e quer apenas escrever e implantar código, sem gerenciar servidores, escala ou disponibilidade. Qual modelo de serviço da AWS é o melhor?',
      o: ['On-premises', 'Nuvem híbrida', 'Tecnologia sem servidor', 'Não gerenciado'],
      a: 2,
      e: '**Sem servidor** elimina o gerenciamento de infraestrutura.',
    },
    {
      q: 'Uma empresa farmacêutica roda milhares de simulações de enovelamento de proteínas em paralelo, sem interação em tempo real, com agendamento e escala automáticos. Qual serviço?',
      o: ['AWS Batch', 'AWS Elastic Beanstalk', 'AWS Lambda', 'Amazon Lightsail'],
      a: 0,
      e: 'Computação em lote em grande escala: **AWS Batch**.',
    },
    {
      q: 'Uma empresa guarda a imagem do contêiner de um app de fotos com segurança, usará Kubernetes para orquestração e não quer gerenciar servidores. Qual combinação atende melhor?',
      o: [
        'Amazon ECR, Amazon EKS e AWS Fargate',
        'Amazon ECR, Amazon ECS e Amazon EC2',
        'Amazon ECR, AWS Lambda e Amazon EC2',
        'Amazon S3, Amazon ECS e Amazon EC2',
      ],
      a: 0,
      e: 'ECR (registro) + EKS (Kubernetes) + Fargate (sem servidor).',
    },
    {
      q: 'A imagem do contêiner do sistema de reservas já está no ECR. A equipe precisa iniciar e parar contêineres automaticamente conforme o tráfego, escalar e monitorar a integridade. De que precisa em seguida?',
      o: [
        'AWS Lambda',
        'Uma máquina virtual para executar o contêiner manualmente',
        'Um serviço de orquestração como Amazon ECS ou Amazon EKS',
        'Amazon EC2 com Auto Scaling',
      ],
      a: 2,
      e: 'Iniciar, parar, escalar e monitorar contêineres é trabalho de um **orquestrador**.',
    },
    {
      q: 'A aplicação funciona nas máquinas locais, mas falha no ambiente de teste. Como garantir que rode igual em desenvolvimento, teste e produção?',
      o: [
        'Configurar ambientes separados para cada sistema operacional',
        'Empacotar a aplicação em um contêiner com todas as dependências',
        'Usar versões diferentes da aplicação para cada ambiente',
        'Recriar manualmente o ambiente de desenvolvimento no EC2',
      ],
      a: 1,
      e: 'O contêiner leva as dependências junto e garante **consistência**.',
    },
    {
      q: 'Qual cenário é o MELHOR para usar o AWS Lambda?',
      o: [
        'Hospedar um servidor web de alto tráfego que exige controle total do SO',
        'Processar automaticamente imagens conforme os usuários as carregam em um bucket do S3',
        'Executar um banco relacional com consultas complexas e conexões frequentes',
        'Executar uma grande workload de alto desempenho que leva várias horas',
      ],
      a: 1,
      e: 'Evento (upload) mais função curta: **Lambda**.',
    },
  ],
};
