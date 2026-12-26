// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m13: Module = {
  id: 'm13',
  n: 13,
  domain: 1,
  title: 'Soluções bem arquitetadas',
  sub: 'Serviços especializados, AWS Well-Architected Framework e casos de uso',
  blurb:
    'Fechamento do curso: serviços para cada caso de uso, os seis pilares do Well-Architected e arquiteturas reais.',
  lessons: [
    {
      id: 'l1',
      title: 'Serviços especializados da AWS',
      goal: 'Associar serviços de desenvolvimento, aplicações empresariais, usuário final e IoT às suas funções.',
      blocks: [
        'A AWS tem serviços criados para casos de uso específicos. Quatro grupos:',
        {
          t: 'table',
          head: ['Grupo', 'Serviço', 'Função'],
          rows: [
            [
              'Desenvolvimento',
              '**AWS CodeBuild**',
              'Integração contínua gerenciada: compila, testa e gera pacotes',
            ],
            [
              'Desenvolvimento',
              '**AWS CodePipeline**',
              'CI/CD gerenciado: automatiza criar, testar e implantar',
            ],
            [
              'Desenvolvimento',
              '**AWS X-Ray**',
              'Rastreamento, depuração e análise de desempenho de aplicações',
            ],
            [
              'Desenvolvimento',
              '**AWS AppSync**',
              'Serviço **GraphQL** gerenciado que combina dados de várias fontes',
            ],
            [
              'Desenvolvimento',
              '**AWS Amplify**',
              'Apps web e móveis full-stack com autenticação, APIs, armazenamento e hospedagem',
            ],
            [
              'Aplicações empresariais',
              '**Amazon Connect**',
              'Central de atendimento com IA: roteamento, gravação e análise de chamadas',
            ],
            [
              'Aplicações empresariais',
              '**Amazon SES**',
              'E-mail escalável, transacional e de marketing',
            ],
            [
              'Usuário final',
              '**Amazon AppStream 2.0**',
              'Transmite **aplicações** para qualquer dispositivo compatível',
            ],
            ['Usuário final', '**Amazon WorkSpaces**', '**Desktop** virtual na nuvem'],
            [
              'Usuário final',
              '**WorkSpaces Secure Browser**',
              'Navegador empresarial remoto gerenciado',
            ],
            [
              'IoT',
              '**AWS IoT Core**',
              'Conecta dispositivos físicos a aplicações em nuvem de forma segura',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Rastrear e depurar: **X-Ray**. Central de atendimento: **Connect**. Desktops virtuais: **WorkSpaces**. Apps SaaS em qualquer dispositivo: **AppStream 2.0**. Dispositivos conectados: **IoT Core**.',
        },
      ],
      flow: {
        title: 'Pipeline de entrega contínua',
        w: 640,
        h: 270,
        nodes: [
          { id: 'dev', l: 'Desenvolvedor', s: 'envia o código', k: 'laptop', x: 74, y: 135 },
          { id: 'cb', l: 'CodeBuild', s: 'compila e testa', k: 'gear', x: 250, y: 135 },
          { id: 'cp', l: 'CodePipeline', s: 'orquestra as fases', k: 'plug', x: 420, y: 135 },
          { id: 'app', l: 'Aplicação', s: 'em produção', k: 'cloud', x: 570, y: 70 },
          { id: 'xr', l: 'X-Ray', s: 'rastreia e depura', k: 'eye', x: 570, y: 200 },
        ],
        links: [
          ['dev', 'cb'],
          ['cb', 'cp'],
          ['cp', 'app'],
          ['app', 'xr'],
        ],
        steps: [
          { t: 'O código chega ao pipeline.', on: ['dev', 'cb'], go: [['dev', 'cb', 'código']] },
          {
            t: 'O **CodeBuild** compila, testa e gera o pacote.',
            on: ['cb'],
            go: [['cb', 'cp', 'pacote']],
          },
          {
            t: 'O **CodePipeline** automatiza a implantação.',
            on: ['cp', 'app'],
            go: [['cp', 'app', 'deploy']],
          },
          {
            t: 'O **X-Ray** mostra o comportamento da aplicação e os gargalos.',
            on: ['app', 'xr'],
            go: [['app', 'xr', 'traces']],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Serviço e função',
        pairs: [
          ['AWS CodeBuild', 'Compila e testa o código'],
          ['AWS CodePipeline', 'Automatiza o CI/CD'],
          ['AWS X-Ray', 'Depuração e análise de desempenho'],
          ['AWS AppSync', 'API GraphQL gerenciada'],
          ['Amazon Connect', 'Central de atendimento com IA'],
          ['Amazon SES', 'Envio de e-mails em escala'],
          ['Amazon WorkSpaces', 'Desktop na nuvem'],
          ['AWS IoT Core', 'Conexão segura de dispositivos'],
        ],
      },
      check: [
        {
          q: 'A equipe precisa visualizar o comportamento de uma aplicação e depurar o desempenho. Qual serviço?',
          o: ['AWS X-Ray', 'AWS CodeBuild', 'Amazon SES', 'AWS Amplify'],
          a: 0,
          e: 'O **X-Ray** rastreia e analisa o desempenho.',
        },
        {
          q: 'Uma empresa quer uma central de atendimento com IA, roteamento e análise de chamadas. Qual serviço?',
          o: ['Amazon Connect', 'Amazon WorkSpaces', 'AWS IoT Core', 'Amazon AppStream 2.0'],
          a: 0,
          e: '**Amazon Connect**.',
        },
        {
          q: 'Quais opções são soluções de IoT? (Selecione DUAS.)',
          o: [
            'Câmeras de segurança inteligentes',
            'Sistemas de irrigação inteligentes',
            'Compilar código-fonte',
            'Enviar e-mail em massa',
          ],
          a: [0, 1],
          e: 'Dispositivos físicos conectados são **IoT**, gerenciados com o IoT Core.',
        },
      ],
      terms: [
        ['CI/CD', 'Integração e entrega contínuas.'],
        ['AWS X-Ray', 'Rastreamento e depuração de aplicações.'],
        ['Amazon Connect', 'Central de atendimento na nuvem.'],
        ['AWS IoT Core', 'Conexão segura de dispositivos IoT.'],
      ],
    },
    {
      id: 'l2',
      title: 'AWS Well-Architected Framework',
      goal: 'Explicar os seis pilares e a ferramenta Well-Architected Tool.',
      blocks: [
        'O **AWS Well-Architected Framework** é uma abordagem estruturada para criar arquiteturas seguras, de alto desempenho, resilientes e eficientes, com base nas boas práticas da AWS. A melhoria e a otimização são **contínuas**.',
        '### Os seis pilares',
        {
          t: 'table',
          head: ['Pilar', 'Foco'],
          rows: [
            [
              '**Excelência operacional**',
              'Operações, monitoramento, automação e melhoria contínua',
            ],
            ['**Segurança**', 'Proteger sistemas e dados: menor privilégio, integridade dos dados'],
            ['**Confiabilidade**', 'Planejar a recuperação e se adaptar a demandas que mudam'],
            [
              '**Eficiência de desempenho**',
              'Usar os recursos certos para o trabalho e ajustar conforme a necessidade',
            ],
            [
              '**Otimização de custos**',
              'Controlar e reduzir custos com provisionamento inteligente',
            ],
            ['**Sustentabilidade**', 'Design eficiente em energia e uso consciente de recursos'],
          ],
        },
        'A **AWS Well-Architected Tool** é um serviço **gratuito** que avalia e melhora workloads segundo os seis pilares, com análises e recomendações.',
        {
          t: 'exam',
          x: 'Os **6 pilares**: excelência operacional, segurança, confiabilidade, eficiência de desempenho, otimização de custos e **sustentabilidade**. "Infraestrutura como código e deploy automatizado" é **excelência operacional**.',
        },
      ],
      flow: {
        title: 'Floricultura online: um pilar de cada vez',
        w: 640,
        h: 270,
        nodes: [
          { id: 'arq', l: 'Arquitetura', s: 'EC2 + RDS + S3', k: 'cloud', x: 74, y: 135 },
          { id: 'op', l: 'Operações', s: 'Auto Scaling', k: 'gear', x: 280, y: 50 },
          { id: 'se', l: 'Segurança', s: 'IAM, criptografia', k: 'shield', x: 280, y: 135 },
          { id: 're', l: 'Confiabilidade', s: 'CloudWatch, multi-AZ', k: 'bell', x: 280, y: 220 },
          { id: 'pe', l: 'Desempenho', s: 'Compute Optimizer', k: 'chart', x: 510, y: 50 },
          { id: 'co', l: 'Custos', s: 'Budgets, Savings Plans', k: 'coin', x: 510, y: 135 },
          { id: 'su', l: 'Sustentável', s: 'menos desperdício', k: 'globe', x: 510, y: 220 },
        ],
        links: [
          ['arq', 'op'],
          ['arq', 'se'],
          ['arq', 're'],
          ['op', 'pe'],
          ['se', 'co'],
          ['re', 'su'],
        ],
        steps: [
          {
            t: '**Excelência operacional**: o EC2 Auto Scaling escala e se autorrecupera nos picos, como no Dia dos Namorados.',
            on: ['arq', 'op'],
            go: [['arq', 'op', 'automatiza']],
          },
          {
            t: '**Segurança**: patches, IAM de menor privilégio e criptografia dos dados dos clientes.',
            on: ['arq', 'se'],
            go: [['arq', 'se', 'protege']],
          },
          {
            t: '**Confiabilidade**: CloudWatch e várias AZs mantêm o site no ar.',
            on: ['arq', 're'],
            go: [['arq', 're', 'monitora']],
          },
          {
            t: '**Desempenho**: o Compute Optimizer ajusta o tamanho dos recursos.',
            on: ['op', 'pe'],
            go: [['op', 'pe', 'ajusta']],
          },
          {
            t: '**Custos**: instâncias spot, Savings Plans, Budgets e Cost Explorer.',
            on: ['se', 'co'],
            go: [['se', 'co', 'economiza']],
          },
          {
            t: '**Sustentabilidade**: menos desperdício, com acompanhamento no relatório de uso e custo.',
            on: ['re', 'su'],
            go: [['re', 'su', 'reduz']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Qual pilar?',
        buckets: [
          'Excelência operacional',
          'Segurança',
          'Confiabilidade',
          'Eficiência de desempenho',
          'Otimização de custos',
          'Sustentabilidade',
        ],
        items: [
          ['EC2 Auto Scaling e infraestrutura como código', 0],
          ['IAM de menor privilégio e criptografia', 1],
          ['Várias AZs e recuperação automática com CloudWatch', 2],
          ['AWS Compute Optimizer', 3],
          ['Instâncias spot, Savings Plans e Budgets', 4],
          ['Reduzir o desperdício de recursos e a energia usada', 5],
        ],
      },
      check: [
        {
          q: 'Uma equipe faz implantações manuais que geram indisponibilidade e ambientes inconsistentes. Que prática do Well-Architected ajuda?',
          o: [
            'Excelência operacional: automação e infraestrutura como código',
            'Sustentabilidade: apagar os logs',
            'Otimização de custos: reduzir a equipe',
            'Segurança: remover o IAM',
          ],
          a: 0,
          e: 'Automação e **infraestrutura como código** pertencem à **excelência operacional**.',
        },
        {
          q: 'Qual é a finalidade da AWS Well-Architected Tool?',
          o: [
            'Avaliar e melhorar workloads segundo os seis pilares',
            'Migrar bancos de dados',
            'Criar chaves de criptografia',
            'Transferir arquivos por SFTP',
          ],
          a: 0,
          e: 'Serviço **gratuito** de análise de workloads.',
        },
        {
          q: 'Qual destes é um dos seis pilares do Well-Architected?',
          o: ['Sustentabilidade', 'Escalabilidade geográfica', 'Migração', 'Governança de contas'],
          a: 0,
          e: 'O sexto pilar é **sustentabilidade**.',
        },
      ],
      terms: [
        ['Well-Architected Framework', 'Boas práticas da AWS organizadas em seis pilares.'],
        ['Well-Architected Tool', 'Serviço gratuito que avalia workloads pelos pilares.'],
        ['Excelência operacional', 'Pilar de operações, automação e melhoria contínua.'],
        ['Sustentabilidade', 'Pilar de eficiência de energia e de recursos.'],
      ],
    },
    {
      id: 'l3',
      title: 'Casos de uso: combinando serviços',
      goal: 'Ler arquiteturas reais que combinam serviços especializados.',
      blocks: [
        'Empresas reais combinam serviços. Três arquiteturas do curso:',
        {
          t: 'ul',
          items: [
            '**Back-end web sem servidor com X-Ray**: o **API Gateway** recebe e valida as requisições, aciona uma função **Lambda** que consulta o **DynamoDB**, e o **X-Ray** rastreia tudo para facilitar a depuração.',
            '**Site estático com formulário de contato**: o site fica no **S3**, o formulário chama o **API Gateway**, que aciona uma **Lambda** que envia um e-mail ao dono com o **SES**.',
            '**Suporte ao cliente com retorno de chamada**: ligações entram no IVR do **Amazon Connect** e textos chegam via CloudFront. Se a fila for longa, o cliente escolhe **receber retorno** ou trocar para texto, com uma função **Lambda**.',
          ],
        },
        {
          t: 'img',
          src: 'well-architected-modelo.png',
          cap: 'Arquitetura final da floricultura: CloudFront, Internet Gateway, ALB, Auto Scaling em duas AZs, RDS replicado, S3, IAM com MFA, Compute Optimizer, CloudWatch, Lambda, Cost Explorer e Budgets',
        },
        {
          t: 'tip',
          x: 'Na prova, identifique o **papel** de cada serviço no desenho: API Gateway recebe, Lambda executa, DynamoDB guarda, X-Ray rastreia, SES envia e-mail, Connect atende.',
        },
      ],
      flow: {
        title: 'Site estático com formulário de contato',
        w: 640,
        h: 270,
        nodes: [
          { id: 'cli', l: 'Cliente', s: 'preenche o formulário', k: 'user', x: 74, y: 135 },
          { id: 's3', l: 'Amazon S3', s: 'site estático', k: 'bucket', x: 240, y: 55 },
          { id: 'api', l: 'API Gateway', s: 'recebe e valida', k: 'plug', x: 270, y: 135 },
          { id: 'fn', l: 'Lambda', s: 'processa', k: 'fn', x: 420, y: 135 },
          { id: 'ses', l: 'Amazon SES', s: 'envia o e-mail', k: 'mail', x: 570, y: 135 },
        ],
        links: [
          ['cli', 's3'],
          ['cli', 'api'],
          ['api', 'fn'],
          ['fn', 'ses'],
        ],
        steps: [
          {
            t: 'O cliente abre o site estático hospedado no **S3**.',
            on: ['cli', 's3'],
            go: [['cli', 's3', 'página']],
          },
          {
            t: 'O formulário envia a mensagem ao **API Gateway**, que valida a requisição.',
            on: ['cli', 'api'],
            go: [['cli', 'api', 'POST']],
          },
          {
            t: 'O API Gateway invoca uma função **Lambda**.',
            on: ['api', 'fn'],
            go: [['api', 'fn', 'invoca']],
          },
          {
            t: 'A Lambda usa o **SES** para enviar o e-mail ao dono da empresa.',
            on: ['fn', 'ses'],
            go: [['fn', 'ses', 'e-mail']],
          },
        ],
      },
      game: {
        t: 'order',
        title: 'Back-end web sem servidor com X-Ray',
        items: [
          'O API Gateway recebe e valida a requisição',
          'Uma função Lambda é acionada',
          'A Lambda consulta o DynamoDB',
          'O X-Ray rastreia o caminho da requisição',
          'A resposta volta ao cliente',
        ],
      },
      check: [
        {
          q: 'No site estático com formulário de contato, qual serviço envia o e-mail ao proprietário?',
          o: [
            'Amazon SES, acionado por uma função Lambda',
            'Amazon S3 diretamente',
            'Amazon Connect',
            'AWS WorkSpaces',
          ],
          a: 0,
          e: 'A Lambda usa o **SES** para enviar o e-mail.',
        },
        {
          q: 'Em um back-end sem servidor, qual serviço rastreia as requisições entre API Gateway, Lambda e DynamoDB?',
          o: ['AWS X-Ray', 'Amazon Macie', 'AWS Backup', 'AWS Artifact'],
          a: 0,
          e: 'O **X-Ray** facilita a depuração distribuída.',
        },
      ],
      terms: [
        ['API Gateway', 'Recebe e valida requisições HTTP e aciona backends, como o Lambda.'],
        ['Sem servidor', 'Execução sem gerenciar servidores, como Lambda e DynamoDB.'],
        ['IVR', 'Resposta de voz interativa, usada no Amazon Connect.'],
      ],
    },
  ],
};
