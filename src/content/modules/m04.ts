// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m4: Module = {
  id: 'm4',
  n: 4,
  domain: 3,
  title: 'Alcance global',
  sub: 'Escolha de Região, borda, CloudFront, Route 53 e infraestrutura como código',
  blurb: 'Colocar a aplicação perto do usuário e criar ambientes inteiros com um arquivo.',
  lessons: [
    {
      id: 'l1',
      title: 'Como escolher uma Região',
      goal: 'Citar os quatro fatores que decidem a Região de uma aplicação.',
      blocks: [
        'Nem toda Região é igual. Quatro fatores para escolher onde implantar:',
        {
          t: 'ul',
          items: [
            '**Conformidade**: leis de proteção de dados variam por local (como o RGPD, na Europa) e podem exigir que os dados fiquem em um país. Esse fator costuma anular os demais.',
            '**Proximidade**: quanto mais perto dos usuários, menor a latência e melhor a resposta da aplicação.',
            '**Disponibilidade de recursos**: nem toda Região tem todos os serviços. Por exemplo, as Regiões **AWS GovCloud** atendem a requisitos de agências governamentais dos EUA.',
            '**Preços**: custos operacionais, impostos e incentivos fiscais fazem o mesmo serviço custar diferente entre Regiões.',
          ],
        },
        {
          t: 'exam',
          x: 'Dados **nunca saem da Região** sem a sua ação. A AWS não replica seus dados para outra Região por conta própria. Se a lei exige dados no Brasil, escolha a Região de São Paulo e pronto.',
        },
        {
          t: 'tip',
          x: 'Existe também a ideia de **AZs** dentro da Região. Para alta disponibilidade use várias AZs. Para alcance global use várias Regiões.',
        },
      ],
      game: {
        t: 'match',
        title: 'Situação e fator',
        pairs: [
          ['A lei exige que os dados fiquem no país', 'Conformidade'],
          ['Usuários reclamam de lentidão no Japão', 'Latência'],
          ['O mesmo serviço está mais barato em outra Região', 'Preço'],
          ['Um serviço novo ainda não existe na Região escolhida', 'Disponibilidade de serviços'],
        ],
      },
      check: [
        {
          q: 'Uma empresa precisa que os dados dos clientes permaneçam em um país específico por exigência legal. Qual fator de escolha de Região vem primeiro?',
          o: ['Latência', 'Preço', 'Conformidade com a governança de dados', 'Número de AZs'],
          a: 2,
          e: 'Requisitos legais anulam os outros fatores. **Conformidade** vem em primeiro lugar.',
          d: 2,
        },
      ],
      terms: [
        [
          'Fatores de escolha de Região',
          'Conformidade, latência, preço e disponibilidade de serviços.',
        ],
        ['Soberania de dados', 'Dados ficam na Região escolhida, a menos que o cliente os mova.'],
      ],
    },
    {
      id: 'l2',
      title: 'Borda, CloudFront e Route 53',
      goal: 'Explicar como conteúdo e DNS chegam mais rápido ao usuário.',
      blocks: [
        'Implantar em várias Regiões e várias AZs dá três vantagens que a prova costuma diferenciar:',
        {
          t: 'ul',
          items: [
            '**Alta disponibilidade**: operar continuamente, suportando a falha de componentes sem tempo de inatividade significativo.',
            '**Agilidade**: adaptar-se rápido a mudanças de requisitos ou de mercado, implantando serviços depressa.',
            '**Elasticidade**: aumentar ou reduzir recursos **automaticamente** conforme a demanda.',
          ],
        },
        'Além das Regiões, a AWS tem centenas de **locais de borda** (edge locations), mais perto das pessoas. Eles guardam conteúdo em cache e formam a rede de entrega de conteúdo (CDN) da AWS.',
        {
          t: 'table',
          head: ['Serviço', 'O que faz', 'Pista de prova'],
          rows: [
            [
              'Amazon CloudFront',
              'CDN: guarda cópias do conteúdo (cache) nos locais de borda para entrega com baixa latência.',
              'Sites e vídeos rápidos no mundo todo',
            ],
            [
              'Amazon Route 53',
              'DNS escalável e altamente disponível. Também faz roteamento por latência, falha, peso e geolocalização, e registra domínios.',
              'Traduzir nome em IP e direcionar usuários',
            ],
            [
              'AWS Global Accelerator',
              'Usa a rede global da AWS para encaminhar o tráfego ao melhor endpoint.',
              'Desempenho e failover para IPs fixos',
            ],
            [
              'AWS Local Zones',
              'Extensão de uma Região mais perto de grandes cidades.',
              'Latência de milissegundos para um centro urbano',
            ],
            [
              'AWS Outposts',
              'Hardware AWS no seu data center.',
              'Nuvem híbrida com as mesmas APIs',
            ],
          ],
        },
        {
          t: 'exam',
          x: '"CDN", "cache perto do usuário" e "conteúdo estático global" são **CloudFront**. "DNS" é **Route 53**.',
        },
      ],
      flow: {
        title: 'Um usuário abre o site',
        h: 270,
        nodes: [
          { id: 'u', l: 'Usuário', s: 'Lisboa', k: 'user', x: 65, y: 135 },
          { id: 'dns', l: 'Route 53', s: 'DNS', k: 'globe', x: 215, y: 135 },
          { id: 'cf', l: 'CloudFront', s: 'borda próxima', k: 'cloud', x: 385, y: 135 },
          { id: 'o', l: 'Origem', s: 'S3 ou ALB na Região', k: 'bucket', x: 565, y: 135 },
        ],
        links: [
          ['u', 'dns'],
          ['u', 'cf'],
          ['cf', 'o'],
        ],
        steps: [
          {
            t: 'O usuário digita o endereço. O **Route 53** traduz o nome em um destino (o CloudFront).',
            on: ['u', 'dns'],
            go: [
              ['u', 'dns', 'nome?'],
              ['dns', 'u', 'IP'],
            ],
          },
          {
            t: 'O pedido vai ao local de **borda** mais próximo. Primeira vez: o conteúdo ainda não está em cache.',
            on: ['u', 'cf'],
            go: [['u', 'cf', 'GET']],
          },
          {
            t: 'O CloudFront busca na **origem** e guarda uma cópia.',
            on: ['cf', 'o'],
            go: [
              ['cf', 'o', 'busca'],
              ['o', 'cf', 'arquivo'],
            ],
          },
          {
            t: 'Próximos usuários da região recebem direto do **cache**, com baixa latência e menos carga na origem.',
            on: ['u', 'cf'],
            go: [['cf', 'u', 'cache']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Qual serviço de borda?',
        buckets: ['CloudFront', 'Route 53', 'Outposts / Local Zones'],
        items: [
          ['Entregar vídeos com cache perto dos espectadores', 0],
          ['Traduzir nome de domínio em endereço IP', 1],
          ['Rodar AWS dentro do data center da empresa', 2],
          ['Roteamento por latência e failover de DNS', 1],
          ['Reduzir carga na origem guardando conteúdo estático', 0],
          ['Latência de milissegundos em uma grande cidade', 2],
        ],
      },
      check: [
        {
          q: 'Um site de notícias entrega imagens e vídeos para leitores no mundo todo e quer baixa latência. Qual serviço ajuda?',
          o: ['Amazon CloudFront', 'AWS Direct Connect', 'Amazon RDS', 'AWS Batch'],
          a: 0,
          e: 'O **CloudFront** guarda cópias do conteúdo em locais de borda.',
        },
      ],
      terms: [
        ['Amazon CloudFront', 'CDN: entrega conteúdo de locais de borda com baixa latência.'],
        ['Amazon Route 53', 'Serviço de DNS e registro de domínios com políticas de roteamento.'],
        ['Local de borda', 'Ponto de presença perto do usuário, usado por CloudFront e Route 53.'],
        [
          'AWS Global Accelerator',
          'Direciona o tráfego pela rede global da AWS para o melhor endpoint.',
        ],
      ],
    },
    {
      id: 'l3',
      title: 'Infraestrutura como código e automação',
      goal: 'Explicar o que é IaC e onde entram CloudFormation e Elastic Beanstalk.',
      blocks: [
        'Criar tudo clicando no console funciona uma vez. Para repetir em outra Região ou ambiente, o ideal é **descrever a infraestrutura em um arquivo** e deixar a AWS construir. Isso é **infraestrutura como código (IaC)**.',
        {
          t: 'ul',
          items: [
            '**AWS CloudFormation**: você escreve um **template** (JSON ou YAML) e a AWS cria uma **stack** com todos os recursos. Repetível, versionável e fácil de apagar.',
            '**AWS CDK**: define a infraestrutura em linguagens como TypeScript e Python, e gera os templates.',
            '**AWS Elastic Beanstalk**: você envia o código e ele cuida do ambiente (EC2, balanceador, Auto Scaling).',
            '**AWS Systems Manager**: gerenciar e automatizar tarefas em frotas de instâncias.',
          ],
        },
        '### Quatro formas de falar com a AWS, e quando usar cada uma',
        {
          t: 'table',
          head: ['Forma', 'Melhor para', 'Exemplo de uso'],
          rows: [
            [
              'Console de Gerenciamento',
              'Quem está começando ou tem pouca experiência em desenvolvimento',
              'Painéis de faturamento e custos; serviços visuais como QuickSight e Neptune',
            ],
            [
              'AWS CLI',
              'Automatizar tarefas por linha de comando e scripts',
              'Script para fazer backups de rotina de volumes do Amazon EBS',
            ],
            [
              'AWS SDKs',
              'Integrar serviços da AWS ao código da sua aplicação, em várias linguagens',
              'A aplicação grava dados de usuários no Amazon S3',
            ],
            [
              'Infraestrutura como código (CloudFormation)',
              'Ambientes repetíveis e consistentes, em várias contas e Regiões',
              'Pipelines CI/CD (DevOps) e escalar instâncias EC2 em aplicações multirregionais',
            ],
          ],
        },
        {
          t: 'tip',
          x: 'CLI e SDKs formam o **acesso programático** e são voltados a quem programa. Tudo, no fim, são **chamadas às APIs da AWS**.',
        },
        {
          t: 'exam',
          x: '"Provisionar a mesma infraestrutura de forma repetível em várias Regiões" é **CloudFormation**. "Só quero subir minha aplicação" é **Elastic Beanstalk**.',
        },
      ],
      game: {
        t: 'order',
        title: 'CloudFormation, do template ao ambiente',
        items: [
          'Escrever o template em YAML ou JSON',
          'Enviar o template ao CloudFormation',
          'O CloudFormation cria a stack',
          'Os recursos são provisionados na ordem das dependências',
          'Atualizar ou excluir a stack para mudar ou apagar tudo',
        ],
      },
      check: [
        {
          q: 'Uma equipe quer criar o mesmo ambiente em três Regiões, de forma repetível e versionada. O que usar?',
          o: ['AWS CloudFormation', 'Amazon CloudFront', 'AWS Budgets', 'Amazon SNS'],
          a: 0,
          e: 'Templates do **CloudFormation** descrevem a infraestrutura como código.',
        },
      ],
      terms: [
        [
          'Infraestrutura como código',
          'Descrever recursos em arquivos para criá-los de forma automática e repetível.',
        ],
        ['AWS CloudFormation', 'Cria recursos a partir de templates JSON ou YAML (stacks).'],
        ['AWS CDK', 'Define infraestrutura usando linguagens de programação.'],
      ],
    },
  ],
};
