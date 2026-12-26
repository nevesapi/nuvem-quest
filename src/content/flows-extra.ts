// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { FlowPatch, LessonAddition } from './types';

/**
 * Alterações que fluxos-extra.js fazia nas lições: troca `flow` por `flows` (lista) e insere blocos.
 * `blockInserts[].at` é a posição final do bloco na lista já mesclada, em ordem crescente.
 */
export const flowsExtra: readonly FlowPatch[] = [
  {
    module: 'm4',
    lesson: 'l2',
    flows: [
      {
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
      {
        title: 'Falha em uma Zona de Disponibilidade',
        h: 290,
        w: 640,
        groups: [{ l: 'Região', x: 190, y: 8, w: 440, h: 274 }],
        nodes: [
          { id: 'u', l: 'Usuários', k: 'user', x: 60, y: 145 },
          { id: 'lb', l: 'Load Balancer', s: 'entre as AZs', k: 'lb', x: 250, y: 145 },
          { id: 'a', l: 'Aplicação', s: 'AZ A', k: 'ec2', x: 470, y: 70 },
          { id: 'b', l: 'Aplicação', s: 'AZ B', k: 'ec2', x: 470, y: 220 },
        ],
        links: [
          ['u', 'lb'],
          ['lb', 'a'],
          ['lb', 'b'],
        ],
        steps: [
          {
            t: 'Em operação normal, os usuários chegam ao balanceador, que divide o tráfego entre **duas Zonas de Disponibilidade**.',
            on: ['u', 'lb', 'a', 'b'],
            go: [
              ['u', 'lb', 'pedido'],
              ['lb', 'a', ''],
              ['lb', 'b', ''],
            ],
          },
          {
            t: 'Uma interrupção derruba a **AZ A** inteira (energia, rede ou incêndio no data center).',
            bad: ['a'],
            on: ['lb', 'b'],
          },
          {
            t: 'O balanceador detecta a falha e manda **todo o tráfego para a AZ B**. A arquitetura **multi-AZ** mantém o serviço no ar e o usuário nem percebe.',
            on: ['u', 'lb', 'b'],
            bad: ['a'],
            go: [
              ['u', 'lb', 'pedido'],
              ['lb', 'b', 'pedido'],
            ],
          },
          {
            t: 'Para sobreviver à queda de uma **Região** inteira, a mesma ideia é repetida em **várias Regiões** (multi-região).',
            on: ['a', 'b', 'lb'],
          },
        ],
      },
    ],
  },
  {
    module: 'm5',
    lesson: 'l1',
    flows: [
      {
        title: 'Requisição em uma VPC',
        w: 670,
        h: 290,
        groups: [{ l: 'VPC', x: 190, y: 8, w: 450, h: 274 }],
        nodes: [
          { id: 'u', l: 'Internet', k: 'globe', x: 60, y: 145 },
          { id: 'igw', l: 'Internet Gateway', k: 'router', x: 270, y: 145 },
          { id: 'web', l: 'Servidor web', s: 'sub-rede pública', k: 'ec2', x: 440, y: 60 },
          { id: 'app', l: 'Servidor de app', s: 'sub-rede privada', k: 'ec2', x: 440, y: 145 },
          { id: 'db', l: 'Banco de dados', s: 'sub-rede privada', k: 'db', x: 440, y: 230 },
          { id: 'nat', l: 'NAT Gateway', k: 'router', x: 590, y: 145 },
        ],
        links: [
          ['u', 'igw'],
          ['igw', 'web'],
          ['web', 'app'],
          ['app', 'db'],
          ['app', 'nat'],
          ['nat', 'igw'],
        ],
        steps: [
          {
            t: 'O usuário acessa o site. O tráfego entra pelo **Internet Gateway**.',
            on: ['u', 'igw'],
            go: [['u', 'igw', 'HTTPS']],
          },
          {
            t: 'Chega ao servidor web, na **sub-rede pública**.',
            on: ['igw', 'web'],
            go: [['igw', 'web', 'HTTPS']],
          },
          {
            t: 'O servidor web conversa com a aplicação e com o banco, que ficam em **sub-redes privadas**, sem acesso direto da internet.',
            on: ['web', 'app', 'db'],
            go: [
              ['web', 'app', 'req'],
              ['app', 'db', 'consulta'],
            ],
          },
          {
            t: 'Quando a aplicação precisa baixar uma atualização, sai pelo **NAT Gateway**. A internet não consegue iniciar conexão para dentro.',
            on: ['app', 'nat', 'igw'],
            go: [
              ['app', 'nat', 'saída'],
              ['nat', 'igw', 'saída'],
            ],
          },
        ],
      },
      {
        title: 'Montando o diagrama: nuvem, Região, VPC e sub-redes',
        w: 660,
        h: 300,
        groups: [
          { l: 'Nuvem AWS', x: 112, y: 6, w: 542, h: 288 },
          { l: 'Região', x: 124, y: 26, w: 520, h: 262 },
          { l: 'Amazon VPC', x: 136, y: 46, w: 498, h: 238 },
        ],
        nodes: [
          { id: 'u', l: 'Usuário', s: 'internet', k: 'user', x: 62, y: 150 },
          { id: 'igw', l: 'Internet Gateway', k: 'router', x: 214, y: 150 },
          { id: 'pa', l: 'Pública 1', s: 'sub-rede · AZ A', k: 'ec2', x: 368, y: 95 },
          { id: 'va', l: 'Privada 1', s: 'sub-rede · AZ A', k: 'db', x: 368, y: 222 },
          { id: 'pb', l: 'Pública 2', s: 'sub-rede · AZ B', k: 'ec2', x: 536, y: 95 },
          { id: 'vb', l: 'Privada 2', s: 'sub-rede · AZ B', k: 'db', x: 536, y: 222 },
        ],
        links: [
          ['u', 'igw'],
          ['igw', 'pa'],
          ['igw', 'pb'],
          ['pa', 'va'],
          ['pb', 'vb'],
        ],
        steps: [
          { t: 'A **nuvem AWS** é a caixa mais externa da maioria dos diagramas.', grp: [0] },
          {
            t: 'Dentro dela fica a **Região**, uma área geográfica com várias Zonas de Disponibilidade.',
            grp: [0, 1],
          },
          { t: 'Dentro da Região fica a **VPC**, a sua rede privada e isolada.', grp: [0, 1, 2] },
          {
            t: 'A VPC é dividida em **quatro sub-redes**: duas públicas (com as instâncias EC2) e duas privadas (com os bancos de dados), espalhadas por **duas AZs**.',
            grp: [0, 1, 2],
            on: ['pa', 'va', 'pb', 'vb'],
          },
          {
            t: 'Um usuário acessa pela internet e entra pelo **gateway da internet**, que leva o tráfego até as sub-redes públicas.',
            grp: [0, 1, 2],
            on: ['u', 'igw', 'pa', 'pb'],
            go: [
              ['u', 'igw', 'HTTPS'],
              ['igw', 'pa', ''],
              ['igw', 'pb', ''],
            ],
          },
          {
            t: 'As instâncias consultam os bancos de dados nas **sub-redes privadas**, que nunca ficam expostas diretamente à internet.',
            grp: [0, 1, 2],
            on: ['pa', 'va', 'pb', 'vb'],
            go: [
              ['pa', 'va', 'consulta'],
              ['pb', 'vb', 'consulta'],
            ],
          },
        ],
      },
    ],
    blockInserts: [
      {
        at: 1,
        block: {
          t: 'img',
          src: 'diagrama.png',
          cap: 'O diagrama do curso: usuário, gateway da internet, VPC, duas AZs com sub-redes públicas e privadas.',
        },
      },
      {
        at: 4,
        block: {
          t: 'img',
          src: 'beneficios-vpc.png',
          cap: 'Benefícios da VPC: mais segurança, economia de tempo e controle de acesso ao ambiente.',
        },
      },
    ],
  },
  {
    module: 'm5',
    lesson: 'l2',
    flows: [
      {
        title: 'Um pacote atravessa a NACL e o grupo de segurança',
        w: 660,
        h: 270,
        groups: [{ l: 'Sub-rede pública', x: 236, y: 24, w: 412, h: 222 }],
        nodes: [
          { id: 'c', l: 'Cliente', k: 'laptop', x: 62, y: 135 },
          { id: 'igw', l: 'Internet Gateway', k: 'router', x: 170, y: 135 },
          { id: 'nacl', l: 'Network ACL', s: 'stateless', k: 'shield', x: 330, y: 135 },
          { id: 'sg', l: 'Grupo de seg.', s: 'stateful', k: 'lock', x: 470, y: 135 },
          { id: 'ec2', l: 'Instância EC2', k: 'ec2', x: 592, y: 135 },
        ],
        links: [
          ['c', 'igw'],
          ['igw', 'nacl'],
          ['nacl', 'sg'],
          ['sg', 'ec2'],
        ],
        steps: [
          {
            t: 'Um cliente envia um pacote pela internet pública e ele chega ao **gateway da internet**.',
            on: ['c', 'igw'],
            go: [['c', 'igw', 'oi']],
          },
          {
            t: 'Antes de entrar na sub-rede, a **NACL** pergunta: "você tem permissão?" e confere a lista de regras de entrada.',
            on: ['igw', 'nacl'],
            go: [['igw', 'nacl', 'oi']],
          },
          {
            t: 'Dentro da sub-rede, o pacote encontra o **grupo de segurança** da instância, que confere a regra de entrada.',
            on: ['nacl', 'sg'],
            go: [['nacl', 'sg', 'oi']],
          },
          {
            t: 'A regra permite, e o pacote chega à instância **EC2**.',
            on: ['sg', 'ec2'],
            go: [['sg', 'ec2', 'oi']],
          },
          {
            t: 'Na volta, o grupo de segurança diz: "eu me lembro de você! Sou **stateful**." A resposta sai **sem checar regra de saída**.',
            on: ['ec2', 'sg'],
            go: [['ec2', 'sg', 'resposta']],
          },
          {
            t: 'A NACL não lembra de ninguém: "sou **stateless**, preciso verificar a lista de novo". A resposta só passa se houver **regra de saída**.',
            on: ['sg', 'nacl'],
            bad: ['nacl'],
            go: [['sg', 'nacl', 'resposta']],
          },
          {
            t: 'Liberada, a resposta volta pelo gateway da internet até o cliente.',
            on: ['nacl', 'igw', 'c'],
            go: [
              ['nacl', 'igw', 'resposta'],
              ['igw', 'c', 'resposta'],
            ],
          },
        ],
      },
      {
        title: 'Analogia: oficiais de passaporte e guardas',
        w: 660,
        h: 290,
        nodes: [
          { id: 'v', l: 'Visitante', k: 'user', x: 70, y: 145 },
          { id: 'nacl', l: 'Oficial da NACL', s: 'sub-rede', k: 'shield', x: 300, y: 70 },
          { id: 'sg', l: 'Guarda do SG', s: 'instância', k: 'lock', x: 300, y: 220 },
          { id: 'r', l: 'Recursos', s: 'na sub-rede', k: 'building', x: 560, y: 145 },
        ],
        links: [
          ['v', 'nacl'],
          ['nacl', 'r'],
          ['v', 'sg'],
          ['sg', 'r'],
        ],
        steps: [
          {
            t: '**NACL padrão:** o oficial diz "por padrão, todos são bem-vindos" na entrada e "por padrão, todos podem sair" na saída.',
            on: ['nacl', 'v', 'r'],
            go: [
              ['v', 'nacl', 'entrar'],
              ['nacl', 'r', ''],
            ],
          },
          {
            t: '**NACL personalizada:** "você está na lista, entre!". A entrada depende de uma regra de permissão.',
            on: ['nacl', 'v', 'r'],
            go: [
              ['v', 'nacl', 'na lista'],
              ['nacl', 'r', ''],
            ],
          },
          {
            t: 'Na saída: "não, você não está na minha lista personalizada". Por ser **stateless**, a NACL exige regra também para a **saída**.',
            bad: ['nacl'],
            on: ['r'],
            go: [['r', 'nacl', 'sair']],
          },
          {
            t: 'A NACL também aceita regras de **negação (Deny)**: dá para barrar um visitante específico, como o IP de um atacante.',
            bad: ['nacl'],
            on: ['v'],
          },
          {
            t: '**Grupo de segurança:** o guarda diz "ninguém entra". Por padrão, **toda entrada é negada** até você criar uma regra de permissão.',
            bad: ['sg'],
            on: ['v'],
            go: [['v', 'sg', 'entrar']],
          },
          {
            t: 'Ao sair, o visitante pede passagem e o guarda diz: "vá em frente, **não preciso verificar**". O grupo de segurança é **stateful** e só tem regras Allow.',
            on: ['r', 'sg', 'v'],
            go: [
              ['r', 'sg', 'sair'],
              ['sg', 'v', 'tchau'],
            ],
          },
        ],
      },
    ],
  },
  {
    module: 'm5',
    lesson: 'l3',
    flows: [
      {
        title: 'VPN: filiais conectadas à VPC pela internet',
        w: 640,
        h: 300,
        groups: [{ l: 'Nuvem AWS', x: 236, y: 10, w: 394, h: 280 }],
        nodes: [
          { id: 'f', l: 'Filial', k: 'building', x: 60, y: 60 },
          { id: 'dc', l: 'Data center', k: 'server', x: 60, y: 150 },
          { id: 'fa', l: 'Fábrica', k: 'building', x: 60, y: 240 },
          { id: 'vgw', l: 'Gateway virtual', s: 'privado (VGW)', k: 'plug', x: 340, y: 150 },
          { id: 'vpc', l: 'Sua VPC', s: 'recursos', k: 'cloud', x: 540, y: 150 },
        ],
        links: [
          ['f', 'vgw'],
          ['dc', 'vgw'],
          ['fa', 'vgw'],
          ['vgw', 'vpc'],
        ],
        steps: [
          {
            t: 'Uma empresa tem **filial, data center e fábrica** que precisam acessar recursos privados na VPC.',
            on: ['f', 'dc', 'fa'],
          },
          {
            t: 'Cada local abre um **túnel VPN criptografado** pela internet até o gateway privado virtual.',
            on: ['f', 'dc', 'fa', 'vgw'],
            go: [
              ['f', 'vgw', 'VPN'],
              ['dc', 'vgw', 'VPN'],
              ['fa', 'vgw', 'VPN'],
            ],
          },
          {
            t: 'O **gateway privado virtual** entrega o tráfego com segurança dentro da VPC.',
            on: ['vgw', 'vpc'],
            go: [['vgw', 'vpc', 'privado']],
          },
          {
            t: 'É rápido de configurar e barato, mas o tráfego **ainda passa pela internet pública**, então a latência varia.',
            on: ['f', 'dc', 'fa', 'vgw', 'vpc'],
          },
        ],
      },
      {
        title: 'Direct Connect: linha dedicada e failover',
        w: 660,
        h: 300,
        groups: [{ l: 'Nuvem AWS', x: 400, y: 10, w: 250, h: 280 }],
        nodes: [
          { id: 'dc', l: 'Data center', s: 'corporativo', k: 'server', x: 60, y: 150 },
          { id: 'd1', l: 'Direct Connect', s: 'conexão 1', k: 'router', x: 250, y: 80 },
          { id: 'd2', l: 'Direct Connect', s: 'conexão 2 (backup)', k: 'router', x: 250, y: 220 },
          { id: 'vgw', l: 'Gateway virtual', s: 'privado', k: 'plug', x: 450, y: 150 },
          { id: 'vpc', l: 'Sua VPC', k: 'cloud', x: 580, y: 150 },
        ],
        links: [
          ['dc', 'd1'],
          ['dc', 'd2'],
          ['d1', 'vgw'],
          ['d2', 'vgw'],
          ['vgw', 'vpc'],
        ],
        steps: [
          {
            t: 'O data center roteia o tráfego para um local do **AWS Direct Connect**, uma linha física **dedicada** à AWS.',
            on: ['dc', 'd1'],
            go: [['dc', 'd1', 'dados']],
          },
          {
            t: 'Dali, o tráfego segue para a VPC pelo **gateway privado virtual**. Tudo passa por conexão **privada**, fora da internet.',
            on: ['d1', 'vgw', 'vpc'],
            go: [
              ['d1', 'vgw', 'dados'],
              ['vgw', 'vpc', 'dados'],
            ],
          },
          {
            t: 'Uma conexão única é um ponto de falha. Aqui, a **conexão 1 cai**.',
            bad: ['d1'],
            on: ['dc'],
          },
          {
            t: 'O **failover** usa a segunda conexão e o serviço continua. Várias conexões também **somam largura de banda**.',
            on: ['dc', 'd2', 'vgw', 'vpc'],
            bad: ['d1'],
            go: [
              ['dc', 'd2', 'dados'],
              ['d2', 'vgw', 'dados'],
              ['vgw', 'vpc', 'dados'],
            ],
          },
        ],
      },
    ],
  },
  {
    module: 'm6',
    lesson: 'l2',
    flows: [
      {
        title: 'Ciclo de vida do S3: o dado esfria e fica mais barato',
        w: 680,
        h: 250,
        nodes: [
          { id: 'st', l: 'S3 Standard', s: 'acesso frequente', k: 'bucket', x: 70, y: 125 },
          { id: 'ia', l: 'Standard-IA', s: 'pouco acessado', k: 'bucket', x: 235, y: 125 },
          { id: 'gl', l: 'Glacier', s: 'arquivo', k: 'box', x: 400, y: 125 },
          { id: 'da', l: 'Deep Archive', s: 'retenção longa', k: 'box', x: 565, y: 125 },
          { id: 'x', l: 'Excluir', s: 'fim do prazo', k: 'tag', x: 565, y: 215 },
        ],
        links: [
          ['st', 'ia'],
          ['ia', 'gl'],
          ['gl', 'da'],
          ['da', 'x'],
        ],
        steps: [
          {
            t: 'Um arquivo novo entra no **S3 Standard**, a classe para dados acessados com frequência.',
            on: ['st'],
          },
          {
            t: 'Uma regra de **ciclo de vida** move o objeto para **Standard-IA** depois de 30 dias sem uso. Armazenar fica mais barato, e há taxa de recuperação.',
            on: ['st', 'ia'],
            go: [['st', 'ia', '30 dias']],
          },
          {
            t: 'Depois de 90 dias, ele vai para o **Glacier**, para arquivar a custo menor.',
            on: ['ia', 'gl'],
            go: [['ia', 'gl', '90 dias']],
          },
          {
            t: 'Para guardar por anos por quase nada, vai para o **Glacier Deep Archive**.',
            on: ['gl', 'da'],
            go: [['gl', 'da', '1 ano']],
          },
          {
            t: 'No fim do prazo de retenção, a regra pode **excluir** o objeto de forma automática.',
            on: ['da', 'x'],
            go: [['da', 'x', '7 anos']],
          },
        ],
      },
    ],
  },
];

/** Lições que fluxos-extra.js acrescentava ao final do módulo. */
export const extraLessons: readonly LessonAddition[] = [
  {
    module: 'm5',
    lesson: {
      id: 'l4',
      title: 'Redes globais e arquiteturas na vida real',
      goal: 'Combinar Route 53, CloudFront e Global Accelerator em uma arquitetura global.',
      blocks: [
        'A **rede de borda** aproxima armazenamento e computação dos usuários, para ter menos latência. Três serviços aparecem juntos o tempo todo.',
        {
          t: 'table',
          head: ['Serviço', 'O que faz', 'Pista de prova'],
          rows: [
            [
              'Amazon Route 53',
              'DNS: converte nomes de domínio em endereços IP e roteia o usuário. É a "lista telefônica da internet".',
              'Nome de domínio, DNS, política de roteamento',
            ],
            [
              'Amazon CloudFront',
              'CDN: guarda cópias do conteúdo nos locais de borda, perto de quem acessa.',
              'Cache, conteúdo estático, vídeo sem buffer',
            ],
            [
              'AWS Global Accelerator',
              'Leva o tráfego pela rede global privada da AWS, com roteamento inteligente e failover rápido.',
              'Jogos e apps financeiros, desempenho e disponibilidade globais',
            ],
          ],
        },
        {
          t: 'tip',
          x: 'Pense em **vias expressas**: o Global Accelerator tira o tráfego das estradas congestionadas da internet e o coloca na rodovia privada da AWS.',
        },
        {
          t: 'exam',
          x: 'Tráfego pela rede global da AWS, com IPs fixos e failover rápido entre endpoints, para jogos e apps globais: **Global Accelerator**. Cache de conteúdo perto do usuário: **CloudFront**. Tradução de nome para IP e políticas de roteamento (latência, geolocalização, failover): **Route 53**.',
        },
      ],
      flows: [
        {
          title: 'De um clique até a instância EC2',
          w: 700,
          h: 300,
          groups: [{ l: 'Grupo de Auto Scaling', x: 520, y: 40, w: 168, h: 232 }],
          nodes: [
            { id: 'c', l: 'Cliente', k: 'laptop', x: 62, y: 150 },
            { id: 'r', l: 'Route 53', s: 'DNS', k: 'globe', x: 190, y: 50 },
            { id: 'cf', l: 'CloudFront', s: 'local da borda', k: 'cloud', x: 220, y: 150 },
            { id: 'alb', l: 'Load Balancer', s: 'aplicação (ALB)', k: 'lb', x: 380, y: 150 },
            { id: 'e1', l: 'EC2', s: 'instância 1', k: 'ec2', x: 604, y: 95 },
            { id: 'e2', l: 'EC2', s: 'instância 2', k: 'ec2', x: 604, y: 215 },
          ],
          links: [
            ['c', 'r'],
            ['c', 'cf'],
            ['cf', 'alb'],
            ['alb', 'e1'],
            ['alb', 'e2'],
          ],
          steps: [
            {
              t: 'O cliente acessa o site da empresa, e o navegador precisa descobrir o **endereço IP**.',
              on: ['c'],
            },
            {
              t: 'O **Route 53** faz a resolução de DNS e devolve o IP (por exemplo, 192.0.2.0) ao cliente.',
              on: ['c', 'r'],
              go: [
                ['c', 'r', 'qual o IP?'],
                ['r', 'c', '192.0.2.0'],
              ],
            },
            {
              t: 'A solicitação vai para o **local de borda do CloudFront** mais próximo. Se o conteúdo estiver em cache, a resposta já sai dali.',
              on: ['c', 'cf'],
              go: [['c', 'cf', 'pedido']],
            },
            {
              t: 'Se não estiver em cache, o CloudFront se conecta ao **Application Load Balancer**, na origem.',
              on: ['cf', 'alb'],
              go: [['cf', 'alb', 'pedido']],
            },
            {
              t: 'O balanceador envia o pacote a uma das instâncias do **grupo de Auto Scaling**, que cresce ou encolhe conforme a demanda.',
              on: ['alb', 'e1', 'e2'],
              go: [
                ['alb', 'e1', ''],
                ['alb', 'e2', ''],
              ],
            },
          ],
        },
        {
          title: 'Entrega de conteúdo para usuários no mundo todo',
          w: 660,
          h: 300,
          nodes: [
            { id: 'u1', l: 'Usuário', s: 'Tóquio', k: 'user', x: 62, y: 70 },
            { id: 'u2', l: 'Usuário', s: 'Londres', k: 'user', x: 62, y: 230 },
            { id: 'r', l: 'Route 53', s: 'política de roteamento', k: 'globe', x: 220, y: 150 },
            { id: 'b1', l: 'Borda CloudFront', s: 'Ásia', k: 'cloud', x: 395, y: 70 },
            { id: 'b2', l: 'Borda CloudFront', s: 'Europa', k: 'cloud', x: 395, y: 230 },
            { id: 'o1', l: 'Origem', s: 'Região Ásia', k: 'bucket', x: 580, y: 70 },
            { id: 'o2', l: 'Origem', s: 'Região Europa', k: 'bucket', x: 580, y: 230 },
          ],
          links: [
            ['u1', 'r'],
            ['u2', 'r'],
            ['r', 'b1'],
            ['r', 'b2'],
            ['b1', 'o1'],
            ['b2', 'o2'],
          ],
          steps: [
            {
              t: 'Usuários em **Tóquio e Londres** acessam o site da empresa por um domínio personalizado. A solicitação vai primeiro ao registro DNS no Route 53.',
              on: ['u1', 'u2', 'r'],
              go: [
                ['u1', 'r', 'dominio'],
                ['u2', 'r', 'dominio'],
              ],
            },
            {
              t: 'O **Route 53** resolve o domínio e aponta para o CloudFront. Com várias origens, uma **política de roteamento** (como a de latência) escolhe a Região mais próxima.',
              on: ['r'],
            },
            {
              t: 'Cada usuário é atendido pelo **local de borda do CloudFront** mais próximo.',
              on: ['r', 'b1', 'b2'],
              go: [
                ['r', 'b1', ''],
                ['r', 'b2', ''],
              ],
            },
            {
              t: 'O conteúdo é buscado na **origem** da Região escolhida, que usa várias Zonas de Disponibilidade para alta disponibilidade.',
              on: ['b1', 'b2', 'o1', 'o2'],
              go: [
                ['b1', 'o1', 'conteúdo'],
                ['b2', 'o2', 'conteúdo'],
              ],
            },
          ],
        },
      ],
      game: {
        t: 'classify',
        title: 'Qual serviço de rede de borda?',
        buckets: ['Route 53', 'CloudFront', 'Global Accelerator'],
        items: [
          ['Converte um nome de domínio em IP', 0],
          ['Guarda cópias de vídeos perto do espectador', 1],
          ['Usa a rede global privada da AWS com failover rápido', 2],
          ['Escolhe a Região mais próxima com política de roteamento', 0],
          ['Rede de entrega de conteúdo (CDN)', 1],
          ['Reduz o atraso para jogadores em Tóquio, Nova York e Londres', 2],
        ],
      },
      check: [
        {
          q: 'Qual serviço funciona como a "lista telefônica da internet"?',
          o: ['Amazon Route 53', 'Amazon CloudFront', 'AWS Direct Connect', 'Amazon VPC'],
          a: 0,
          e: '**Route 53** é o DNS: nome de domínio em IP.',
        },
      ],
      terms: [
        [
          'Amazon Route 53',
          'DNS: traduz nomes de domínio em IPs e roteia usuários para as aplicações.',
        ],
        [
          'Amazon CloudFront',
          'CDN que guarda cópias do conteúdo nos locais de borda para baixa latência.',
        ],
        [
          'AWS Global Accelerator',
          'Leva o tráfego pela rede global da AWS com roteamento inteligente e failover rápido.',
        ],
        ['DNS', 'Sistema que converte nomes legíveis em endereços IP.'],
      ],
    },
  },
];
