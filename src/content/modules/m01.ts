// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m1: Module = {
  id: 'm1',
  n: 1,
  domain: 1,
  title: 'Introdução à nuvem',
  sub: 'O que é nuvem, benefícios, infraestrutura global e responsabilidade compartilhada',
  blurb: 'A base de tudo. Ao fim você explica nuvem com suas palavras e sabe quem cuida de quê.',
  lessons: [
    {
      id: 'l1',
      title: 'O que é computação em nuvem',
      goal: 'Definir nuvem e diferenciar nuvem, on-premises e híbrido.',
      blocks: [
        'Pense numa cafeteria. O **cliente** faz um pedido, o **barista** (servidor) confere se o pedido é válido, prepara e entrega. Na computação, o cliente pede uma página, um dado ou um processamento, e o servidor responde. É o **modelo cliente-servidor**, a base de quase tudo na internet.',
        'A definição que a AWS usa, e que cai na prova: **entrega sob demanda de recursos de TI pela internet, com pagamento conforme o uso** (pay-as-you-go).',
        {
          t: 'ul',
          items: [
            '**Sob demanda**: você pega o recurso em segundos e devolve quando não precisa mais.',
            '**Recursos de TI**: servidores, armazenamento, bancos de dados, redes, IA/ML e mais.',
            '**Pela internet**: acesso remoto, pelo navegador, CLI ou API.',
            '**Pague pelo uso**: sem contrato longo e sem investimento inicial. Desligou o recurso, parou a cobrança.',
          ],
        },
        {
          t: 'tip',
          x: 'É como a conta de luz. Você não constrói uma usina: liga o aparelho e paga o consumo do mês.',
        },
        '### Três modelos de implantação',
        {
          t: 'table',
          head: ['Modelo', 'O que é', 'Quando faz sentido'],
          rows: [
            [
              'Nuvem',
              'Tudo roda na nuvem (migrado ou criado lá).',
              'Startups e apps novos. Máxima agilidade.',
            ],
            [
              'On-premises',
              'Seu próprio data center, mesmo com virtualização.',
              'Latência mínima ou controle físico total. Poucos benefícios de nuvem.',
            ],
            [
              'Híbrido',
              'Nuvem e on-premises trabalhando juntos.',
              'Sistemas legados ou regras que mantêm dados locais, mais nuvem para escalar e analisar.',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Pergunta clássica: "dados que precisam ficar no país por conformidade, mas picos de demanda precisam de escala". Resposta: **híbrido**.',
        },
      ],
      flow: {
        title: 'Cliente e servidor',
        h: 230,
        nodes: [
          { id: 'u', l: 'Cliente', s: 'navegador/app', k: 'laptop', x: 90, y: 115 },
          { id: 'i', l: 'Internet', k: 'globe', x: 320, y: 115 },
          { id: 's', l: 'Servidor AWS', s: 'recurso sob demanda', k: 'ec2', x: 550, y: 115 },
        ],
        links: [
          ['u', 'i'],
          ['i', 's'],
        ],
        steps: [
          {
            t: 'O **cliente** precisa de algo: abrir uma página, consultar um dado, processar um arquivo.',
            on: ['u'],
          },
          {
            t: 'Ele envia uma **requisição** pela internet.',
            on: ['u', 'i'],
            go: [['u', 'i', 'pedido']],
          },
          {
            t: 'A requisição chega ao **servidor**, que valida e processa.',
            on: ['i', 's'],
            go: [['i', 's', 'pedido']],
          },
          {
            t: 'O servidor devolve a **resposta**. Esse recurso foi alugado sob demanda, e você paga só enquanto ele existe.',
            on: ['s', 'i', 'u'],
            go: [
              ['s', 'i', 'resposta'],
              ['i', 'u', 'resposta'],
            ],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Qual implantação?',
        buckets: ['Nuvem', 'On-premises', 'Híbrida'],
        items: [
          ['Startup cria o app já dentro da AWS', 0],
          ['Banco mantém o núcleo legado no próprio data center e usa a AWS para analytics', 2],
          ['Laboratório com data center próprio e sem uso de nuvem', 1],
          ['Empresa migra todos os servidores para a AWS', 0],
          ['Órgão público guarda dados sensíveis local e escala o site na nuvem', 2],
          ['Servidores virtualizados dentro do prédio da empresa', 1],
        ],
      },
      check: [
        {
          q: 'Uma instituição precisa manter dados sensíveis no país por conformidade, mas quer escalar rápido nos picos sazonais. Mantém recursos on-premises e usa a nuvem para escalar. Que implantação é essa?',
          o: ['On-premises', 'Nuvem pública', 'Híbrida', 'De conformidade de dados'],
          a: 2,
          e: 'Recursos locais e na nuvem trabalhando juntos formam uma implantação **híbrida**. "De conformidade" não é um modelo de implantação.',
        },
      ],
      terms: [
        [
          'Computação em nuvem',
          'Entrega sob demanda de recursos de TI pela internet, com pagamento conforme o uso.',
        ],
        ['Pay-as-you-go', 'Você paga apenas pelo que consome, sem contrato nem custo inicial.'],
        ['Implantação híbrida', 'Nuvem e infraestrutura on-premises funcionando em conjunto.'],
        ['On-premises', 'Infraestrutura no data center da própria empresa.'],
      ],
    },
    {
      id: 'l2',
      title: 'Os seis benefícios da nuvem',
      goal: 'Reconhecer cada benefício a partir de uma situação.',
      blocks: [
        'A AWS resume as vantagens em **seis benefícios**. A prova adora dar um cenário e pedir qual deles se aplica.',
        {
          t: 'table',
          head: ['Benefício', 'Ideia central'],
          rows: [
            [
              'Trocar despesa fixa por variável',
              'Sem investimento inicial em hardware. Gasto acompanha o uso (CapEx vira OpEx).',
            ],
            [
              'Economias de escala massivas',
              'A AWS compra hardware em volume e repassa preços menores.',
            ],
            [
              'Parar de adivinhar capacidade',
              'Escala para cima e para baixo conforme a demanda real.',
            ],
            [
              'Mais velocidade e agilidade',
              'Recursos em minutos. Testar e descartar ideias custa pouco.',
            ],
            [
              'Parar de gastar com data centers',
              'Sem energia, refrigeração, espaço e manutenção física.',
            ],
            [
              'Alcance global em minutos',
              'Implante em várias Regiões sem montar infraestrutura local.',
            ],
          ],
        },
        {
          t: 'img',
          src: 'beneficios-recursos.png',
          cap: 'Figura do curso: recursos sob demanda na nuvem.',
        },
        {
          t: 'exam',
          x: 'Truque de leitura: "não sei quanto vou precisar" aponta para **parar de adivinhar capacidade**. "Quero crescer para outro país" aponta para **alcance global**. "Sem gasto antecipado" aponta para **despesa variável**.',
        },
      ],
      game: {
        t: 'match',
        title: 'Situação e benefício',
        pairs: [
          ['Lançamento de coleção com demanda imprevisível', 'Parar de adivinhar capacidade'],
          ['Abrir operação na Índia em poucos minutos', 'Alcance global'],
          ['Começar pequeno sem comprar servidores', 'Despesa fixa por variável'],
          ['Testar uma ideia, não gostou, descartar', 'Velocidade e agilidade'],
          [
            'Preço menor por usar a mesma infraestrutura que milhões de clientes',
            'Economias de escala',
          ],
          ['Não pagar energia nem refrigeração de data center', 'Parar de gastar com data centers'],
        ],
      },
      check: [
        {
          q: 'Uma varejista vai lançar uma linha de roupas e não consegue prever a capacidade de servidor necessária. Qual benefício é o mais relevante?',
          o: [
            'Parar de gastar com a execução e manutenção de data centers',
            'Parar de tentar adivinhar a capacidade',
            'Trocar despesas fixas por despesas variáveis',
            'Ter alcance global em questão de minutos',
          ],
          a: 1,
          e: 'A dificuldade é **prever capacidade**. Na nuvem você escala conforme a demanda real.',
        },
      ],
      terms: [
        [
          'Despesa fixa x variável',
          'Na nuvem o custo acompanha o uso, em vez de grande investimento inicial.',
        ],
        ['Economia de escala', 'Compra em massa da AWS resulta em preços menores para o cliente.'],
        ['Elasticidade', 'Aumentar e diminuir recursos automaticamente conforme a demanda.'],
      ],
    },
    {
      id: 'l3',
      title: 'Infraestrutura global: Regiões e AZs',
      goal: 'Explicar Região, Zona de Disponibilidade, alta disponibilidade e tolerância a falhas.',
      blocks: [
        'Voltando à cafeteria: se uma loja pega fogo, o cliente toma café na loja do outro quarteirão. A AWS faz o mesmo com data centers.',
        {
          t: 'ul',
          items: [
            '**Região**: local geográfico no mundo (São Paulo, Irlanda, Ohio). Tem no mínimo **três Zonas de Disponibilidade** separadas fisicamente.',
            '**Zona de Disponibilidade (AZ)**: um ou mais data centers com energia, rede e conectividade redundantes e independentes. As AZs de uma Região ficam longe o bastante para que um desastre não atinja todas.',
          ],
        },
        '**Alta disponibilidade**: a aplicação continua acessível com o mínimo de interrupção, porque outro componente assume se um falhar. **Tolerância a falhas**: o sistema continua funcionando mesmo com a falha de vários componentes, sem queda perceptível.',
        {
          t: 'tip',
          x: 'Boa prática: espalhe os recursos por **mais de uma AZ**. Se uma AZ cair, a aplicação segue de pé nas outras.',
        },
        {
          t: 'exam',
          x: 'Escolha de Região (veja o módulo 4): latência (perto do usuário), conformidade/soberania de dados, preço e serviços disponíveis. Região **não** é um data center único.',
        },
      ],
      flow: {
        title: 'Uma AZ cai',
        h: 290,
        groups: [{ l: 'Região (ex.: sa-east-1)', x: 150, y: 10, w: 490, h: 270 }],
        nodes: [
          { id: 'u', l: 'Usuários', k: 'user', x: 65, y: 145 },
          { id: 'a', l: 'AZ a', s: 'app + dados', k: 'building', x: 290, y: 55 },
          { id: 'b', l: 'AZ b', s: 'app + dados', k: 'building', x: 290, y: 145 },
          { id: 'c', l: 'AZ c', s: 'app + dados', k: 'building', x: 290, y: 235 },
          { id: 'lb', l: 'Balanceador', k: 'lb', x: 480, y: 145 },
        ],
        links: [
          ['u', 'lb'],
          ['lb', 'a'],
          ['lb', 'b'],
          ['lb', 'c'],
        ],
        steps: [
          {
            t: 'A aplicação roda em **três AZs** da mesma Região. O balanceador reparte o tráfego.',
            on: ['a', 'b', 'c', 'lb'],
            go: [
              ['u', 'lb', 'req'],
              ['lb', 'a'],
              ['lb', 'b'],
              ['lb', 'c'],
            ],
          },
          { t: 'Uma queda de energia derruba a **AZ b**.', bad: ['b'], on: ['a', 'c'] },
          {
            t: 'O balanceador deixa de enviar tráfego para a AZ b. Os usuários continuam sendo atendidos pelas AZs a e c. Isso é **alta disponibilidade**.',
            on: ['a', 'c', 'lb'],
            bad: ['b'],
            go: [
              ['u', 'lb', 'req'],
              ['lb', 'a', 'req'],
              ['lb', 'c', 'req'],
            ],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'AZ, Região ou conceito?',
        buckets: ['Região', 'Zona de Disponibilidade', 'Resiliência'],
        items: [
          ['Local geográfico com no mínimo 3 AZs', 0],
          ['Um ou mais data centers com energia e rede redundantes', 1],
          ['Distribuir recursos em várias AZs', 2],
          ['São Paulo, Irlanda, Ohio', 0],
          ['Continuar operando mesmo se um componente falhar', 2],
          ['Isolada fisicamente das outras AZs da mesma Região', 1],
        ],
      },
      check: [
        {
          q: 'Qual afirmação MELHOR descreve a alta disponibilidade na infraestrutura global da AWS?',
          o: [
            'A AWS guarda todos os dados do site em um único bucket para centralizar o gerenciamento.',
            'A AWS tem muitas opções de suporte ao cliente para as respostas estarem sempre disponíveis.',
            'A AWS fornece vários data centers em locais geográficos diferentes, para o site continuar no ar mesmo se um local tiver problemas.',
            'A AWS oferece um único data center muito seguro que aguenta todo o tráfego.',
          ],
          a: 2,
          e: 'Alta disponibilidade vem de **redundância em vários data centers e locais**. Um único data center, por mais seguro, é um ponto único de falha.',
        },
      ],
      terms: [
        ['Região AWS', 'Local geográfico com no mínimo três Zonas de Disponibilidade.'],
        [
          'Zona de Disponibilidade (AZ)',
          'Um ou mais data centers com energia, rede e conectividade redundantes.',
        ],
        [
          'Alta disponibilidade',
          'Aplicação acessível com tempo de inatividade mínimo, graças a componentes redundantes.',
        ],
        ['Tolerância a falhas', 'O sistema segue operando mesmo com falha de vários componentes.'],
      ],
    },
    {
      id: 'l4',
      title: 'Responsabilidade compartilhada',
      goal: 'Dizer o que é da AWS, o que é do cliente e o que muda conforme o serviço.',
      blocks: [
        'Regra de ouro: a AWS é responsável pela **segurança DA nuvem**. Você é responsável pela **segurança NA nuvem**.',
        {
          t: 'table',
          head: ['AWS', 'Cliente', 'Muda conforme o serviço'],
          rows: [
            [
              'Data centers e segurança física',
              'Seus dados e quais dados armazenar',
              'Aplicação de patches (SO, plataforma)',
            ],
            [
              'Hardware, redes e instalações',
              'Quem tem acesso (IAM) e como o acesso é concedido',
              'Configuração de SO, rede e firewall',
            ],
            [
              'Software de virtualização e serviços gerenciados (a parte deles)',
              'Criptografia do lado do cliente',
              'Criptografia do lado do servidor e proteção do tráfego',
            ],
          ],
        },
        {
          t: 'tip',
          x: 'Quanto mais gerenciado o serviço, menos você cuida. No **EC2** você aplica patches no sistema operacional. No **Lambda** ou no **S3**, a AWS cuida do SO e você cuida do código, dos dados e do acesso.',
        },
        {
          t: 'exam',
          x: 'Patch do sistema operacional de uma instância EC2: **cliente**. Patch do hipervisor e do hardware: **AWS**. Segurança física do data center: **AWS**. Configurar permissões IAM: **cliente**.',
        },
      ],
      game: {
        t: 'classify',
        title: 'De quem é a responsabilidade?',
        buckets: ['AWS', 'Cliente', 'Depende do serviço'],
        items: [
          ['Segurança física do data center', 0],
          ['Manutenção do hardware de rede', 0],
          ['Gerenciar quem acessa seus dados (IAM)', 1],
          ['Criptografar dados do lado do cliente', 1],
          ['Patches do sistema operacional em uma instância EC2', 1],
          ['Patches do SO em um serviço totalmente gerenciado', 2],
          ['Configuração do firewall e da rede', 2],
          ['Energia e refrigeração dos data centers', 0],
          ['Criptografia do lado do servidor', 2],
          ['Decidir quais dados guardar na nuvem', 1],
        ],
      },
      check: [
        {
          q: 'Uma atualização de segurança está disponível para o sistema operacional da sua instância EC2. Quem aplica o patch?',
          o: [
            'A AWS',
            'Sua empresa',
            'A AWS e o cliente aplicam patches separados',
            'O fornecedor do sistema operacional',
          ],
          a: 1,
          e: 'No EC2 o sistema operacional é do **cliente**. Por isso a aplicação de patches também é.',
        },
      ],
      terms: [
        [
          'Responsabilidade compartilhada',
          'AWS cuida da segurança DA nuvem; o cliente cuida da segurança NA nuvem.',
        ],
        [
          'Segurança DA nuvem',
          'Hardware, software, redes e instalações que executam os serviços AWS.',
        ],
        ['Segurança NA nuvem', 'Dados, acessos, configuração, SO e aplicações do cliente.'],
      ],
    },
    {
      id: 'l5',
      title: 'Nuvem na vida real',
      goal: 'Juntar infraestrutura global e responsabilidade compartilhada em um caso.',
      blocks: [
        'Uma empresa de e-commerce sediada em **Seattle** quer atender clientes no mundo todo. Quanto mais longe o servidor do cliente, maior a **latência**. Solução: expandir para Regiões da AWS perto dos clientes.',
        {
          t: 'ul',
          items: [
            '**Irlanda (`eu-west-1`)**: a empresa usa duas AZs na mesma Região para ganhar alta disponibilidade. Segurança física do data center é da AWS. A empresa foca em proteger e criptografar os dados.',
            '**Singapura (`ap-southeast-1`)**: atende a base de clientes na Ásia. Em vez de meses ou anos montando infraestrutura física, o time implanta em minutos.',
          ],
        },
        {
          t: 'warn',
          x: 'O texto do curso cita `ap-southwest-1` para Singapura. Esse código não existe. O correto é `ap-southeast-1`. Vale conferir códigos de Região na documentação.',
        },
      ],
      flow: {
        title: 'Expansão global',
        h: 270,
        nodes: [
          { id: 'sea', l: 'Seattle', s: 'sede', k: 'building', x: 100, y: 135 },
          { id: 'ie', l: 'Irlanda', s: 'eu-west-1 · 2 AZs', k: 'cloud', x: 330, y: 55 },
          { id: 'sg', l: 'Singapura', s: 'ap-southeast-1', k: 'cloud', x: 330, y: 215 },
          { id: 'eu', l: 'Clientes UE', k: 'user', x: 550, y: 55 },
          { id: 'as', l: 'Clientes Ásia', k: 'user', x: 550, y: 215 },
        ],
        links: [
          ['sea', 'ie'],
          ['sea', 'sg'],
          ['ie', 'eu'],
          ['sg', 'as'],
        ],
        steps: [
          {
            t: 'A sede em **Seattle** atende o mundo todo, mas clientes distantes sofrem com **latência**.',
            on: ['sea'],
          },
          {
            t: 'A empresa implanta recursos na **Irlanda**, em duas AZs. Mais perto dos clientes europeus e com **alta disponibilidade**.',
            on: ['ie', 'eu'],
            go: [
              ['sea', 'ie', 'deploy'],
              ['ie', 'eu', 'resp'],
            ],
          },
          {
            t: 'Em minutos, replica o ambiente em **Singapura**, sem construir um data center. A AWS cuida da infraestrutura física, e o cliente protege dados e acessos.',
            on: ['sg', 'as'],
            go: [
              ['sea', 'sg', 'deploy'],
              ['sg', 'as', 'resp'],
            ],
          },
        ],
      },
      game: {
        t: 'order',
        title: 'Expandir para uma nova Região',
        items: [
          'Identificar onde estão os clientes distantes',
          'Escolher uma Região AWS próxima a eles',
          'Implantar os recursos em pelo menos duas AZs',
          'Proteger e criptografar os dados e os acessos',
          'Usar a nova Região para atender os clientes com baixa latência',
        ],
      },
      terms: [
        ['Latência', 'Atraso entre pedir e receber. Cai quando o servidor fica perto do usuário.'],
        ['eu-west-1', 'Código da Região Europa (Irlanda).'],
        ['ap-southeast-1', 'Código da Região Ásia-Pacífico (Singapura).'],
      ],
    },
  ],
  quiz: [
    {
      q: 'Você explica o modelo cliente-servidor à equipe e como a nuvem se encaixa nele. Qual declaração MELHOR descreve isso?',
      o: [
        'O modelo cliente-servidor está ultrapassado e a nuvem o substituiu por completo, então hoje as aplicações já não usam servidores.',
        'O servidor só armazena dados e o cliente executa todo o processamento. A nuvem oferece apenas espaço de armazenamento e nenhuma computação.',
        'O cliente protege os dados e o servidor protege o hardware. A nuvem substitui o modelo e dispensa a comunicação entre as partes.',
        'O cliente envia solicitações ao servidor, que as processa e devolve respostas. A nuvem fornece recursos de servidor dimensionáveis pela internet.',
      ],
      a: 3,
      e: 'A nuvem não substitui o modelo, ela **entrega servidores sob demanda**, acessados pela internet.',
    },
    {
      q: 'Uma agência governamental quer controle total da infraestrutura de TI, mas usará serviços da AWS para aplicações específicas. Qual implantação é a melhor?',
      o: ['Conformidade', 'On-premises', 'Híbrida', 'Nuvem'],
      a: 2,
      e: 'Parte local, parte na AWS: **híbrida**.',
    },
    {
      q: 'Uma empresa financeira quer saber quem protege a infraestrutura física da nuvem. Qual declaração MELHOR descreve a responsabilidade dela?',
      o: [
        'Compartilha com o provedor a proteção da infraestrutura física.',
        'Não tem nenhuma responsabilidade de segurança na nuvem.',
        'A AWS protege a infraestrutura física, e a empresa foca em proteger dados e aplicações na nuvem.',
        'É totalmente responsável por proteger toda a infraestrutura física, inclusive data centers.',
      ],
      a: 2,
      e: 'Segurança **DA** nuvem (física, hardware, redes) é da AWS. Dados e aplicações são do cliente. Mas atenção: "nenhuma responsabilidade" está errado.',
      d: 2,
    },
    {
      q: 'Sua empresa lança um app web com usuários no mundo todo e quer desempenho e confiabilidade. O que MELHOR descreve os benefícios da infraestrutura global da AWS? (Selecione DUAS.)',
      o: [
        'Conformidade com padrões regulamentares',
        'Alta disponibilidade',
        'Redução de custos',
        'Facilidade de uso',
        'Tolerância a falhas',
      ],
      a: [1, 4],
      e: 'Regiões e AZs entregam **alta disponibilidade** e **tolerância a falhas** por meio de redundância.',
    },
    {
      q: 'Uma pequena empresa gosta da confiabilidade da nuvem, mas teme custos fixos. Qual declaração define a computação em nuvem e responde a essa preocupação?',
      o: [
        'É um modelo de entrega de recursos de TI pela internet. Paga-se conforme o uso, reduzindo custos fixos e dando orçamento flexível.',
        'Envolve comprar servidores dedicados e montar um data center privado, com custos fixos altos, pagos antes do uso.',
        'Reduz a necessidade de hardware adicional, mas mantém taxas mensais fixas significativas, independentes do uso.',
        'É apenas usar o servidor de outra pessoa pela internet, sem trazer nenhuma vantagem de custo real.',
      ],
      a: 0,
      e: 'Pague pelo que usar: **despesa variável**, sem custo inicial.',
    },
    {
      q: 'Qual é a responsabilidade do CLIENTE no modelo de responsabilidade compartilhada? (Selecione DUAS.)',
      o: [
        'Criptografia de dados do lado do cliente',
        'Atualização do software de computação, rede, armazenamento e banco de dados',
        'Segurança física dos data centers',
        'Gerenciamento de patches do sistema operacional (em instâncias que você gerencia)',
        'Manutenção de hardware de rede e infraestrutura',
      ],
      a: [0, 3],
      e: 'Criptografia do lado do cliente e patches do SO são do cliente. Segurança física e hardware de rede são da AWS.',
      d: 2,
    },
    {
      q: 'Uma grande empresa quer reduzir a sobrecarga de gerenciar a própria infraestrutura física. Que vantagem da nuvem a beneficia?',
      o: [
        'Aumento da velocidade e da agilidade nas implantações',
        'Parar de tentar adivinhar a capacidade necessária no futuro',
        'Benefício de economias massivas em escala na compra de hardware',
        'Parar de gastar dinheiro com a execução e a manutenção de data centers',
      ],
      a: 3,
      e: 'O foco é a **manutenção da infraestrutura física**, que passa a ser da AWS.',
    },
    {
      q: 'Qual declaração MELHOR descreve a diferença entre Regiões e Zonas de Disponibilidade?',
      o: [
        'Uma Região é um único data center e uma AZ consiste em vários data centers espalhados por diferentes países.',
        'Uma Região é um local geográfico com três ou mais AZs. Uma AZ é um local distinto dentro da Região, com um ou mais data centers discretos.',
        'Uma AZ abrange vários locais em todas as Regiões, enquanto as Regiões são pontos de acesso espalhados pelo mundo.',
        'Uma AZ contém três ou mais Regiões, e cada Região é formada por um único data center.',
      ],
      a: 1,
      e: 'Hierarquia: **Região contém AZs, e AZ contém data centers**.',
    },
  ],
};
