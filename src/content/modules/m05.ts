// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m5: Module = {
  id: 'm5',
  n: 5,
  domain: 3,
  title: 'Redes',
  sub: 'VPC, sub-redes, gateways, grupos de segurança, NACLs e conexões com o mundo externo',
  blurb: 'Sua rede privada dentro da AWS e as portas que você decide abrir.',
  lessons: [
    {
      id: 'l1',
      title: 'Amazon VPC, sub-redes e gateways',
      goal: 'Desenhar uma VPC com sub-rede pública e privada.',
      blocks: [
        'Uma **VPC** (Virtual Private Cloud) é a sua rede privada e isolada dentro da AWS. Você escolhe o intervalo de IPs e organiza os recursos em **sub-redes**. Cada sub-rede fica em **uma AZ**.',
        {
          t: 'table',
          head: ['Peça', 'Para que serve'],
          rows: [
            ['Sub-rede pública', 'Tem rota para a internet. Ex.: servidores web e balanceadores.'],
            [
              'Sub-rede privada',
              'Sem acesso direto da internet. Ex.: bancos de dados e servidores de aplicação.',
            ],
            ['Internet Gateway (IGW)', 'A porta de entrada e saída da internet para a VPC.'],
            [
              'NAT Gateway',
              'Deixa recursos **privados** acessarem a internet (atualizações) sem serem acessados de fora.',
            ],
            ['Virtual Private Gateway', 'Lado AWS de uma conexão VPN com a rede da empresa.'],
            ['Tabela de rotas', 'Decide para onde vai o tráfego de cada sub-rede.'],
          ],
        },
        {
          t: 'exam',
          x: 'O que torna uma sub-rede "pública" é a **rota para um Internet Gateway**. Banco de dados vai em sub-rede **privada**.',
        },
      ],
      flow: {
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
      game: {
        t: 'classify',
        title: 'Pública ou privada?',
        buckets: ['Sub-rede pública', 'Sub-rede privada'],
        items: [
          ['Servidor web que recebe visitantes', 0],
          ['Banco de dados de produção', 1],
          ['Balanceador de carga voltado à internet', 0],
          ['Servidor de aplicação interno', 1],
          ['Recurso com rota para o Internet Gateway', 0],
          ['Recurso que só acessa a internet via NAT', 1],
        ],
      },
      check: [
        {
          q: 'Onde devemos colocar um banco de dados que não pode ser acessado diretamente pela internet?',
          o: [
            'Em uma sub-rede privada',
            'Em uma sub-rede pública',
            'Fora da VPC',
            'No Internet Gateway',
          ],
          a: 0,
          e: 'Banco de dados fica em **sub-rede privada**.',
        },
      ],
      terms: [
        ['Amazon VPC', 'Rede virtual privada e isolada na AWS.'],
        ['Sub-rede', 'Faixa de IPs da VPC dentro de uma AZ. Pode ser pública ou privada.'],
        ['Internet Gateway', 'Conecta a VPC à internet.'],
        [
          'NAT Gateway',
          'Permite saída para a internet de recursos privados, sem acesso de entrada.',
        ],
      ],
    },
    {
      id: 'l2',
      title: 'Grupos de segurança e NACLs',
      goal: 'Diferenciar o firewall da instância do firewall da sub-rede.',
      blocks: [
        {
          t: 'table',
          head: ['', 'Grupo de segurança', 'Network ACL (NACL)'],
          rows: [
            ['Nível', 'Instância (interface de rede)', 'Sub-rede'],
            [
              'Estado',
              '**Stateful**: se a entrada é permitida, a resposta volta sozinha',
              '**Stateless**: entrada e saída precisam de regras',
            ],
            ['Regras', 'Só **permitir** (Allow)', '**Permitir e negar**'],
            [
              'Padrão',
              'Nega toda entrada, permite toda saída',
              'A NACL **padrão** da conta permite todo o tráfego. Uma NACL **personalizada** nega tudo até você criar regras (e toda NACL tem uma regra final de negação)',
            ],
            ['Avaliação', 'Todas as regras juntas', 'Em ordem numérica'],
          ],
        },
        {
          t: 'tip',
          x: 'Segurança em **camadas**: a NACL é o segurança do prédio (sub-rede). O grupo de segurança é a porta de cada sala (instância).',
        },
        {
          t: 'exam',
          x: '"Bloquear um IP específico" exige **NACL** (só ela tem regra de negação). "Stateful" é **grupo de segurança**.',
        },
      ],
      game: {
        t: 'classify',
        title: 'Grupo de segurança ou NACL?',
        buckets: ['Grupo de segurança', 'Network ACL'],
        items: [
          ['Funciona no nível da instância', 0],
          ['Funciona no nível da sub-rede', 1],
          ['Stateful', 0],
          ['Stateless', 1],
          ['Suporta regras de negação (Deny)', 1],
          ['Só tem regras de permissão (Allow)', 0],
          ['Bloquear o IP de um atacante', 1],
        ],
      },
      check: [
        {
          q: 'Qual recurso funciona como firewall stateful no nível da instância?',
          o: ['Grupo de segurança', 'Network ACL', 'Internet Gateway', 'Tabela de rotas'],
          a: 0,
          e: '**Grupo de segurança** = stateful, por instância, só Allow.',
          d: 2,
        },
      ],
      terms: [
        ['Grupo de segurança', 'Firewall stateful da instância. Só regras de permissão.'],
        ['Network ACL', 'Firewall stateless da sub-rede. Permite e nega.'],
        ['Stateful', 'A resposta ao tráfego permitido é liberada automaticamente.'],
      ],
    },
    {
      id: 'l3',
      title: 'Conectar a VPC ao mundo',
      goal: 'Escolher entre VPN, Direct Connect, peering e Transit Gateway.',
      blocks: [
        {
          t: 'table',
          head: ['Opção', 'Como funciona', 'Pista de prova'],
          rows: [
            [
              'AWS Site-to-Site VPN',
              'Túnel criptografado pela **internet pública** entre sua rede e a VPC.',
              'Rápido de configurar e barato',
            ],
            [
              'AWS Client VPN',
              'VPN gerenciada e **elástica** (baseada em OpenVPN) para pessoas **remotas** acessarem a AWS e redes locais de qualquer lugar.',
              'Escalar rápido o acesso de uma força de trabalho remota',
            ],
            [
              'AWS Direct Connect',
              'Linha **dedicada e privada** entre seu data center e a AWS. Não passa pela internet.',
              'Desempenho consistente, grande volume, menor latência',
            ],
            ['VPC peering', 'Conecta duas VPCs de forma privada.', 'Duas VPCs conversando'],
            [
              'AWS Transit Gateway',
              'Hub central que conecta muitas VPCs e redes locais.',
              'Muitas conexões, topologia simples',
            ],
            [
              'AWS PrivateLink e VPC endpoints',
              'Conexão **privada** entre VPCs e serviços, sem passar pela internet.',
              'Falar com o S3 sem passar pela internet',
            ],
            [
              'Amazon API Gateway',
              'Serviço para **criar, publicar, manter, monitorar e proteger APIs** em qualquer escala. Não é uma conexão de rede.',
              'Expor APIs para suas aplicações',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'VPN = **criptografado, mas pela internet**. Direct Connect = **conexão física dedicada, fora da internet**. Se o enunciado diz "evitar a internet pública" ou "largura de banda consistente", é Direct Connect.',
        },
      ],
      game: {
        t: 'match',
        title: 'Necessidade e solução',
        pairs: [
          ['Túnel criptografado pela internet, rápido de configurar', 'Site-to-Site VPN'],
          ['Linha dedicada e privada até o data center', 'AWS Direct Connect'],
          ['Conectar duas VPCs', 'VPC peering'],
          ['Hub para interligar dezenas de VPCs', 'Transit Gateway'],
        ],
      },
      check: [
        {
          q: 'Uma empresa precisa de uma conexão privada e dedicada entre seu data center e a AWS, que não use a internet pública. Qual serviço?',
          o: ['AWS Direct Connect', 'AWS Site-to-Site VPN', 'Amazon CloudFront', 'AWS Shield'],
          a: 0,
          e: '**Direct Connect** é a linha dedicada fora da internet.',
        },
      ],
      terms: [
        [
          'AWS Site-to-Site VPN',
          'Conexão criptografada entre a rede local e a VPC, pela internet.',
        ],
        ['AWS Direct Connect', 'Conexão dedicada e privada entre a rede local e a AWS.'],
        ['Transit Gateway', 'Hub central que conecta várias VPCs e redes.'],
        ['VPC peering', 'Conexão privada entre duas VPCs.'],
      ],
    },
  ],
};
