// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m6: Module = {
  id: 'm6',
  n: 6,
  domain: 3,
  title: 'Armazenamento',
  sub: 'Blocos (EBS), objetos (S3), arquivos (EFS e FSx) e soluções de backup e recuperação',
  blurb: 'Três tipos de armazenamento e a regra de ouro: escolha pelo padrão de acesso.',
  lessons: [
    {
      id: 'l1',
      title: 'Armazenamento em bloco: instance store e EBS',
      goal: 'Diferenciar disco temporário de disco persistente.',
      blocks: [
        'Armazenamento em **bloco** funciona como o disco de um computador: o sistema operacional formata e usa. Dois tipos para o EC2:',
        {
          t: 'table',
          head: ['', 'Instance store', 'Amazon EBS'],
          rows: [
            [
              'Onde fica',
              'Disco físico no host da instância',
              'Volume de rede anexado à instância',
            ],
            [
              'Persistência',
              '**Temporária**: os dados somem se a instância parar, for encerrada ou o host falhar',
              '**Persistente**: sobrevive ao ciclo de vida da instância',
            ],
            [
              'Backup',
              'Não há',
              '**Snapshots**: o primeiro é completo e os seguintes guardam só os blocos alterados (incrementais). Ficam no S3 e podem criar novos volumes, inclusive em outra Região ou conta',
            ],
            [
              'Uso',
              'Cache e dados temporários de alto desempenho',
              'Sistema operacional, bancos de dados, dados que não podem se perder',
            ],
            ['AZ', 'Presa à instância', 'Presa a **uma AZ** (snapshot para mover entre AZs)'],
          ],
        },
        {
          t: 'tip',
          x: 'Você é responsável por **agendar e gerenciar os snapshots**. O **Amazon Data Lifecycle Manager** automatiza a criação, a retenção e a exclusão deles, de preferência fora do horário de pico.',
        },
        {
          t: 'exam',
          x: '"Dados que precisam sobreviver a um reinício" é **EBS**. "Cache temporário muito rápido" é **instance store**. O backup do EBS é o **snapshot**.',
        },
      ],
      game: {
        t: 'classify',
        title: 'Instance store ou EBS?',
        buckets: ['Instance store', 'Amazon EBS'],
        items: [
          ['Os dados somem quando a instância é encerrada', 0],
          ['Faz backup com snapshots', 1],
          ['Disco de um banco de dados de produção', 1],
          ['Cache temporário de alto desempenho', 0],
          ['Volume persistente anexado por rede', 1],
          ['Disco físico do host', 0],
        ],
      },
      check: [
        {
          q: 'Qual armazenamento mantém os dados mesmo depois que a instância EC2 é parada?',
          o: ['Amazon EBS', 'Instance store', 'Memória RAM', 'Cache do CloudFront'],
          a: 0,
          e: '**EBS** é persistente. Instance store é temporário.',
        },
      ],
      terms: [
        [
          'Instance store',
          'Armazenamento temporário no host. Perde os dados ao parar ou encerrar.',
        ],
        ['Amazon EBS', 'Volumes de bloco persistentes para instâncias EC2, presos a uma AZ.'],
        ['Snapshot do EBS', 'Backup incremental de um volume EBS.'],
      ],
    },
    {
      id: 'l2',
      title: 'Amazon S3 e classes de armazenamento',
      goal: 'Escolher a classe do S3 pelo padrão de acesso e configurar ciclo de vida.',
      blocks: [
        'O **Amazon S3** guarda **objetos** (arquivo mais metadados) em **buckets**, com escala praticamente ilimitada e durabilidade de **99,999999999% (11 noves)**. Acesso por URL e API. Cada objeto pode ter até 5 TB.',
        {
          t: 'table',
          head: ['Classe', 'Padrão de acesso', 'Observação'],
          rows: [
            ['S3 Standard', 'Frequente', 'Padrão. Sites, apps, análises.'],
            [
              'S3 Intelligent-Tiering',
              'Desconhecido ou variável',
              'Move automaticamente entre camadas conforme o uso.',
            ],
            [
              'S3 Standard-IA',
              'Infrequente, mas precisa ser rápido',
              'Mais barato por GB, com taxa de recuperação.',
            ],
            [
              'S3 One Zone-IA',
              'Infrequente, dado recriável',
              'Uma única AZ, mais barato e menos resiliente.',
            ],
            [
              'S3 Express One Zone',
              'Dados muito acessados e sensíveis à latência',
              'Uma única AZ, acesso em milissegundos de um dígito.',
            ],
            [
              'S3 Glacier Instant Retrieval',
              'Arquivo lido raramente, resposta imediata',
              'Milissegundos.',
            ],
            ['S3 Glacier Flexible Retrieval', 'Arquivo, pode esperar minutos a horas', 'Backups.'],
            [
              'S3 Glacier Deep Archive',
              'Retenção de longo prazo (anos)',
              'Mais barata, recuperação em horas.',
            ],
            [
              'S3 Outposts',
              'Dados que precisam ficar no local',
              'Objetos no seu ambiente AWS Outposts, com as APIs do S3 e requisitos de residência de dados.',
            ],
          ],
        },
        {
          t: 'tip',
          x: 'O **S3 Lifecycle** tem dois tipos de ação: **transição** (mover para outra classe) e **expiração** (excluir). Casos comuns: logs que valem uma semana ou um mês, e dados que esfriam com o tempo. **Ciclo de vida** é automação: "após 30 dias mova para Standard-IA, após 365 dias para Deep Archive, após 7 anos exclua". Você economiza sem ação manual.',
        },
        {
          t: 'exam',
          x: 'S3 é **armazenamento de objetos**, não de blocos nem de arquivos. É regional e replica os dados em várias AZs (exceto One Zone). Hospeda sites estáticos. Para mover dados entre Regiões use **replicação entre Regiões**.',
        },
      ],
      game: {
        t: 'classify',
        title: 'Qual classe do S3?',
        buckets: [
          'Standard',
          'Standard-IA ou One Zone-IA',
          'Glacier / Deep Archive',
          'Intelligent-Tiering',
        ],
        items: [
          ['Fotos de um site muito acessadas', 0],
          ['Relatórios lidos poucas vezes por ano, mas rápidos quando precisa', 1],
          ['Arquivos fiscais guardados por 10 anos', 2],
          ['Dados com padrão de acesso imprevisível', 3],
          ['Conteúdo de um app em uso diário', 0],
          ['Cópias secundárias que podem ser recriadas', 1],
          ['Backup de longo prazo, recuperação em horas é aceitável', 2],
        ],
      },
      check: [
        {
          q: 'Uma empresa precisa guardar dados de conformidade por 7 anos, acessados quase nunca, com o menor custo possível. Qual classe do S3?',
          o: ['S3 Standard', 'S3 Glacier Deep Archive', 'S3 One Zone-IA', 'S3 Intelligent-Tiering'],
          a: 1,
          e: 'Retenção longa e acesso raro: **Glacier Deep Archive**.',
          d: 4,
        },
      ],
      terms: [
        ['Amazon S3', 'Armazenamento de objetos escalável, com durabilidade de 11 noves.'],
        ['Bucket', 'Contêiner de objetos do S3. Nome único no mundo todo.'],
        ['Ciclo de vida do S3', 'Regras que movem ou expiram objetos automaticamente.'],
        ['S3 Intelligent-Tiering', 'Move objetos entre camadas conforme o uso, automaticamente.'],
        ['S3 Glacier Deep Archive', 'Classe mais barata para retenção de longo prazo.'],
      ],
    },
    {
      id: 'l3',
      title: 'Arquivos, backup e recuperação',
      goal: 'Escolher entre EFS, FSx, Storage Gateway, AWS Backup e Elastic Disaster Recovery.',
      blocks: [
        {
          t: 'table',
          head: ['Serviço', 'O que é', 'Pista de prova'],
          rows: [
            [
              'Amazon EFS',
              'Sistema de arquivos NFS elástico e compartilhado para **Linux**, em várias AZs.',
              'Várias instâncias lendo o mesmo diretório',
            ],
            [
              'Amazon FSx',
              'Sistemas de arquivos gerenciados: **Windows File Server**, Lustre, NetApp ONTAP e OpenZFS.',
              'Windows/SMB ou HPC (Lustre)',
            ],
            [
              'AWS Storage Gateway',
              'Ponte entre o ambiente local e o armazenamento da AWS (nuvem híbrida).',
              'Backup local para o S3 mantendo acesso local',
            ],
            [
              'AWS Backup',
              'Serviço central para automatizar e gerenciar backups de vários serviços.',
              'Política única de backup',
            ],
            [
              'AWS Elastic Disaster Recovery',
              'Replica servidores para recuperação rápida após desastre.',
              'Recuperação de desastre de servidores',
            ],
            [
              'Família AWS Snow',
              'Dispositivos físicos para mover grandes volumes de dados para a AWS.',
              'Petabytes sem rede rápida',
            ],
          ],
        },
        {
          t: 'ul',
          items: [
            '**Bloco** (EBS): disco de uma instância. **Arquivo** (EFS/FSx): pastas compartilhadas por vários servidores. **Objeto** (S3): arquivos acessados por API e web.',
          ],
        },
        '### Responsabilidade compartilhada no armazenamento',
        {
          t: 'table',
          head: ['Categoria', 'A AWS cuida de', 'Você cuida de', 'Exemplos'],
          rows: [
            [
              'Totalmente gerenciado',
              'Hardware, infraestrutura e toda a pilha: durabilidade, disponibilidade, criptografia em repouso e replicação',
              'Dados, controles de acesso e configuração correta do serviço',
              'S3, EFS, FSx',
            ],
            [
              'Gerenciado',
              'Infraestrutura de armazenamento, redundância de hardware e replicação do volume',
              'Estratégia de backup, configuração de criptografia, desempenho do volume e capacidade',
              'EBS',
            ],
            [
              'Não gerenciado',
              'Só o hardware físico e a rede subjacente',
              'Tudo: dados, backup e recuperação, criptografia, desempenho e durabilidade',
              'Instance store',
            ],
          ],
        },
        {
          t: 'exam',
          x: '"Windows" e "SMB" apontam para **FSx for Windows**. "Linux compartilhado por várias instâncias" aponta para **EFS**.',
        },
      ],
      game: {
        t: 'match',
        title: 'Necessidade e serviço',
        pairs: [
          ['Sistema de arquivos Linux compartilhado em várias AZs', 'Amazon EFS'],
          ['Servidor de arquivos para Windows (SMB)', 'Amazon FSx'],
          ['Conectar o ambiente local ao S3 em um modelo híbrido', 'AWS Storage Gateway'],
          ['Política de backup centralizada para vários serviços', 'AWS Backup'],
          ['Replicar servidores para recuperar após desastre', 'Elastic Disaster Recovery'],
        ],
      },
      check: [
        {
          q: 'Várias instâncias EC2 Linux precisam acessar o mesmo sistema de arquivos ao mesmo tempo. O que usar?',
          o: ['Amazon EFS', 'Amazon EBS', 'Instance store', 'AWS Snowball'],
          a: 0,
          e: 'O **EFS** é compartilhado e elástico.',
        },
      ],
      terms: [
        ['Amazon EFS', 'Sistema de arquivos compartilhado para Linux, elástico e multi-AZ.'],
        ['Amazon FSx', 'Sistemas de arquivos gerenciados (Windows, Lustre, ONTAP, OpenZFS).'],
        ['AWS Storage Gateway', 'Conecta o ambiente local ao armazenamento da AWS.'],
        ['AWS Backup', 'Backup centralizado e automatizado entre serviços.'],
        ['AWS Elastic Disaster Recovery', 'Recuperação de desastre para servidores.'],
      ],
    },
  ],
};
