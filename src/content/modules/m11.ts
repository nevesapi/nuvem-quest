// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m11: Module = {
  id: 'm11',
  n: 11,
  domain: 4,
  title: 'Preços e suporte',
  sub: 'Modelos de preço, nível gratuito, ferramentas de custo, planos de suporte e Marketplace',
  blurb: 'Só 12% da prova, mas são pontos fáceis para quem decora as pistas.',
  lessons: [
    {
      id: 'l1',
      title: 'Conceitos de definição de preço da AWS',
      goal: 'Descrever os três conceitos de preço e identificar os fatores determinantes de custo.',
      blocks: [
        'A AWS adota uma abordagem de **pagamento conforme o uso** para a grande maioria dos serviços: você paga só pelos serviços individuais de que precisa, pelo tempo que os utiliza, **sem contratos de longo prazo nem licenciamento complexo**.',
        '### Os três conceitos de preço',
        {
          t: 'table',
          head: ['Conceito', 'Como funciona', 'Ideal para'],
          rows: [
            [
              '**Pagamento conforme o uso**',
              'Paga só pelos recursos que realmente consome, sem custos iniciais nem compromissos de longo prazo. Reduz o risco de superprovisionamento ou falta de capacidade.',
              'Cargas de trabalho variáveis ou necessidades incertas',
            ],
            [
              '**Economia com um compromisso**',
              'Ao se comprometer com um nível de uso por **um ou três anos**, há descontos significativos. Em serviços de computação, o **Savings Plans** dá economia em relação ao preço sob demanda.',
              'Cargas de trabalho em estado estável',
            ],
            [
              '**Pague menos usando mais**',
              'Descontos por **volume**: em alguns serviços o preço é definido em **níveis**, e quanto mais se usa, menos se paga por unidade.',
              'Uso crescente (economia de escala)',
            ],
          ],
        },
        '### Fatores determinantes de custo',
        'O preço varia conforme a categoria ou tipo de serviço, a configuração, a **Região AWS** e o modelo de preço escolhido. Cada serviço cobra de um jeito, então confira a guia de preços na página do serviço. Mesmo assim, há **três fatores fundamentais**:',
        {
          t: 'table',
          head: ['Fator', 'Como gera custo'],
          rows: [
            [
              '**Computação**',
              'Paga por período (hora ou segundo), desde o momento em que lança o recurso até parar a instância, a menos que haja reserva com custo previamente acordado.',
            ],
            [
              '**Armazenamento**',
              'Depende da quantidade provisionada ou usada. No Amazon S3 o custo é **hierárquico** (otimize conforme a frequência de acesso) e há seis componentes: armazenamento, recuperação e solicitações, transferência e aceleração, gerenciamento e análise, replicação e processamento com S3 Object Lambda.',
            ],
            [
              '**Transferência de dados de saída**',
              'Na maioria dos casos **não há cobrança** pela transferência de **entrada** nem entre serviços da AWS **na mesma Região** (há exceções). A saída é agregada e cobrada por GB: quanto mais dados, menos por GB.',
            ],
          ],
        },
        {
          t: 'tip',
          x: 'Cenário do material: uma ONG usa uma instância **EC2** (t4g.nano, escolhida entre mais de 500 tipos) com volume **EBS** e envia dados para análise fora da instância. O tipo da instância pesa em **computação**, a capacidade do EBS em **armazenamento** e o envio para a internet ou outra Região é **transferência de saída**.',
        },
        {
          t: 'exam',
          x: 'Pergunta clássica: "principais fatores de custo?" Resposta: **computação, armazenamento e transferência de dados (de saída)**. Transferência de entrada normalmente é gratuita. "Compromisso de 1 ou 3 anos para economizar" é **Savings Plans** (e instâncias reservadas).',
        },
        {
          t: 'warn',
          x: 'Preços, regras do nível gratuito (Free Tier) e planos de suporte da AWS podem mudar. Os valores e as regras deste módulo seguem o material do curso. Antes de decidir qualquer coisa, confira sempre as páginas oficiais de preços, do nível gratuito e do AWS Support. Ligue um alerta de orçamento na sua conta.',
        },
      ],
      flow: {
        title: 'De onde vem a fatura de uma instância EC2',
        w: 640,
        h: 270,
        nodes: [
          { id: 'ec2', l: 'Instância EC2', s: 'aplicação de doações', k: 'ec2', x: 80, y: 135 },
          { id: 'cmp', l: 'Computação', s: 'tipo e tempo de uso', k: 'server', x: 310, y: 45 },
          { id: 'sto', l: 'Armazenamento', s: 'volume EBS', k: 'db', x: 310, y: 135 },
          { id: 'out', l: 'Dados de saída', s: 'para fora', k: 'globe', x: 310, y: 225 },
          { id: 'bill', l: 'Fatura', s: 'pague pelo que usar', k: 'coin', x: 540, y: 135 },
        ],
        links: [
          ['ec2', 'cmp'],
          ['ec2', 'sto'],
          ['ec2', 'out'],
          ['cmp', 'bill'],
          ['sto', 'bill'],
          ['out', 'bill'],
        ],
        steps: [
          {
            t: 'Uma organização sem fins lucrativos lança uma **instância EC2** para sua aplicação.',
            on: ['ec2'],
          },
          {
            t: '**Computação**: o tipo da instância (CPU e memória) e o tempo ligada, por hora ou por segundo.',
            on: ['ec2', 'cmp'],
            go: [['ec2', 'cmp', 'tempo']],
          },
          {
            t: '**Armazenamento**: o volume EBS é cobrado pela capacidade configurada.',
            on: ['ec2', 'sto'],
            go: [['ec2', 'sto', 'GB']],
          },
          {
            t: '**Transferência de saída**: dados enviados para outra fonte da internet ou Região AWS são cobrados por GB. A entrada normalmente é gratuita.',
            on: ['ec2', 'out'],
            go: [['ec2', 'out', 'saída']],
          },
          {
            t: 'Os três fatores se somam na fatura, que só cobra o que foi usado.',
            on: ['cmp', 'sto', 'out', 'bill'],
            go: [
              ['cmp', 'bill', ''],
              ['sto', 'bill', ''],
              ['out', 'bill', ''],
            ],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Qual fator de custo?',
        buckets: ['Computação', 'Armazenamento', 'Transferência de saída'],
        items: [
          ['Escolher a instância t4g.nano entre os tipos do EC2', 0],
          ['Pagar por segundo de uso da instância', 0],
          ['Capacidade configurada de um volume EBS', 1],
          ['Camada de custo do S3 conforme a frequência de acesso', 1],
          ['Visitantes baixando objetos de um site estático no S3', 2],
          ['Dados enviados da instância EC2 para outra Região', 2],
        ],
      },
      check: [
        {
          q: 'Qual resposta MELHOR descreve os principais fatores determinantes do custo na AWS?',
          o: [
            'Computação, armazenamento e transferência de dados',
            'Apenas computação',
            'Computação, armazenamento, banco de dados, redes, migração e transferência',
            'Apenas armazenamento',
          ],
          a: 0,
          e: 'Existem fatores em várias categorias, mas os três fundamentais são **computação, armazenamento e transferência de dados**.',
        },
        {
          q: 'Um cliente se compromete a usar um nível de computação por 1 ou 3 anos para ganhar desconto. Qual conceito de preço é esse?',
          o: [
            'Economia com um compromisso (Savings Plans)',
            'Pagamento conforme o uso',
            'Pague menos usando mais',
            'Transferência de dados de entrada',
          ],
          a: 0,
          e: 'Compromisso de **um ou três anos** gera desconto: é o **Savings Plans**, bom para cargas estáveis.',
        },
        {
          q: 'Quais transferências de dados normalmente NÃO são cobradas? (Selecione DUAS.)',
          o: [
            'Transferência de dados de entrada',
            'Transferência entre serviços da AWS na mesma Região',
            'Transferência de saída para a internet',
            'Transferência de saída para outra Região',
          ],
          a: [0, 1],
          e: 'Na maioria dos casos, a **entrada** e a transferência **na mesma Região** não têm cobrança. A saída é cobrada por GB.',
        },
      ],
      terms: [
        [
          'Pagamento conforme o uso',
          'Paga só pelo que consome, sem custo inicial nem compromisso de longo prazo.',
        ],
        [
          'Savings Plans',
          'Desconto sobre o preço sob demanda em troca de compromisso de um ou três anos.',
        ],
        ['Preço em níveis', 'Quanto mais se usa, menor o preço por unidade.'],
        [
          'Transferência de dados de saída',
          'Dados que saem da AWS para a internet ou outra Região. Cobrada por GB.',
        ],
      ],
    },
    {
      id: 'l2',
      title: 'Serviços de preços e cobrança',
      goal: 'Diferenciar AWS Organizations, Billing Dashboard, AWS Budgets, Cost Explorer e a Calculadora de Preços da AWS.',
      blocks: [
        'Com uma única conta, tudo vem na mesma fatura, todo mês. Com o **faturamento consolidado** há várias contas: uma **principal** e as demais **vinculadas** (por departamento, projeto ou time). A fatura vai só para o titular da conta principal, que enxerga todo o gasto da organização. Isso é feito com o **AWS Organizations**: gerenciamento centralizado, **descontos** e segurança aprimorada.',
        {
          t: 'table',
          head: ['Serviço', 'O que faz', 'Casos de uso'],
          rows: [
            [
              '**AWS Organizations**',
              'Gerenciamento e governança centralizados: criar, agrupar e gerenciar contas, aplicar políticas de segurança no nível da conta e **consolidar o faturamento** com um único método de pagamento.',
              'Consolidar várias contas em uma organização central. Implementar políticas em toda a organização.',
            ],
            [
              '**Painel do Gerenciamento de Faturamento e Custos (Billing Dashboard)**',
              'Mostra cobranças atuais, uso, previsões e detalhamentos. Também gerencia pagamentos e faturas.',
              'Visualizar os gastos mensais. Configurar métodos de pagamento.',
            ],
            [
              '**AWS Budgets**',
              'Define orçamentos personalizados (custos, uso, cobertura de Savings Plans e RIs) e **envia alertas** quando os limites são excedidos.',
              'Alertar quando custos projetados passarem do limite. Prever gastos pela tendência de uso.',
            ],
            [
              '**AWS Cost Explorer**',
              'Visualiza, analisa e gerencia custos e uso com grafos, relatórios e previsões interativos. Dá recomendações de instâncias reservadas.',
              'Analisar tendências históricas. Prever custos futuros pelos padrões de uso.',
            ],
            [
              '**Calculadora de Preços da AWS**',
              'Ferramenta de planejamento na web para criar **estimativas** (tipos de instância, armazenamento, volume de transferência).',
              'Estimar custos **antes** da implantação. Comparar serviços e configurações.',
            ],
          ],
        },
        {
          t: 'tip',
          x: '**Tags** são metadados nos recursos (por exemplo, `dev`). Com elas você agrupa recursos, cria orçamentos por tag no Budgets e detalha custos por projeto, departamento ou ambiente no Cost Explorer.',
        },
        {
          t: 'exam',
          x: '**Alerta quando o custo passar de um limite** é **AWS Budgets**. **Analisar gastos passados e tendências** é **Cost Explorer**. **Estimar antes de implantar** é **Calculadora de Preços**. **Fatura única de várias contas** é **AWS Organizations**.',
        },
      ],
      flow: {
        title: 'Faturamento consolidado com AWS Organizations',
        w: 640,
        h: 270,
        groups: [{ l: 'AWS Organizations', x: 150, y: 8, w: 480, h: 254 }],
        nodes: [
          { id: 'fat', l: 'Fatura única', s: 'um método de pagamento', k: 'coin', x: 70, y: 135 },
          { id: 'pri', l: 'Conta principal', s: 'recebe a fatura', k: 'building', x: 265, y: 135 },
          { id: 'a', l: 'Conta A', s: 'departamento', k: 'box', x: 480, y: 50 },
          { id: 'b', l: 'Conta B', s: 'projeto', k: 'box', x: 480, y: 135 },
          { id: 'c', l: 'Conta C', s: 'time', k: 'box', x: 480, y: 220 },
        ],
        links: [
          ['a', 'pri'],
          ['b', 'pri'],
          ['c', 'pri'],
          ['pri', 'fat'],
        ],
        steps: [
          {
            t: 'A organização tem uma conta **principal** e contas **vinculadas**, separadas como fizer sentido (departamento, projeto, time).',
            on: ['pri', 'a', 'b', 'c'],
            grp: [0],
          },
          {
            t: 'Cada conta vinculada usa serviços e gera seus próprios custos.',
            on: ['a', 'b', 'c'],
            go: [
              ['a', 'pri', 'custos'],
              ['b', 'pri', 'custos'],
              ['c', 'pri', 'custos'],
            ],
          },
          {
            t: 'Os custos são **consolidados** na conta principal, que tem uma visão clara e detalhada de todo o gasto.',
            on: ['pri'],
          },
          {
            t: 'A fatura da AWS é enviada **apenas ao titular da conta principal**, com um único método de pagamento. Benefícios: gerenciamento centralizado, descontos e segurança aprimorada.',
            on: ['pri', 'fat'],
            go: [['pri', 'fat', 'fatura']],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Necessidade e serviço',
        pairs: [
          ['Receber alerta quando os custos projetados passarem do limite', 'AWS Budgets'],
          ['Analisar tendências históricas de gasto e prever custos', 'AWS Cost Explorer'],
          ['Estimar o custo antes de implantar uma arquitetura', 'Calculadora de Preços da AWS'],
          ['Consolidar várias contas em uma só fatura', 'AWS Organizations'],
          [
            'Ver o gasto previsto do mês e gerenciar métodos de pagamento',
            'Painel de Faturamento e Custos',
          ],
        ],
      },
      check: [
        {
          q: 'Uma agência quer ser notificada quando os custos excederem um limite em um mês. Qual serviço usar?',
          o: [
            'AWS Budgets',
            'AWS Cost Explorer',
            'AWS Organizations',
            'Calculadora de Preços da AWS',
          ],
          a: 0,
          e: 'O **AWS Budgets** define orçamentos e envia **alertas** quando os limites são excedidos.',
        },
        {
          q: 'Qual ferramenta permite estimar o custo de uma arquitetura antes de implantá-la?',
          o: [
            'Calculadora de Preços da AWS',
            'AWS Cost Explorer',
            'AWS Budgets',
            'Painel de Faturamento',
          ],
          a: 0,
          e: 'A **Calculadora de Preços** cria estimativas a partir de configurações (instâncias, armazenamento, transferência).',
        },
        {
          q: 'Qual serviço permite consolidar o faturamento de várias contas com um único método de pagamento?',
          o: ['AWS Organizations', 'AWS Budgets', 'AWS Cost Explorer', 'AWS Marketplace'],
          a: 0,
          e: 'O **AWS Organizations** agrupa contas e consolida o faturamento.',
        },
      ],
      terms: [
        [
          'AWS Organizations',
          'Gerenciamento centralizado de contas, políticas e faturamento consolidado.',
        ],
        [
          'Faturamento consolidado',
          'Várias contas vinculadas com uma fatura enviada à conta principal.',
        ],
        ['AWS Budgets', 'Orçamentos personalizados com alertas de custo, uso e cobertura.'],
        ['AWS Cost Explorer', 'Análise e previsão de custos e uso com grafos e relatórios.'],
        ['Calculadora de Preços da AWS', 'Estimativa de custos antes da implantação.'],
        ['Tag', 'Metadado nos recursos para agrupar, orçar e alocar custos.'],
      ],
    },
    {
      id: 'l3',
      title: 'Planos da solução AWS Support',
      goal: 'Diferenciar os planos de suporte, o papel do TAM e as opções de autossuporte.',
      blocks: [
        'Cada plano se baseia no anterior, com ferramentas mais avançadas, suporte personalizado e tempos de resposta mais rápidos.',
        {
          t: 'table',
          head: ['Plano', 'Indicado para', 'Tempos de resposta', 'Trusted Advisor', 'TAM'],
          rows: [
            [
              '**Basic**',
              'Todos os clientes (sem custo)',
              'Sem suporte técnico de casos',
              'Principais verificações',
              'Não',
            ],
            [
              '**Developer**',
              'Experimentar ou testar na AWS',
              '< 24 h orientação geral, < 12 h sistema comprometido',
              'Principais verificações',
              'Não',
            ],
            [
              '**Business**',
              'Nível mínimo recomendado para **produção**',
              '< 4 h produção comprometida, < 1 h produção inativa',
              'Conjunto **completo**',
              'Não',
            ],
            [
              '**Enterprise On-Ramp** ("Empresarial Rápido")',
              'Cargas críticas de produção e negócios',
              '< 30 min sistema essencial inativo',
              'Conjunto completo',
              '**Pool** de TAMs',
            ],
            [
              '**Enterprise**',
              'Cargas críticas para o negócio e missão crítica',
              '< 15 min sistema de missão crítica inativo',
              'Completo, com recomendações priorizadas pela equipe de contas',
              'TAM **designado**',
            ],
          ],
        },
        'O Basic inclui documentação, whitepapers e **AWS re:Post**. O Developer permite abrir casos por e-mail com o atendimento. O Business adiciona contato por telefone e acesso a gerenciamento de eventos de infraestrutura, por taxa extra, para planejar grandes lançamentos ou campanhas.',
        '### O technical account manager (TAM)',
        'Está nos planos **Enterprise On-Ramp** (pool de TAMs) e **Enterprise** (TAM designado). É o principal ponto de contato na AWS: dá orientação especializada, ajuda a otimizar arquiteturas, gerenciar custos e conecta você a programas e especialistas da AWS.',
        '### Outros recursos para a jornada na nuvem',
        {
          t: 'ul',
          items: [
            '**AWS re:Post**: plataforma de perguntas e respostas da comunidade. Abriga o **AWS Knowledge Center**, com artigos e vídeos sobre as dúvidas mais frequentes.',
            '**Centro de Confiança e Segurança da AWS**: informa como denunciar atividades ou conteúdos suspeitos de abuso.',
            '**Arquitetos de soluções (SAs)**: orientação arquitetônica e práticas recomendadas para clientes **Business e Enterprise**.',
            '**AWS Professional Services**: consultoria baseada em projetos (migrações complexas, auditorias de segurança, ajuste de desempenho).',
            '**Autossuporte**: guias do usuário, guias de SDK, blogs e whitepapers.',
          ],
        },
        {
          t: 'exam',
          x: '**Produção** = no mínimo **Business**. **Conjunto completo do Trusted Advisor** a partir do Business. **TAM** só em On-Ramp e Enterprise. Tempos para memorizar: Developer 24 h/12 h, Business 4 h/1 h, On-Ramp 30 min, Enterprise 15 min.',
        },
        {
          t: 'warn',
          x: '**Atualização importante:** em dezembro de 2025 a AWS anunciou novos planos pagos: **Business Support+**, **Enterprise Support** e **Unified Operations**. O Developer, o Business clássico e o Enterprise On-Ramp continuam para clientes atuais até 1º de janeiro de 2027. O guia do exame CLF-C02 que consultei ainda cita Developer, Business, Enterprise On-Ramp e Enterprise, e este site segue esses nomes. Nos planos novos, o tempo de resposta para casos críticos é de 30 min (Business Support+), 15 min (Enterprise Support) e 5 min (Unified Operations). Estude os dois conjuntos de nomes e confira o guia oficial perto da prova.',
        },
        {
          t: 'warn',
          x: '**Free Tier mudou em 15/07/2025:** contas novas escolhem entre um **plano gratuito** (até 6 meses ou até acabar o crédito) e um plano pago, com US$ 100 de crédito e até mais US$ 100 por atividades no console. Contas criadas antes dessa data continuam no modelo antigo (12 meses grátis, sempre grátis e testes curtos). O material do curso descreve o modelo antigo, que ainda é a base conceitual das perguntas.',
        },
        {
          t: 'warn',
          x: 'Os planos de suporte, seus nomes e tempos de resposta podem mudar. Os dados acima seguem o material do curso: confirme a lista atual e os preços na página oficial do AWS Support antes de contratar ou fazer a prova.',
        },
      ],
      flow: {
        title: 'Planos de suporte: cada um se baseia no anterior',
        w: 640,
        h: 270,
        nodes: [
          { id: 'bas', l: 'Basic', s: 'gratuito', k: 'user', x: 70, y: 70 },
          { id: 'dev', l: 'Developer', s: '< 12 h', k: 'laptop', x: 195, y: 70 },
          { id: 'bus', l: 'Business', s: '< 1 h', k: 'building', x: 320, y: 70 },
          { id: 'onr', l: 'On-Ramp', s: '< 30 min', k: 'shield', x: 445, y: 70 },
          { id: 'ent', l: 'Enterprise', s: '< 15 min', k: 'lock', x: 570, y: 70 },
          { id: 'tam', l: 'TAM', s: 'contato principal', k: 'user', x: 508, y: 215 },
        ],
        links: [
          ['bas', 'dev'],
          ['dev', 'bus'],
          ['bus', 'onr'],
          ['onr', 'ent'],
          ['onr', 'tam'],
          ['ent', 'tam'],
        ],
        steps: [
          {
            t: '**Basic**: todos os clientes, sem custo. Documentação, whitepapers, re:Post e principais verificações do Trusted Advisor.',
            on: ['bas'],
          },
          {
            t: '**Developer**: experimentar ou testar. Resposta em menos de 24 h (orientação geral) e menos de 12 h (sistema comprometido).',
            on: ['bas', 'dev'],
            go: [['bas', 'dev', '+ casos']],
          },
          {
            t: '**Business**: mínimo para **produção**. Menos de 4 h (comprometida) e menos de 1 h (inativa). Trusted Advisor completo.',
            on: ['dev', 'bus'],
            go: [['dev', 'bus', '+ produção']],
          },
          {
            t: '**Enterprise On-Ramp**: cargas críticas. Menos de 30 min com sistema essencial inativo e um pool de TAMs.',
            on: ['bus', 'onr', 'tam'],
            go: [
              ['bus', 'onr', '+ TAMs'],
              ['onr', 'tam', ''],
            ],
          },
          {
            t: '**Enterprise**: missão crítica. Menos de 15 min e um TAM designado para orientação consultiva.',
            on: ['onr', 'ent', 'tam'],
            go: [
              ['onr', 'ent', '+ TAM'],
              ['ent', 'tam', ''],
            ],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Qual plano de suporte?',
        buckets: ['Basic', 'Developer', 'Business', 'Enterprise On-Ramp ou Enterprise'],
        items: [
          ['Incluído para todos os clientes, sem custo', 0],
          ['Recomendado para experimentar ou testar na AWS', 1],
          ['Resposta em menos de 12 h com sistema comprometido', 1],
          ['Nível mínimo recomendado para workloads de produção', 2],
          ['Menos de 1 hora quando o sistema de produção está inativo', 2],
          ['Pool de TAMs ou TAM designado', 3],
          ['Menos de 15 minutos para sistema de missão crítica inativo', 3],
        ],
      },
      check: [
        {
          q: 'Uma empresa quer suporte para incidentes com resposta em 12 a 24 horas, orientação geral e Trusted Advisor com principais verificações, sem TAM. Qual plano?',
          o: ['Developer Support', 'Business Support', 'Enterprise Support', 'Basic Support'],
          a: 0,
          e: 'O **Developer** responde em < 24 h (orientação geral) e < 12 h (sistema comprometido), com principais verificações.',
        },
        {
          q: 'Qual é o nível mínimo de suporte recomendado para workloads de produção?',
          o: ['Business Support', 'Basic Support', 'Developer Support', 'Nenhum, o Basic basta'],
          a: 0,
          e: '**Business** é o nível mínimo recomendado para produção.',
        },
        {
          q: 'Quais planos incluem um technical account manager (TAM)? (Selecione DUAS.)',
          o: ['Enterprise On-Ramp', 'Enterprise', 'Business', 'Developer'],
          a: [0, 1],
          e: 'On-Ramp tem um **pool** de TAMs e o Enterprise um TAM **designado**.',
        },
        {
          q: 'Onde um cliente pode fazer perguntas à comunidade e consultar artigos do Knowledge Center?',
          o: [
            'AWS re:Post',
            'AWS Professional Services',
            'AWS Budgets',
            'Centro de Confiança e Segurança',
          ],
          a: 0,
          e: 'O **AWS re:Post** é a plataforma de perguntas e respostas e abriga o **Knowledge Center**.',
        },
      ],
      terms: [
        [
          'Basic Support',
          'Incluído para todos. Documentação, whitepapers, re:Post e principais verificações do Trusted Advisor.',
        ],
        [
          'Developer Support',
          'Para teste e experimentação. Resposta < 24 h, ou < 12 h com sistema comprometido.',
        ],
        ['Business Support', 'Mínimo para produção. < 4 h e < 1 h. Trusted Advisor completo.'],
        ['Enterprise On-Ramp', 'Cargas críticas. < 30 min e pool de TAMs.'],
        ['Enterprise Support', 'Missão crítica. < 15 min e TAM designado.'],
        ['TAM', 'Technical account manager: contato principal e orientação proativa.'],
        ['AWS re:Post', 'Perguntas e respostas da comunidade. Abriga o Knowledge Center.'],
        ['AWS Professional Services', 'Consultoria baseada em projetos.'],
      ],
    },
    {
      id: 'l4',
      title: 'AWS Marketplace e Rede de Parceiros da AWS',
      goal: 'Descrever o AWS Marketplace e o papel e os benefícios da Rede de Parceiros da AWS (APN).',
      blocks: [
        'O **AWS Marketplace** é um catálogo digital selecionado, com milhares de ofertas de **fornecedores independentes de software (ISVs)**. Você pode **encontrar, testar, comprar, implantar e gerenciar** software de terceiros que roda na AWS. Cada oferta traz detalhes de preço e avaliações de outros clientes.',
        {
          t: 'ul',
          items: [
            '**Software como serviço (SaaS)**: aplicações de negócios, ferramentas de marketing e de colaboração.',
            '**Machine learning e IA**: modelos predefinidos e algoritmos para treinar modelos personalizados.',
            '**Dados e analytics**: plataformas de business intelligence e ferramentas de integração de dados.',
            'Também é possível explorar por **setor e caso de uso**.',
          ],
        },
        'Benefícios: ajuda a reduzir o custo total de propriedade e acelerar a inovação, simplifica a aquisição, permite implantar e escalar rapidamente e **consolida o faturamento na conta AWS**. Há opções gratuitas e pagas, com preços flexíveis como pagamento conforme o uso e assinaturas anuais.',
        '### Rede de Parceiros da AWS (APN)',
        'Comunidade **global** que usa tecnologias, programas, experiência e ferramentas da AWS para criar soluções e serviços para clientes. Exemplo: uma varejista hospeda o site na AWS e contrata um parceiro especializado em análises avançadas e machine learning para personalizar a experiência. Empresas também podem **se tornar parceiras**, com estes benefícios:',
        {
          t: 'ul',
          items: [
            '**Benefícios de financiamento** para criar, comercializar e vender com a AWS.',
            '**Eventos de parceiros**: webinars, workshops virtuais e aprendizado presencial.',
            '**Treinamento e certificação de parceiros**: ofertas exclusivas e centradas no parceiro.',
          ],
        },
        {
          t: 'exam',
          x: '"Comprar software de terceiros e ver na fatura da AWS" é **AWS Marketplace**. "Empresas de tecnologia e consultoria que constroem soluções na AWS" é a **Rede de Parceiros da AWS (APN)**.',
        },
      ],
      flow: {
        title: 'Do software de terceiros à fatura da AWS',
        w: 640,
        h: 270,
        nodes: [
          { id: 'isv', l: 'Fornecedor', s: 'terceiros', k: 'building', x: 75, y: 70 },
          { id: 'mp', l: 'AWS Marketplace', s: 'catálogo digital', k: 'cloud', x: 255, y: 70 },
          { id: 'cli', l: 'Sua empresa', s: 'compra', k: 'user', x: 435, y: 70 },
          { id: 'fat', l: 'Fatura AWS', s: 'consolidada', k: 'coin', x: 565, y: 205 },
          { id: 'apn', l: 'Parceiro APN', s: 'soluções e serviços', k: 'plug', x: 255, y: 205 },
        ],
        links: [
          ['isv', 'mp'],
          ['mp', 'cli'],
          ['cli', 'fat'],
          ['apn', 'cli'],
        ],
        steps: [
          {
            t: 'Fornecedores independentes (**ISVs**) publicam software no **AWS Marketplace**.',
            on: ['isv', 'mp'],
            go: [['isv', 'mp', 'oferta']],
          },
          {
            t: 'Sua empresa **encontra e testa** ofertas (SaaS, ML e IA, dados e analytics), vendo preços e avaliações.',
            on: ['mp', 'cli'],
            go: [['mp', 'cli', 'catálogo']],
          },
          {
            t: 'Compra e implanta o software na AWS. O custo entra na **mesma fatura da conta AWS**.',
            on: ['cli', 'fat'],
            go: [['cli', 'fat', 'compra']],
          },
          {
            t: 'Para soluções sob medida, a empresa trabalha com um **parceiro da Rede de Parceiros da AWS (APN)**.',
            on: ['apn', 'cli'],
            go: [['apn', 'cli', 'serviços']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'AWS Marketplace ou APN?',
        buckets: ['AWS Marketplace', 'Rede de Parceiros da AWS (APN)'],
        items: [
          ['Catálogo digital de software de terceiros', 0],
          ['Comunidade global de empresas de tecnologia e consultoria', 1],
          ['Comprar SaaS e consolidar na fatura da AWS', 0],
          ['Benefícios de financiamento e eventos de parceiros', 1],
          ['Encontrar modelos de ML e algoritmos prontos', 0],
          ['Treinamento e certificação voltados ao parceiro', 1],
        ],
      },
      check: [
        {
          q: 'Quais opções estão disponíveis no AWS Marketplace? (Selecione DUAS.)',
          o: [
            'Aplicações de software como serviço (SaaS)',
            'Conjuntos de dados e ferramentas de analytics',
            'Produtos de hardware para implantação on-premises',
            'Armazenamento na nuvem',
          ],
          a: [0, 1],
          e: 'O Marketplace oferece **SaaS**, **ML e IA** e **dados e analytics**. Não vende hardware para on-premises.',
        },
        {
          q: 'Qual é a função da Rede de Parceiros da AWS (APN)?',
          o: [
            'Comunidade global de empresas que criam soluções e serviços para clientes usando a AWS',
            'Estimar custos antes da implantação',
            'Plataforma de perguntas e respostas da comunidade',
            'Consolidar o faturamento de várias contas',
          ],
          a: 0,
          e: 'A **APN** reúne parceiros de tecnologia e consultoria que constroem soluções na AWS.',
        },
      ],
      terms: [
        [
          'AWS Marketplace',
          'Catálogo digital para encontrar, testar, comprar e implantar software de terceiros.',
        ],
        ['ISV', 'Fornecedor independente de software.'],
        [
          'Rede de Parceiros da AWS (APN)',
          'Comunidade global de parceiros que criam soluções e serviços na AWS.',
        ],
      ],
    },
    {
      id: 'l5',
      title: 'Otimização de custos na prática',
      goal: 'Aplicar técnicas de otimização de custos em EC2, Auto Scaling, RDS, S3 e rede.',
      blocks: [
        'Na vida real, vários recursos formam uma solução. O exemplo do curso: aplicação em **instâncias EC2** com banco **RDS** dentro de uma **VPC**, mais um bucket do **S3**.',
        {
          t: 'img',
          src: 'otimizacao-custos.png',
          cap: 'Arquitetura de exemplo com técnicas de otimização de custos',
        },
        {
          t: 'table',
          head: ['Recurso', 'Técnica de otimização'],
          rows: [
            [
              '**Amazon EC2**',
              '**Dimensionamento correto (rightsizing)**: analisar e ajustar os recursos às necessidades, com ajuda do **AWS Compute Optimizer**. **Instâncias Spot**: capacidade EC2 não utilizada, com **até 90% de desconto** sobre o sob demanda, para workloads tolerantes a interrupções. Remover recursos sem uso (volumes EBS e snapshots esquecidos geram custo).',
            ],
            [
              '**Auto Scaling**',
              'Remove automaticamente o excesso de capacidade quando a demanda cai. O balanceamento de carga distribui o tráfego entre as instâncias.',
            ],
            [
              '**Amazon RDS**',
              'Dimensionamento correto e **escalonamento automático de armazenamento**. **Réplicas de leitura** escalam horizontalmente em vez de uma instância maior e mais cara. **Amazon ElastiCache** reduz a carga da instância primária.',
            ],
            [
              '**Amazon S3**',
              'Classe certa: **S3 Glacier Deep Archive** para dados acessados uma ou duas vezes por ano e **S3 Intelligent-Tiering** para padrões de acesso desconhecidos ou dinâmicos. Políticas de ciclo de vida para excluir versões antigas e compactar dados de texto reduzem o armazenamento.',
            ],
            [
              '**Rede**',
              'Minimizar tráfego entre AZs e para a internet, que não é gratuito. **Endpoints da VPC** acessam o S3 de forma privada, sem internet pública, e reduzem custos de transferência.',
            ],
          ],
        },
        {
          t: 'tip',
          x: 'O fio condutor do episódio: **equilibrar custo, desempenho e eficiência operacional**. Pequenas otimizações juntas geram grandes economias e ainda melhoram desempenho e confiabilidade.',
        },
        {
          t: 'exam',
          x: 'Pistas: "workload tolerante a interrupção, maior desconto" é **Spot**. "Identificar instâncias superprovisionadas" é **Compute Optimizer**. "Dados com acesso imprevisível" é **S3 Intelligent-Tiering**. "Dados acessados 1 ou 2 vezes por ano" é **Glacier Deep Archive**. "Acessar o S3 sem a internet" é **endpoint da VPC**.',
        },
      ],
      flow: {
        title: 'Otimizações na arquitetura de exemplo',
        w: 640,
        h: 270,
        groups: [{ l: 'VPC', x: 150, y: 8, w: 300, h: 254 }],
        nodes: [
          { id: 'co', l: 'Optimizer', s: 'rightsizing', k: 'chart', x: 70, y: 70 },
          { id: 'spot', l: 'Instâncias Spot', s: 'até 90% de desconto', k: 'coin', x: 70, y: 200 },
          { id: 'as', l: 'Auto Scaling', s: 'remove excesso', k: 'gear', x: 215, y: 55 },
          { id: 'ec2', l: 'Amazon EC2', s: 'aplicação', k: 'ec2', x: 215, y: 135 },
          { id: 'rds', l: 'Amazon RDS', s: 'storage auto', k: 'db', x: 370, y: 55 },
          { id: 'rr', l: 'Réplica', s: 'ElastiCache', k: 'db', x: 370, y: 135 },
          {
            id: 'vpce',
            l: 'Endpoint da VPC',
            s: 'sem internet pública',
            k: 'plug',
            x: 370,
            y: 215,
          },
          { id: 's3', l: 'Amazon S3', s: 'classe e ciclo de vida', k: 'bucket', x: 540, y: 135 },
        ],
        links: [
          ['co', 'ec2'],
          ['spot', 'ec2'],
          ['as', 'ec2'],
          ['ec2', 'rds'],
          ['rds', 'rr'],
          ['ec2', 'vpce'],
          ['vpce', 's3'],
        ],
        steps: [
          {
            t: 'Arquitetura: EC2 e RDS dentro de uma **VPC**, e um bucket do **S3**.',
            on: ['ec2', 'rds', 's3'],
            grp: [0],
          },
          {
            t: '**EC2**: o **Compute Optimizer** indica o tamanho certo e as **instâncias Spot** baixam o custo de workloads tolerantes a interrupções.',
            on: ['co', 'spot', 'ec2'],
            go: [
              ['co', 'ec2', 'rightsizing'],
              ['spot', 'ec2', 'desconto'],
            ],
            grp: [0],
          },
          {
            t: '**Auto Scaling** remove o excesso de capacidade quando a demanda cai.',
            on: ['as', 'ec2'],
            go: [['as', 'ec2', 'escala']],
            grp: [0],
          },
          {
            t: '**RDS**: escalonamento automático de armazenamento, réplicas de leitura e cache reduzem a pressão na instância primária.',
            on: ['ec2', 'rds', 'rr'],
            go: [
              ['ec2', 'rds', 'consultas'],
              ['rds', 'rr', 'leituras'],
            ],
            grp: [0],
          },
          {
            t: '**S3**: classe certa (Intelligent-Tiering, Deep Archive) e ciclo de vida. O **endpoint da VPC** leva o tráfego ao S3 sem passar pela internet.',
            on: ['ec2', 'vpce', 's3'],
            go: [
              ['ec2', 'vpce', 'privado'],
              ['vpce', 's3', 'privado'],
            ],
            grp: [0],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Qual recurso recebe a técnica?',
        buckets: ['EC2 e Auto Scaling', 'Amazon RDS', 'Amazon S3', 'Rede'],
        items: [
          ['Instâncias Spot para workloads tolerantes a interrupções', 0],
          ['Compute Optimizer para achar instâncias superprovisionadas', 0],
          ['Réplicas de leitura em vez de uma instância maior', 1],
          ['Cache com Amazon ElastiCache', 1],
          ['S3 Intelligent-Tiering para acesso imprevisível', 2],
          ['Política de ciclo de vida para excluir versões antigas', 2],
          ['Endpoint da VPC para acessar o S3 sem internet', 3],
          ['Minimizar tráfego entre AZs', 3],
        ],
      },
      check: [
        {
          q: 'Qual serviço ajuda a identificar instâncias EC2 superprovisionadas para dimensionar corretamente?',
          o: ['AWS Compute Optimizer', 'AWS Budgets', 'AWS Organizations', 'Amazon ElastiCache'],
          a: 0,
          e: 'O **AWS Compute Optimizer** recomenda o tamanho certo e evita provisionar mais computação que o necessário.',
        },
        {
          q: 'Qual opção do EC2 usa capacidade não utilizada, com grande desconto, para workloads que toleram interrupções?',
          o: [
            'Instâncias Spot',
            'Instâncias sob demanda',
            'Instance store',
            'Elastic Load Balancing',
          ],
          a: 0,
          e: 'As **instâncias Spot** chegam a **até 90%** de desconto sobre o sob demanda.',
        },
        {
          q: 'Uma empresa tem dados no S3 com padrão de acesso desconhecido. Qual classe ajuda a otimizar o custo?',
          o: [
            'S3 Intelligent-Tiering',
            'S3 Glacier Deep Archive',
            'Réplicas de leitura',
            'Endpoint da VPC',
          ],
          a: 0,
          e: 'Para padrões **desconhecidos ou dinâmicos**, use o **S3 Intelligent-Tiering**.',
        },
        {
          q: 'Como reduzir os custos de transferência de dados ao acessar o S3 a partir de uma VPC?',
          o: [
            'Usando endpoints da VPC',
            'Usando instâncias Spot',
            'Usando o Cost Explorer',
            'Aumentando o tamanho da instância primária',
          ],
          a: 0,
          e: 'Os **endpoints da VPC** conectam a VPC ao S3 de forma privada, sem a internet pública.',
        },
      ],
      terms: [
        [
          'Dimensionamento correto (rightsizing)',
          'Analisar e ajustar recursos para atender à demanda sem faltar nem sobrar.',
        ],
        [
          'AWS Compute Optimizer',
          'Identifica recursos superprovisionados e recomenda o tamanho correto.',
        ],
        [
          'Instâncias Spot',
          'Capacidade EC2 não utilizada com até 90% de desconto. Toleram interrupções.',
        ],
        [
          'Réplica de leitura',
          'Escala leituras horizontalmente no RDS sem aumentar a instância primária.',
        ],
        ['Endpoint da VPC', 'Conexão privada da VPC a serviços da AWS sem a internet pública.'],
        ['S3 Intelligent-Tiering', 'Classe para padrões de acesso desconhecidos ou dinâmicos.'],
      ],
    },
  ],
};
