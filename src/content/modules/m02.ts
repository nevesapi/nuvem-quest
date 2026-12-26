// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m2: Module = {
  id: 'm2',
  n: 2,
  domain: 3,
  title: 'Computação na nuvem',
  sub: 'Amazon EC2, tipos de instância, AMIs, preços, Auto Scaling, balanceamento e mensageria',
  blurb: 'Seu primeiro servidor na nuvem e como escolher, pagar e escalar.',
  lessons: [
    {
      id: 'l1',
      title: 'Amazon EC2: servidores virtuais',
      goal: 'Explicar o que é uma instância EC2 e como ela vai do lançamento ao uso.',
      blocks: [
        'O **Amazon EC2** (Elastic Compute Cloud) entrega **servidores virtuais** chamados **instâncias**, em minutos. Antes, comprar um servidor físico levava semanas e exigia prever demanda. Agora você escolhe tamanho e configuração, usa e desliga.',
        {
          t: 'ul',
          items: [
            '**Multilocação**: vários clientes compartilham o mesmo hardware físico, com isolamento entre eles. Quem gerencia isso é o **hipervisor** da AWS.',
            '**Controle**: você escolhe sistema operacional, CPU, memória, armazenamento e rede.',
            '**Responsabilidade**: o SO e o que roda nele são seus. O hardware e o hipervisor são da AWS.',
          ],
        },
        {
          t: 'img',
          src: 'etapas.png',
          cap: 'Figura do curso: três etapas do EC2 (iniciar, conectar, usar).',
        },
        {
          t: 'tip',
          x: 'Nunca esqueça: instância ligada gera cobrança. No laboratório deste site você vai ver o relógio de custo correndo.',
        },
      ],
      flow: {
        title: 'Do pedido à instância',
        h: 256,
        nodes: [
          { id: 'you', l: 'Você', k: 'user', x: 80, y: 120 },
          { id: 'ami', l: 'AMI', s: 'imagem do SO', k: 'doc', x: 240, y: 55 },
          { id: 'ec2', l: 'Instância EC2', s: 'servidor virtual', k: 'ec2', x: 400, y: 120 },
          { id: 'ebs', l: 'Disco (EBS)', k: 'db', x: 400, y: 215 },
          { id: 'app', l: 'Sua aplicação', k: 'laptop', x: 560, y: 120 },
        ],
        links: [
          ['you', 'ami'],
          ['ami', 'ec2'],
          ['ec2', 'ebs'],
          ['ec2', 'app'],
        ],
        steps: [
          {
            t: '**Iniciar**: você escolhe a AMI (sistema operacional), o tipo de instância, a rede e o armazenamento.',
            on: ['you', 'ami'],
            go: [['you', 'ami', 'escolhe']],
          },
          {
            t: 'A AWS cria a instância a partir da AMI e conecta um disco (EBS).',
            on: ['ami', 'ec2', 'ebs'],
            go: [
              ['ami', 'ec2', 'cria'],
              ['ec2', 'ebs'],
            ],
          },
          {
            t: '**Conectar**: você acessa a instância por SSH, RDP ou pelo console.',
            on: ['you', 'ec2'],
            go: [['you', 'ec2', 'SSH']],
          },
          {
            t: '**Usar**: instala e roda a aplicação. Quando não precisar mais, **encerra** a instância e a cobrança para.',
            on: ['ec2', 'app'],
            go: [['ec2', 'app', 'serve']],
          },
        ],
      },
      game: {
        t: 'order',
        title: 'Ciclo de vida básico',
        items: [
          'Escolher a AMI e o tipo de instância',
          'Configurar rede, segurança e armazenamento',
          'Lançar a instância',
          'Conectar na instância',
          'Rodar a aplicação',
          'Encerrar a instância quando não for mais necessária',
        ],
      },
      check: [
        {
          q: 'O que é multilocação no contexto do Amazon EC2?',
          o: [
            'Cada instância roda em sua própria rede privada',
            'Instâncias dedicadas a clientes individuais',
            'Vários clientes compartilham o mesmo hardware físico, com isolamento entre eles',
            'Instâncias restritas a uma Região',
          ],
          a: 2,
          e: 'Multilocação: recursos compartilhados e **isolados** entre clientes. Para hardware exclusivo existem Dedicated Hosts e Dedicated Instances.',
        },
      ],
      terms: [
        ['Amazon EC2', 'Serviço de servidores virtuais (instâncias) sob demanda.'],
        ['Instância', 'Um servidor virtual no EC2.'],
        ['Multilocação', 'Vários clientes no mesmo hardware físico, isolados entre si.'],
        ['Hipervisor', 'Software que divide o hardware físico em instâncias isoladas.'],
      ],
    },
    {
      id: 'l2',
      title: 'Tipos de instância',
      goal: 'Escolher a família de instância certa para cada carga de trabalho.',
      blocks: [
        'O EC2 tem várias **famílias**, cada uma com uma combinação diferente de CPU, memória, armazenamento e rede.',
        {
          t: 'img',
          src: 'tipos-de-instacias.png',
          cap: 'Figura do curso: as cinco famílias de instância.',
        },
        {
          t: 'table',
          head: ['Família', 'Pense em', 'Exemplos de uso'],
          rows: [
            [
              'Uso geral',
              'Equilíbrio entre CPU, memória e rede',
              'Servidores web, repositórios de código, quando a demanda ainda é incerta',
            ],
            [
              'Otimizada para computação',
              'Muito processador',
              'Servidores de jogos, HPC, modelagem científica, ML',
            ],
            [
              'Otimizada para memória',
              'Muita RAM',
              'Big data, bancos de dados em memória, analytics pesado',
            ],
            [
              'Computação acelerada',
              'GPUs e aceleradores',
              'Gráficos, renderização, treino de ML, cálculos de ponto flutuante',
            ],
            [
              'Otimizada para armazenamento',
              'Disco local rápido, muitas leituras e gravações',
              'Data warehouse, bancos grandes, I/O intenso',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Na dúvida, "não sei o perfil da carga" é **uso geral**. "GPU" é **computação acelerada**. "Muita RAM" é **memória**. "Muito processamento" é **computação**. "I/O local intenso" é **armazenamento**.',
        },
      ],
      game: {
        t: 'classify',
        title: 'Qual família?',
        buckets: ['Uso geral', 'Computação', 'Memória', 'Acelerada', 'Armazenamento'],
        items: [
          ['Hospedar um site com demanda incerta', 0],
          ['Simulações científicas que pedem muita CPU', 1],
          ['Banco de dados em memória com conjuntos gigantes', 2],
          ['Renderizar efeitos visuais com GPU', 3],
          ['Data warehouse com I/O local intenso', 4],
          ['Servidor de jogo online com muito processamento', 1],
          ['Analytics de big data que consome muita RAM', 2],
          ['Treinar modelo de machine learning com GPU', 3],
        ],
      },
      check: [
        {
          q: 'Uma empresa de mídia precisa renderizar efeitos visuais complexos com aceleradores de hardware. Qual tipo de instância é a MELHOR?',
          o: [
            'Otimizada para memória',
            'Computação acelerada',
            'Otimizada para computação',
            'Uso geral',
          ],
          a: 1,
          e: 'Aceleradores de hardware (GPUs) são a marca da família **computação acelerada**.',
        },
      ],
      terms: [
        ['Uso geral', 'Equilíbrio de CPU, memória e rede. Boa escolha quando o perfil é incerto.'],
        ['Otimizada para computação', 'Muito poder de CPU. HPC, jogos, ML, simulações.'],
        ['Otimizada para memória', 'Muita RAM. Big data e bancos de dados em memória.'],
        ['Computação acelerada', 'GPUs e aceleradores de hardware. Gráficos e ML.'],
        ['Otimizada para armazenamento', 'Alto desempenho de disco local. I/O intenso.'],
      ],
    },
    {
      id: 'l3',
      title: 'Como provisionar e as AMIs',
      goal: 'Citar as formas de interagir com a AWS e explicar para que serve uma AMI.',
      blocks: [
        'Você pode interagir com a AWS de três jeitos principais:',
        {
          t: 'ul',
          items: [
            '**Console de Gerenciamento da AWS**: interface gráfica no navegador. Ótimo para aprender e para tarefas pontuais.',
            '**AWS CLI**: linhas de comando. Boa para automatizar com scripts.',
            '**SDKs**: bibliotecas para chamar a AWS dentro do código da sua aplicação (Python, JavaScript, Java e outras).',
          ],
        },
        'Tudo isso conversa com as mesmas **APIs** da AWS. Para criar ambientes inteiros de forma repetível existe **infraestrutura como código** (CloudFormation, que você verá no módulo 4).',
        '### AMI: Imagem de Máquina da Amazon',
        'Uma **AMI** é o modelo usado para iniciar instâncias. Ela guarda o sistema operacional, o software e as configurações. Com a mesma AMI, cada nova instância nasce idêntica.',
        { t: 'img', src: 'componentes-ami.png', cap: 'Figura do curso: componentes de uma AMI.' },
        {
          t: 'ul',
          items: [
            '**Três maneiras de obter uma AMI**: criar a sua, usar AMIs disponibilizadas pela AWS ou comprar no AWS Marketplace.',
            '**Repetibilidade**: mesma configuração, implantações automatizadas, ambientes consistentes e scaling com confiança.',
          ],
        },
        {
          t: 'img',
          src: 'maneiras-ami.png',
          cap: 'Figura do curso: as três maneiras de usar AMIs.',
        },
        {
          t: 'img',
          src: 'repetibilidade-ami.png',
          cap: 'Figura do curso: repetibilidade com AMIs.',
        },
      ],
      game: {
        t: 'match',
        title: 'Ferramenta e uso',
        pairs: [
          ['Console de Gerenciamento', 'Interface gráfica no navegador'],
          ['AWS CLI', 'Comandos no terminal e scripts'],
          ['SDK da AWS', 'Chamadas à AWS dentro do código da aplicação'],
          ['AMI', 'Modelo para criar instâncias idênticas'],
          ['AWS Marketplace', 'Comprar AMIs prontas de terceiros'],
        ],
      },
      check: [
        {
          q: 'Qual ferramenta interage com os serviços da AWS por meio de uma interface gráfica (GUI)?',
          o: [
            'Amazon EC2',
            'Console de Gerenciamento da AWS',
            'AWS Command Line Interface (AWS CLI)',
            'SDK da AWS',
          ],
          a: 1,
          e: 'O **Console** é a GUI. CLI é linha de comando e SDK é biblioteca para código.',
        },
      ],
      terms: [
        [
          'AMI',
          'Imagem de Máquina da Amazon: modelo (SO, software, configuração) para iniciar instâncias idênticas.',
        ],
        ['Console de Gerenciamento', 'Interface gráfica web para usar a AWS.'],
        ['AWS CLI', 'Ferramenta de linha de comando para automatizar a AWS.'],
        ['SDK', 'Biblioteca para chamar serviços AWS a partir do código.'],
      ],
    },
    {
      id: 'l4',
      title: 'Modelos de preço do EC2',
      goal: 'Escolher o modelo de compra mais barato para cada cenário.',
      blocks: [
        'O mesmo EC2 pode custar bem menos dependendo de **como você compromete o uso**. Quanto maior o compromisso ou a flexibilidade que você cede, maior o desconto.',
        {
          t: 'table',
          head: ['Modelo', 'Como funciona', 'Ideal para'],
          rows: [
            [
              'Sob demanda',
              'Paga por hora ou segundo. Sem compromisso.',
              'Cargas imprevisíveis, testes, projetos novos',
            ],
            [
              'Savings Plans',
              'Compromisso de gasto por hora (1 ou 3 anos). Descontos de até cerca de 72%.',
              'Uso constante, com flexibilidade de instância',
            ],
            [
              'Instâncias reservadas',
              'Compromisso de 1 ou 3 anos com configuração. Até cerca de 75%.',
              'Cargas estáveis e previsíveis',
            ],
            [
              'Instâncias spot',
              'Capacidade ociosa com até cerca de 90% de desconto, mas a AWS pode interromper.',
              'Trabalhos em lote, flexíveis e tolerantes a interrupção',
            ],
            [
              'Hosts dedicados',
              'Servidor físico inteiro só seu.',
              'Licenças por soquete/núcleo e requisitos de conformidade',
            ],
            [
              'Instâncias dedicadas',
              'Instâncias em hardware dedicado à sua conta.',
              'Isolamento de hardware sem gerenciar o host físico',
            ],
            [
              'Reservas de capacidade',
              'Garante capacidade em uma AZ específica, sem exigir compromisso de preço.',
              'Eventos críticos em que a capacidade precisa existir',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Três chaves: **previsível por 1 ou 3 anos** = reservada/Savings Plans. **Pode ser interrompido** = spot. **Sem compromisso e incerto** = sob demanda. Descontos exatos variam, a prova cobra a ordem de grandeza e o raciocínio.',
        },
      ],
      game: {
        t: 'classify',
        title: 'Qual modelo de compra?',
        buckets: ['Sob demanda', 'Reservada / Savings Plans', 'Spot', 'Dedicado'],
        items: [
          ['Aplicação nova com tráfego incerto e sem compromisso de longo prazo', 0],
          ['Carga estável e previsível pelos próximos 3 anos', 1],
          ['Processamento em lote que tolera interrupções', 2],
          ['Licença de software que exige servidor físico próprio', 3],
          ['Teste rápido de um dia', 0],
          ['Carga crítica em estado estacionário com economia máxima', 1],
          ['Análise de dados flexível, sem urgência', 2],
          ['Exigência de conformidade com hardware isolado', 3],
        ],
      },
      check: [
        {
          q: 'Uma empresa tem workloads críticas em estado estacionário e trabalhos em lote não urgentes. Como otimizar custos?',
          o: [
            'Savings Plans para tudo e evitar spot',
            'Savings Plans para as workloads críticas e instâncias spot para os trabalhos não urgentes',
            'Savings Plans para workloads sem urgência e spot para as críticas',
            'Spot para tudo',
          ],
          a: 1,
          e: 'Critico e constante: compromisso (**Savings Plans**). Flexível e interrompível: **spot**. Spot em carga crítica é arriscado.',
        },
      ],
      terms: [
        ['Instância sob demanda', 'Paga pelo uso, sem compromisso. Mais flexível, mais cara.'],
        ['Savings Plans', 'Compromisso de gasto por hora por 1 ou 3 anos em troca de desconto.'],
        [
          'Instância reservada',
          'Compromisso de 1 ou 3 anos com desconto grande para uso previsível.',
        ],
        ['Instância spot', 'Capacidade ociosa com grande desconto. Pode ser interrompida.'],
        ['Host dedicado', 'Servidor físico inteiro dedicado ao cliente.'],
      ],
    },
    {
      id: 'l5',
      title: 'Auto Scaling e balanceamento de carga',
      goal: 'Explicar como o Auto Scaling e o ELB trabalham juntos.',
      blocks: [
        {
          t: 'img',
          src: 'desafios-de-infra.png',
          cap: 'Figura do curso: desafios de infraestrutura que a nuvem ajuda a resolver.',
        },
        'O **Amazon EC2 Auto Scaling** adiciona ou remove instâncias **automaticamente**, de acordo com métricas e políticas. Você define mínimo, desejado e máximo. Alta demanda: entram instâncias. Baixa demanda: saem, e você para de pagar por elas.',
        'O **Elastic Load Balancing (ELB)** é a porta de entrada: distribui o tráfego entre as instâncias saudáveis e para de mandar tráfego para as que falham. Métodos de roteamento: **round robin**, **menor número de conexões**, **hash de IP** e **menor tempo de resposta**.',
        { t: 'img', src: 'alta-demanda.png', cap: 'Alta demanda: o grupo de Auto Scaling cresce.' },
        { t: 'img', src: 'baixa-demanda.png', cap: 'Baixa demanda: o grupo diminui.' },
        {
          t: 'img',
          src: 'balanceamento-de-carga.png',
          cap: 'O balanceador evita a instância com problema.',
        },
        {
          t: 'tip',
          x: 'Auto Scaling decide **quantas** instâncias existem. ELB decide **para qual** instância vai cada requisição. Um não substitui o outro.',
        },
        {
          t: 'exam',
          x: 'Escalar **verticalmente** é trocar por uma instância maior. Escalar **horizontalmente** é adicionar mais instâncias, que é o que o Auto Scaling faz.',
        },
      ],
      flow: {
        title: 'Pico de tráfego',
        h: 280,
        groups: [{ l: 'Grupo do Auto Scaling', x: 330, y: 10, w: 305, h: 260 }],
        nodes: [
          { id: 'u', l: 'Usuários', k: 'user', x: 70, y: 140 },
          { id: 'lb', l: 'ELB', s: 'balanceador', k: 'lb', x: 225, y: 140 },
          { id: 'i1', l: 'Instância 1', k: 'ec2', x: 430, y: 60 },
          { id: 'i2', l: 'Instância 2', k: 'ec2', x: 430, y: 140 },
          { id: 'i3', l: 'Instância 3', s: 'nova', k: 'ec2', x: 430, y: 220 },
          { id: 'cw', l: 'Métricas', s: 'CPU alta', k: 'chart', x: 575, y: 140 },
        ],
        links: [
          ['u', 'lb'],
          ['lb', 'i1'],
          ['lb', 'i2'],
          ['lb', 'i3'],
          ['i2', 'cw'],
        ],
        steps: [
          {
            t: 'Com demanda normal, o ELB divide o tráfego entre as instâncias 1 e 2.',
            on: ['u', 'lb', 'i1', 'i2'],
            go: [
              ['u', 'lb', 'req'],
              ['lb', 'i1'],
              ['lb', 'i2'],
            ],
          },
          {
            t: 'O tráfego sobe e as métricas mostram **CPU alta**.',
            on: ['cw', 'i1', 'i2'],
            bad: ['i2'],
            go: [['i2', 'cw', 'CPU 90%']],
          },
          {
            t: 'O **Auto Scaling** lança a instância 3 a partir da mesma AMI.',
            on: ['i3', 'cw'],
            go: [['cw', 'i3', 'lançar']],
          },
          {
            t: 'O ELB passa a dividir o tráfego entre **três** instâncias. Quando a demanda cair, o Auto Scaling remove instâncias e a cobrança diminui.',
            on: ['lb', 'i1', 'i2', 'i3'],
            go: [
              ['lb', 'i1'],
              ['lb', 'i2'],
              ['lb', 'i3'],
            ],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Quem faz o quê',
        pairs: [
          ['Adicionar instâncias quando a demanda sobe', 'EC2 Auto Scaling'],
          ['Distribuir requisições entre instâncias', 'Elastic Load Balancing'],
          ['Remover instâncias quando a demanda cai', 'EC2 Auto Scaling'],
          ['Parar de enviar tráfego para instância com falha', 'Elastic Load Balancing'],
        ],
      },
      check: [
        {
          q: 'Como o Amazon EC2 Auto Scaling e o Elastic Load Balancing trabalham juntos?',
          o: [
            'O Auto Scaling gerencia o roteamento de tráfego e o ELB gerencia a escalabilidade',
            'O Auto Scaling ajusta o número de instâncias e o ELB distribui o tráfego igualmente entre elas',
            'O ELB escala as instâncias e o Auto Scaling ajusta o tráfego',
            'Operam de forma independente e não se conectam',
          ],
          a: 1,
          e: '**Auto Scaling** ajusta a quantidade de instâncias. **ELB** distribui o tráfego entre elas.',
        },
      ],
      terms: [
        ['EC2 Auto Scaling', 'Adiciona ou remove instâncias automaticamente conforme a demanda.'],
        ['Elastic Load Balancing', 'Distribui o tráfego entre várias instâncias saudáveis.'],
        [
          'Escala horizontal',
          'Adicionar mais instâncias. Escala vertical é trocar por uma instância maior.',
        ],
      ],
    },
    {
      id: 'l6',
      title: 'Mensageria: SQS, SNS e EventBridge',
      goal: 'Entender acoplamento fraco e escolher entre fila, tópico e barramento de eventos.',
      blocks: [
        'Numa **aplicação monolítica**, pedidos, inventário, pagamentos e envio vivem juntos. Se uma parte falha ou fica lenta, as outras sofrem (**acoplamento forte**).',
        { t: 'img', src: 'monolitic-service.png', cap: 'Figura do curso: aplicação monolítica.' },
        'Em **microsserviços** cada parte é independente e conversa com as outras por mensagens. Se uma falha, o resto continua (**acoplamento fraco**).',
        {
          t: 'img',
          src: 'micro-services.png',
          cap: 'Figura do curso: arquitetura de microsserviços.',
        },
        {
          t: 'table',
          head: ['Serviço', 'Modelo', 'Pense em'],
          rows: [
            [
              'Amazon SQS',
              'Fila (o consumidor busca)',
              'Um buffer: as mensagens esperam até alguém processar. Nada se perde se o consumidor estiver lento ou fora.',
            ],
            [
              'Amazon SNS',
              'Publicar e assinar (a AWS empurra)',
              'Um alto-falante: uma mensagem chega a muitos assinantes de uma vez (e-mail, SMS, SQS, Lambda).',
            ],
            [
              'Amazon EventBridge',
              'Barramento de eventos',
              'Roteia eventos de apps e serviços AWS para alvos com base em regras.',
            ],
          ],
        },
        { t: 'img', src: 'sqs.png', cap: 'Figura do curso: exemplo de fila (tickets de suporte).' },
        {
          t: 'exam',
          x: '"Fila", "desacoplar", "processar depois" = **SQS**. "Notificar vários destinatários", "fan-out", "push" = **SNS**. "Reagir a eventos" e "regras de roteamento" = **EventBridge**.',
        },
      ],
      flow: {
        title: 'SNS + SQS',
        w: 670,
        h: 270,
        nodes: [
          { id: 'bug', l: 'Novo bug', s: 'publicador', k: 'laptop', x: 80, y: 135 },
          { id: 'sns', l: 'Tópico SNS', k: 'bell', x: 250, y: 135 },
          { id: 'mail', l: 'Time on-call', s: 'e-mail na hora', k: 'mail', x: 450, y: 55 },
          { id: 'sqs', l: 'Fila SQS', s: 'buffer', k: 'queue', x: 450, y: 215 },
          { id: 'w', l: 'Workers', s: 'processam depois', k: 'ec2', x: 600, y: 215 },
        ],
        links: [
          ['bug', 'sns'],
          ['sns', 'mail'],
          ['sns', 'sqs'],
          ['sqs', 'w'],
        ],
        steps: [
          {
            t: 'Um bug é reportado e a mensagem é **publicada** no tópico SNS.',
            on: ['bug', 'sns'],
            go: [['bug', 'sns', 'evento']],
          },
          {
            t: 'O SNS entrega a mesma mensagem a todos os assinantes. O time de plantão recebe **na hora**.',
            on: ['sns', 'mail'],
            go: [['sns', 'mail', 'push']],
          },
          {
            t: 'Outra cópia vai para uma **fila SQS**, onde espera.',
            on: ['sns', 'sqs'],
            go: [['sns', 'sqs', 'cópia']],
          },
          {
            t: 'Os workers puxam as mensagens da fila **no seu ritmo**. Se estiverem fora, nada se perde.',
            on: ['sqs', 'w'],
            go: [
              ['w', 'sqs', 'busca'],
              ['sqs', 'w', 'msg'],
            ],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'SQS, SNS ou EventBridge?',
        buckets: ['SQS', 'SNS', 'EventBridge'],
        items: [
          ['Guardar tickets até que algum atendente processe', 0],
          ['Avisar por e-mail e SMS ao mesmo tempo todos os assinantes', 1],
          ['Acionar uma função quando uma instância EC2 mudar de estado', 2],
          ['Amortecer picos entre o site e o processamento de pedidos', 0],
          ['Enviar uma mensagem para muitos destinos (fan-out)', 1],
          ['Rotear eventos por regras para diferentes alvos', 2],
        ],
      },
      check: [
        {
          q: 'O que acontece se um componente falhar em uma arquitetura fracamente acoplada?',
          o: [
            'O sistema pode continuar funcionando, pois os outros componentes são independentes',
            'Os outros componentes precisam ser reiniciados manualmente',
            'O sistema troca sozinho para componentes de backup sem nenhuma intervenção',
            'A falha causa efeito cascata e todo o sistema falha',
          ],
          a: 0,
          e: 'Acoplamento fraco isola falhas. O efeito cascata é típico do **acoplamento forte** (monolito).',
        },
      ],
      terms: [
        ['Acoplamento fraco', 'Componentes independentes. A falha de um não derruba os outros.'],
        ['Amazon SQS', 'Fila de mensagens para desacoplar e amortecer carga.'],
        ['Amazon SNS', 'Publicar e assinar: uma mensagem para muitos destinatários.'],
        ['Amazon EventBridge', 'Barramento de eventos que roteia eventos por regras.'],
        [
          'Microsserviços',
          'Aplicação dividida em partes pequenas e independentes que se comunicam por mensagens.',
        ],
      ],
    },
  ],
  quiz: [
    {
      q: 'Uma equipe de pesquisa roda simulações climáticas que exigem muita potência de CPU. Por que instâncias otimizadas para computação são ideais?',
      o: [
        'Têm alto throughput, ideal para recuperar dados rapidamente de grandes conjuntos.',
        'São projetadas para workloads que exigem muita memória.',
        'Otimizadas para tarefas que exigem aceleradores de hardware.',
        'São ideais para tarefas que exigem muita potência de CPU para cálculos.',
      ],
      a: 3,
      e: 'Otimizadas para computação = **muito processamento**.',
    },
    {
      q: 'Uma fabricante executará workloads previsíveis nos próximos três anos e quer otimizar custos. Qual opção escolher?',
      o: ['Instâncias reservadas', 'Sob demanda', 'Hosts dedicados', 'Instâncias spot'],
      a: 0,
      e: 'Uso previsível por 1 a 3 anos: **reservadas** (ou Savings Plans).',
      d: 4,
    },
    {
      q: 'Qual opção melhor descreve como os recursos de computação são provisionados e gerenciados na nuvem?',
      o: [
        'Exigem gerenciamento manual constante e provisionamento feito pela equipe de TI.',
        'São fixos, não escaláveis e dimensionados para o pico de uso.',
        'Precisam ser pré-adquiridos, instalados no local e mantidos pela própria empresa.',
        'São provisionados conforme a demanda, permitindo escalabilidade e gerenciamento.',
      ],
      a: 3,
      e: 'Provisionamento **sob demanda**, com escala conforme a necessidade.',
      d: 1,
    },
    {
      q: 'Qual a função principal de uma AMI ao dimensionar aplicações?',
      o: [
        'Fornecer uma imagem consistente para iniciar novas instâncias',
        'Gerenciar automaticamente o tráfego de rede',
        'Armazenar cópias de backup dos dados da aplicação',
        'Configurar políticas de escalabilidade',
      ],
      a: 0,
      e: 'A AMI é o **molde** que garante instâncias idênticas.',
    },
    {
      q: 'Uma empresa precisa notificar a engenharia quando um bug é reportado. Alguns membros devem ser avisados na hora, outros processam os relatórios depois. Qual serviço atende?',
      o: ['Amazon SNS', 'Amazon SQS', 'Elastic Load Balancing (ELB)', 'Amazon EC2'],
      a: 0,
      e: 'O **SNS** publica a notificação para vários assinantes. Quem precisa na hora recebe e-mail ou SMS, e quem processa depois assina por meio de uma fila SQS. É o padrão SNS mais SQS.',
    },
    {
      q: 'Como o Amazon EC2 Auto Scaling funciona?',
      o: [
        'Adiciona instâncias quando a carga é alta, mas não diminui quando a demanda cai.',
        'Ajusta apenas o tipo da instância conforme a carga, mas nunca o número de instâncias.',
        'Exige intervenção manual de um administrador para adicionar ou remover instâncias a cada mudança.',
        'Adiciona ou remove instâncias automaticamente com base em dados de desempenho e métricas.',
      ],
      a: 3,
      e: 'Escala **para cima e para baixo**, automaticamente.',
    },
    {
      q: 'Uma empresa tem workloads críticas em estado estacionário e trabalhos em lote não urgentes. Como otimizar custos com Savings Plans e instâncias spot?',
      o: [
        'Savings Plans para todas as workloads, evitando spot.',
        'Savings Plans para workloads críticas e spot para os trabalhos não urgentes.',
        'Savings Plans para workloads sem urgência e spot para as críticas.',
        'Spot para todas, evitando Savings Plans.',
      ],
      a: 1,
      e: 'Constante e crítico: compromisso. Flexível e interrompível: spot.',
      d: 4,
    },
    {
      q: 'Como o EC2 Auto Scaling e o Elastic Load Balancing trabalham juntos?',
      o: [
        'O Auto Scaling gerencia o roteamento e o ELB gerencia a escalabilidade das instâncias do grupo.',
        'O Auto Scaling ajusta o número de instâncias e o ELB distribui o tráfego uniformemente entre elas.',
        'O ELB escala o número de instâncias e o Auto Scaling ajusta o tráfego entre elas.',
        'Operam de forma independente e não podem ser usados na mesma arquitetura.',
      ],
      a: 1,
      e: 'Auto Scaling = quantidade. ELB = distribuição.',
    },
    {
      q: 'Uma agência desenvolve um novo app web com crescimento incerto nos primeiros meses e prioriza flexibilidade, sem compromisso de longo prazo. Qual opção de preço?',
      o: ['Sob demanda', 'Instâncias spot', 'Savings Plans', 'Instâncias reservadas'],
      a: 0,
      e: 'Sem compromisso e com incerteza: **sob demanda**.',
      d: 4,
    },
    {
      q: 'Qual ferramenta interage com os serviços da AWS por meio de uma GUI?',
      o: [
        'Amazon EC2',
        'Console de Gerenciamento da AWS',
        'AWS Command Line Interface (AWS CLI)',
        'AWS SDK',
      ],
      a: 1,
      e: 'Console = interface gráfica.',
    },
    {
      q: 'Uma startup hospeda um novo app web em instâncias de Uso Geral. Qual a justificativa?',
      o: [
        'Foi projetada para alta capacidade de armazenamento, necessária para bancos de dados grandes.',
        'Foi projetada para apps que consomem muita memória, como bancos de dados em memória e grandes caches.',
        'Entrega o maior desempenho para tarefas computacionalmente intensivas como renderização e ML.',
        'Oferece combinação equilibrada de computação, memória e rede, com custo eficiente à medida que a base cresce.',
      ],
      a: 3,
      e: 'Uso geral: **equilíbrio**.',
    },
    {
      q: 'O que acontece se um componente falhar em uma arquitetura fracamente acoplada?',
      o: [
        'O sistema pode continuar funcionando, pois os outros componentes são independentes.',
        'Todos os outros componentes precisam ser reiniciados manualmente pela equipe.',
        'O sistema muda para componentes de backup sem nenhuma intervenção.',
        'A falha gera efeito cascata e todo o sistema acaba falhando em seguida.',
      ],
      a: 0,
      e: 'Acoplamento fraco isola falhas.',
    },
    {
      q: 'Uma empresa de mídia renderiza efeitos visuais e simulações complexas e precisa de aceleradores de hardware. Qual instância é a melhor?',
      o: [
        'Otimizada para memória',
        'Computação acelerada',
        'Otimizada para computação',
        'Uso geral',
      ],
      a: 1,
      e: 'Aceleradores (GPU) = **computação acelerada**.',
    },
    {
      q: 'No contexto do Amazon EC2, qual a definição correta de multilocação?',
      o: [
        'Cada instância roda isolada em sua própria rede privada física',
        'Instâncias em hardware dedicado a um único cliente individual',
        'Vários usuários compartilham a mesma infraestrutura, com isolamento entre si',
        'Instâncias que ficam restritas a uma única Região e não migram',
      ],
      a: 2,
      e: 'Na prática, **várias instâncias de clientes diferentes compartilham o mesmo host físico**, isoladas pelo hipervisor.',
    },
  ],
};
