// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { Module } from '../types';

export const m9: Module = {
  id: 'm9',
  n: 9,
  domain: 2,
  title: 'Segurança',
  sub: 'Autenticação, IAM, proteção de redes, proteção de dados e detecção de incidentes',
  blurb:
    'O domínio mais pesado da prova (30%). Dominar IAM e o modelo de responsabilidade compartilhada resolve boa parte dele.',
  lessons: [
    {
      id: 'l1',
      title: 'Introdução à segurança e responsabilidade compartilhada',
      goal: 'Diferenciar autenticação e autorização e dividir as responsabilidades entre cliente e AWS.',
      blocks: [
        '**Autenticação** verifica **quem você é**, por credenciais como usuário e senha. **Autorização** define **o que você pode fazer**: direitos de acesso e permissões.',
        {
          t: 'img',
          src: 'seguranca-nuvem.png',
          cap: 'Modelo de responsabilidade compartilhada da AWS',
        },
        {
          t: 'table',
          head: ['', 'Cliente: segurança **NA** nuvem', 'AWS: segurança **DA** nuvem'],
          rows: [
            [
              'Responsável por',
              'Dados, sistemas e aplicações; quais dados e workloads rodar; quais serviços usar; quem tem acesso',
              'Software que move os serviços, camada de virtualização, hardware e infraestrutura global',
            ],
            [
              'Inclui',
              'Configurar IAM, criptografia, firewalls, patches do seu SO',
              'Regiões, Zonas de Disponibilidade e locais da borda',
            ],
          ],
        },
        '### Controles de segurança da AWS',
        {
          t: 'ul',
          items: [
            '**Prevenir** incidentes com bom gerenciamento de permissões e acessos.',
            '**Proteger** redes, aplicações e dados.',
            '**Detectar e responder** aos incidentes quando ocorrerem.',
          ],
        },
        {
          t: 'exam',
          x: 'Decore: **AWS cuida DA nuvem** (infraestrutura). **Cliente cuida NA nuvem** (o que ele coloca lá e como configura).',
        },
      ],
      flow: {
        title: 'Quem protege o quê',
        w: 640,
        h: 270,
        groups: [
          { l: 'Cliente: segurança NA nuvem', x: 10, y: 10, w: 300, h: 250 },
          { l: 'AWS: segurança DA nuvem', x: 330, y: 10, w: 300, h: 250 },
        ],
        nodes: [
          { id: 'dados', l: 'Dados', s: 'e aplicações', k: 'doc', x: 100, y: 90 },
          { id: 'iam', l: 'Acesso', s: 'IAM e permissões', k: 'key', x: 230, y: 90 },
          { id: 'cfg', l: 'Configuração', s: 'firewall e SO', k: 'gear', x: 165, y: 200 },
          { id: 'hw', l: 'Hardware', s: 'data centers', k: 'server', x: 410, y: 90 },
          { id: 'virt', l: 'Virtualização', s: 'e software base', k: 'box', x: 540, y: 90 },
          { id: 'glob', l: 'Infra global', s: 'Regiões e AZs', k: 'globe', x: 475, y: 200 },
        ],
        links: [
          ['dados', 'iam'],
          ['iam', 'cfg'],
          ['hw', 'virt'],
          ['virt', 'glob'],
        ],
        steps: [
          {
            t: 'O **cliente** protege os dados e as aplicações que cria.',
            on: ['dados', 'cfg'],
            grp: [0],
          },
          { t: 'E controla **quem tem acesso** com o IAM.', on: ['iam'], grp: [0] },
          {
            t: 'A **AWS** protege hardware, virtualização e a infraestrutura global.',
            on: ['hw', 'virt', 'glob'],
            grp: [1],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'De quem é a responsabilidade?',
        buckets: ['Cliente', 'AWS'],
        items: [
          ['Proteger os dados armazenados no S3 e no RDS', 0],
          ['Decidir quem tem acesso aos recursos', 0],
          ['Segurança física dos data centers', 1],
          ['Manter o hipervisor do EC2', 1],
          ['Escolher quais serviços e workloads usar', 0],
          ['Proteger as Regiões e Zonas de Disponibilidade', 1],
        ],
      },
      check: [
        {
          q: 'Depois do login, o sistema verifica se o cliente tem privilégios para transferir USD 10.000. Que verificação é essa?',
          o: ['Autorização', 'Autenticação', 'Criptografia', 'Auditoria'],
          a: 0,
          e: 'Login é **autenticação**. Verificar o que a pessoa pode fazer é **autorização**.',
        },
        {
          q: 'Uma aplicação usa EC2, RDS e S3 com dados de pacientes. Quem protege os dados e controla o acesso?',
          o: ['O cliente', 'A AWS', 'O provedor de internet', 'O fabricante do hardware'],
          a: 0,
          e: 'Segurança **na** nuvem é do cliente.',
        },
      ],
      terms: [
        ['Autenticação', 'Verificar a identidade de quem acessa.'],
        ['Autorização', 'Definir o que a identidade pode fazer.'],
        ['Segurança NA nuvem', 'Responsabilidade do cliente: dados, acessos e configuração.'],
        ['Segurança DA nuvem', 'Responsabilidade da AWS: infraestrutura e software base.'],
      ],
    },
    {
      id: 'l2',
      title: 'Impedir acesso não autorizado: IAM',
      goal: 'Descrever identidades e políticas do IAM e o princípio de menor privilégio.',
      blocks: [
        'No **AWS IAM**, por padrão **toda ação é negada**. Você concede permissão explícita e só o necessário: é o **princípio de menor privilégio**.',
        {
          t: 'table',
          head: ['Item do IAM', 'O que é'],
          rows: [
            [
              '**Usuário-raiz**',
              'Dono da conta, pode tudo. Use senha forte e **MFA**, e evite no dia a dia: crie um usuário IAM para as tarefas rotineiras',
            ],
            [
              '**Usuário IAM**',
              'Pessoa ou aplicação com nome e credenciais próprias. Crie um por pessoa',
            ],
            ['**Grupo IAM**', 'Conjunto de usuários: quem está no grupo herda as permissões'],
            [
              '**Perfil (role)**',
              'Identidade que se **assume** para obter acesso **temporário**. Ao assumir, troca as permissões anteriores pelas do perfil',
            ],
            [
              '**Política**',
              'Documento **JSON** que permite ou nega acesso, inclusive o nível (todos os buckets ou só um)',
            ],
          ],
        },
        '### Serviços que reforçam o menor privilégio',
        {
          t: 'ul',
          items: [
            '**IAM Identity Center**: gerência centralizada e **Single Sign-On** (identidade federada) em várias contas e apps.',
            '**AWS Secrets Manager**: guarda, **alterna** e recupera credenciais de banco, chaves de API e outros segredos.',
            '**AWS Systems Manager**: visão central dos nós (inclusive híbridos), com automação de patches e gerenciamento.',
          ],
        },
        {
          t: 'exam',
          x: 'Acesso **temporário** a algo: **perfil (role)**. Credenciais de banco e chaves de API: **Secrets Manager**. Login único para a força de trabalho: **IAM Identity Center**. Usuário-raiz: **MFA** e uso mínimo.',
        },
      ],
      flow: {
        title: 'Permissão no IAM: negada até ser concedida',
        w: 640,
        h: 270,
        nodes: [
          { id: 'u', l: 'Usuário', s: 'no grupo Funcionários', k: 'user', x: 74, y: 135 },
          { id: 'p', l: 'Política', s: 'JSON: permitir S3', k: 'doc', x: 270, y: 135 },
          { id: 'r', l: 'Perfil', s: 'acesso temporário', k: 'key', x: 270, y: 225 },
          { id: 's3', l: 'Bucket S3', s: 'recurso', k: 'bucket', x: 540, y: 135 },
        ],
        links: [
          ['u', 'p'],
          ['p', 's3'],
          ['u', 'r'],
          ['r', 's3'],
        ],
        steps: [
          {
            t: 'Sem permissão explícita, o acesso é **negado** por padrão.',
            on: ['u', 's3'],
            bad: ['s3'],
          },
          {
            t: 'Uma **política** permite a ação apenas naquele bucket: menor privilégio.',
            on: ['u', 'p', 's3'],
            go: [
              ['u', 'p', 'avaliada'],
              ['p', 's3', 'permite'],
            ],
          },
          {
            t: 'Para uma tarefa pontual, o usuário **assume um perfil** com credenciais temporárias.',
            on: ['u', 'r', 's3'],
            go: [
              ['u', 'r', 'assume'],
              ['r', 's3', 'temporário'],
            ],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Item do IAM e função',
        pairs: [
          ['Usuário-raiz', 'Dono da conta: proteja com MFA'],
          ['Usuário IAM', 'Pessoa ou aplicação com credenciais próprias'],
          ['Grupo IAM', 'Usuários herdam as permissões'],
          ['Perfil IAM', 'Acesso temporário ao ser assumido'],
          ['Política IAM', 'Documento JSON de permissões'],
          ['Secrets Manager', 'Guarda e alterna segredos'],
          ['IAM Identity Center', 'Single Sign-On centralizado'],
        ],
      },
      check: [
        {
          q: 'Um administrador cria a conta AWS e recebe as credenciais do usuário-raiz. O que deve fazer para protegê-la?',
          o: [
            'Definir senha forte e ativar MFA',
            'Compartilhar a senha com a equipe',
            'Usar só chaves de acesso, sem MFA',
            'Desativar o IAM',
          ],
          a: 0,
          e: 'Senha forte e **MFA**, e use o raiz o mínimo possível.',
        },
        {
          q: 'Contadores devem acessar apenas um bucket específico do S3. Que mecanismo define isso?',
          o: ['Política do IAM', 'Grupo de segurança', 'Snapshot do EBS', 'Rota da VPC'],
          a: 0,
          e: 'A **política IAM** define serviço, ação e recurso.',
        },
        {
          q: 'Uma equipe precisa gerenciar centralmente credenciais de banco e chaves de API. Qual serviço?',
          o: ['AWS Secrets Manager', 'AWS Shield', 'Amazon Macie', 'AWS WAF'],
          a: 0,
          e: '**Secrets Manager** guarda e alterna segredos.',
        },
      ],
      terms: [
        ['AWS IAM', 'Gerencia identidades e acesso. Tudo é negado até ser permitido.'],
        ['Menor privilégio', 'Conceder só as permissões necessárias.'],
        ['MFA', 'Autenticação multifator: dois ou mais métodos de verificação.'],
        ['Perfil (role)', 'Identidade assumida para acesso temporário.'],
        ['Política IAM', 'Documento JSON que permite ou nega acesso.'],
      ],
    },
    {
      id: 'l3',
      title: 'Protegendo redes e aplicações',
      goal: 'Explicar ataques DoS e DDoS e como a AWS protege contra eles.',
      blocks: [
        'Em um ataque **DoS**, o invasor inunda um aplicativo web com tráfego excessivo e as solicitações legítimas são negadas. Em um **DDoS** (distribuído), usa muitos computadores infectados (**bots zumbis**) para enviar o tráfego.',
        '### Proteção pela infraestrutura',
        {
          t: 'ul',
          items: [
            '**Grupos de segurança**: só permitem o tráfego adequado, no nível da rede da AWS.',
            '**Elastic Load Balancing**: gerencia o tráfego antes do servidor de frontend.',
            '**Regiões**: capacidade enorme, caríssimo de sobrecarregar.',
          ],
        },
        '### Proteção por serviços',
        {
          t: 'table',
          head: ['Serviço', 'O que faz'],
          rows: [
            [
              '**AWS Shield Standard**',
              'Protege **automaticamente e sem custo** contra os ataques DDoS mais comuns',
            ],
            [
              '**AWS Shield Advanced**',
              'Pago: diagnósticos detalhados e mitigação de ataques elaborados; integra com CloudFront, Route 53 e ELB',
            ],
            [
              '**AWS WAF**',
              'Firewall de aplicação web: confere o IP da requisição contra uma **web ACL** e bloqueia os endereços listados',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'DDoS: **Shield**. Bloquear IPs e filtrar requisições web com **web ACL**: **WAF**. O Shield padrão é **gratuito** e automático.',
        },
      ],
      flow: {
        title: 'Ataque DDoS barrado antes do servidor',
        w: 640,
        h: 270,
        nodes: [
          { id: 'bots', l: 'Bots zumbis', s: 'tráfego malicioso', k: 'user', x: 74, y: 70 },
          { id: 'cli', l: 'Cliente real', s: 'tráfego legítimo', k: 'laptop', x: 74, y: 200 },
          { id: 'sh', l: 'Shield + WAF', s: 'filtram', k: 'shield', x: 280, y: 135 },
          { id: 'lb', l: 'Load Balancer', s: 'distribui', k: 'lb', x: 450, y: 135 },
          { id: 'app', l: 'Aplicação', s: 'EC2', k: 'ec2', x: 580, y: 135 },
        ],
        links: [
          ['bots', 'sh'],
          ['cli', 'sh'],
          ['sh', 'lb'],
          ['lb', 'app'],
        ],
        steps: [
          {
            t: 'Bots disparam uma enxurrada de requisições.',
            on: ['bots', 'sh'],
            bad: ['bots'],
            go: [['bots', 'sh', 'DDoS']],
          },
          {
            t: '**Shield** e **WAF** barram o tráfego malicioso e os IPs bloqueados.',
            on: ['sh'],
            bad: ['bots'],
          },
          {
            t: 'Requisições legítimas passam e o **ELB** as distribui.',
            on: ['cli', 'sh', 'lb', 'app'],
            go: [
              ['cli', 'sh', 'ok'],
              ['sh', 'lb', 'ok'],
              ['lb', 'app', 'ok'],
            ],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Shield ou WAF?',
        buckets: ['AWS Shield', 'AWS WAF'],
        items: [
          ['Protege contra os ataques DDoS mais comuns sem custo', 0],
          ['Usa uma web ACL para bloquear endereços IP', 1],
          ['Versão Advanced com diagnóstico de ataques', 0],
          ['Firewall de aplicação web', 1],
          ['Integra com CloudFront, Route 53 e ELB', 0],
          ['Permite regras personalizadas para filtrar requisições', 1],
        ],
      },
      check: [
        {
          q: 'Uma boutique sofreu DDoS. Quais componentes ajudam a protegê-la na AWS? (Selecione DOIS.)',
          o: ['AWS Shield', 'Elastic Load Balancing', 'AWS Glue', 'Amazon Polly'],
          a: [0, 1],
          e: '**Shield** e **ELB** (além de grupos de segurança e Regiões) ajudam contra DDoS.',
        },
        {
          q: 'Qual serviço checa o IP de cada requisição contra uma web ACL?',
          o: ['AWS WAF', 'AWS KMS', 'Amazon Inspector', 'AWS Backup'],
          a: 0,
          e: 'O **WAF** usa web ACLs.',
        },
      ],
      terms: [
        [
          'DoS / DDoS',
          'Negação de serviço, sem ou com muitos computadores atacando ao mesmo tempo.',
        ],
        ['AWS Shield', 'Proteção contra DDoS. Standard é gratuito e Advanced é pago.'],
        ['AWS WAF', 'Firewall de aplicação web com web ACL.'],
      ],
    },
    {
      id: 'l4',
      title: 'Proteção dos dados',
      goal: 'Diferenciar criptografia em repouso e em trânsito e associar os serviços de proteção.',
      blocks: [
        'Criptografia é um mecanismo de **fechadura e chave**: só quem tem a chave lê os dados.',
        {
          t: 'ul',
          items: [
            '**Em repouso**: dados parados, como em um banco ou disco.',
            '**Em trânsito**: dados em movimento, protegidos por certificados **SSL/TLS**.',
          ],
        },
        '### Proteção integrada',
        {
          t: 'ul',
          items: [
            '**S3**: novos buckets têm criptografia por padrão e os objetos são criptografados em repouso.',
            '**EBS**: volumes e snapshots podem ser criptografados.',
            '**DynamoDB**: criptografia no servidor ativada em todas as tabelas, com chaves no KMS.',
          ],
        },
        '### Serviços de proteção de dados',
        {
          t: 'table',
          head: ['Serviço', 'Função'],
          rows: [
            [
              '**AWS KMS**',
              'Cria e gerencia **chaves criptográficas**; controla quem as usa. As chaves não saem do KMS em texto puro',
            ],
            [
              '**Amazon Macie**',
              'Usa ML para **descobrir dados sensíveis no S3** e avaliar a postura de segurança',
            ],
            [
              '**AWS Certificate Manager (ACM)**',
              'Gerencia **certificados SSL/TLS**, que criptografam dados em trânsito',
            ],
          ],
        },
        {
          t: 'exam',
          x: 'Chaves: **KMS**. Dados sensíveis no S3: **Macie**. Certificados SSL/TLS: **ACM**. Dados entre banco e aplicação: **em trânsito**.',
        },
      ],
      flow: {
        title: 'Dados protegidos em trânsito e em repouso',
        w: 640,
        h: 270,
        nodes: [
          { id: 'app', l: 'Aplicação web', s: 'cliente', k: 'laptop', x: 74, y: 135 },
          { id: 'acm', l: 'ACM', s: 'certificado TLS', k: 'lock', x: 270, y: 60 },
          { id: 'db', l: 'Banco', s: 'dados em repouso', k: 'db', x: 340, y: 150 },
          { id: 'kms', l: 'KMS', s: 'chave de criptografia', k: 'key', x: 340, y: 230 },
          { id: 'mac', l: 'Macie', s: 'acha dados sensíveis', k: 'eye', x: 560, y: 150 },
          { id: 's3', l: 'S3', s: 'bucket', k: 'bucket', x: 560, y: 60 },
        ],
        links: [
          ['app', 'db'],
          ['acm', 'app'],
          ['kms', 'db'],
          ['s3', 'mac'],
        ],
        steps: [
          {
            t: 'O **ACM** fornece o certificado TLS: o tráfego é **criptografado em trânsito**.',
            on: ['acm', 'app', 'db'],
            go: [['app', 'db', 'TLS']],
          },
          {
            t: 'No banco, os dados ficam **criptografados em repouso** com uma chave do **KMS**.',
            on: ['kms', 'db'],
            go: [['kms', 'db', 'chave']],
          },
          {
            t: 'O **Macie** varre o S3 e aponta dados sensíveis expostos.',
            on: ['s3', 'mac'],
            go: [['s3', 'mac', 'varredura']],
          },
        ],
      },
      game: {
        t: 'classify',
        title: 'Em repouso ou em trânsito?',
        buckets: ['Em repouso', 'Em trânsito'],
        items: [
          ['Dados armazenados em um banco', 0],
          ['Dados enviados do banco para a aplicação', 1],
          ['Volume EBS criptografado', 0],
          ['Conexão protegida por SSL/TLS', 1],
          ['Objetos de um bucket S3', 0],
          ['Certificados gerenciados pelo ACM', 1],
        ],
      },
      check: [
        {
          q: 'Uma empresa precisa proteger dados de clientes transferidos do banco para o aplicativo web. Que criptografia e serviço se aplicam?',
          o: [
            'Em trânsito, com certificados do AWS Certificate Manager',
            'Em repouso, com o Macie',
            'Em repouso, com o Shield',
            'Nenhuma criptografia é possível',
          ],
          a: 0,
          e: 'Dados em movimento usam **SSL/TLS**, gerenciados pelo **ACM**.',
        },
        {
          q: 'Qual serviço usa ML para descobrir dados sensíveis no Amazon S3?',
          o: ['Amazon Macie', 'AWS KMS', 'Amazon Inspector', 'AWS WAF'],
          a: 0,
          e: 'O **Macie** descobre dados sensíveis no S3.',
        },
        {
          q: 'Qual serviço cria e gerencia chaves criptográficas?',
          o: ['AWS KMS', 'AWS Backup', 'Amazon GuardDuty', 'AWS Glue'],
          a: 0,
          e: 'O **KMS** gerencia chaves.',
        },
      ],
      terms: [
        ['Criptografia em repouso', 'Protege dados armazenados.'],
        ['Criptografia em trânsito', 'Protege dados em movimento, com TLS.'],
        ['AWS KMS', 'Gerencia chaves criptográficas.'],
        ['Amazon Macie', 'Descobre dados sensíveis no S3 com ML.'],
        ['AWS Certificate Manager', 'Gerencia certificados SSL/TLS.'],
      ],
    },
    {
      id: 'l5',
      title: 'Detectar e responder a incidentes',
      goal: 'Escolher o serviço de detecção ou resposta adequado e conhecer os recursos adicionais.',
      blocks: [
        'Além de prevenir e proteger, é preciso **detectar e responder** rápido a incidentes, como vulnerabilidades sem correção.',
        {
          t: 'table',
          head: ['Serviço', 'Função'],
          rows: [
            [
              '**Amazon Inspector**',
              'Avaliações automáticas de vulnerabilidades em EC2, contêineres e funções Lambda; resultados priorizados por severidade, com recomendação de correção',
            ],
            [
              '**Amazon GuardDuty**',
              'Detecção **inteligente de ameaças**: monitora continuamente metadados da conta e atividade de rede, com IPs maliciosos conhecidos, anomalias e ML',
            ],
            [
              '**Amazon Detective**',
              'Investiga a **causa raiz** de uma ameaça com visualizações interativas em linha do tempo',
            ],
            [
              '**AWS Security Hub**',
              '**Agrega** descobertas de vários serviços em uma visão única de segurança e conformidade',
            ],
          ],
        },
        '### Recursos adicionais',
        {
          t: 'ul',
          items: [
            'Documentação de segurança: página Segurança, identidade e conformidade na AWS, **Knowledge Center**, documentação por produto e **blog de segurança da AWS**.',
            '**AWS Marketplace**: software de terceiros de detecção de ameaças, identidade e acesso, proteção de dados, conformidade e governança.',
          ],
        },
        {
          t: 'exam',
          x: 'Achar **vulnerabilidades** no software: **Inspector**. **Ameaça** em andamento: **GuardDuty**. **Investigar causa raiz**: **Detective**. **Painel único** com tudo: **Security Hub**.',
        },
      ],
      flow: {
        title: 'Do alerta à investigação',
        w: 640,
        h: 270,
        nodes: [
          { id: 'env', l: 'Ambiente AWS', s: 'contas e recursos', k: 'cloud', x: 74, y: 135 },
          { id: 'ins', l: 'Inspector', s: 'vulnerabilidades', k: 'eye', x: 270, y: 55 },
          { id: 'gd', l: 'GuardDuty', s: 'ameaças', k: 'bell', x: 270, y: 135 },
          { id: 'sh', l: 'Security Hub', s: 'visão única', k: 'shield', x: 460, y: 135 },
          { id: 'det', l: 'Detective', s: 'causa raiz', k: 'brain', x: 460, y: 225 },
          { id: 'eq', l: 'Equipe', s: 'resposta', k: 'user', x: 580, y: 60 },
        ],
        links: [
          ['env', 'ins'],
          ['env', 'gd'],
          ['ins', 'sh'],
          ['gd', 'sh'],
          ['gd', 'det'],
          ['sh', 'eq'],
        ],
        steps: [
          {
            t: 'O **Inspector** varre instâncias, contêineres e Lambda atrás de vulnerabilidades.',
            on: ['env', 'ins'],
            go: [['env', 'ins', 'varre']],
          },
          {
            t: 'O **GuardDuty** monitora atividade de rede e da conta e acusa ameaças.',
            on: ['env', 'gd'],
            go: [['env', 'gd', 'monitora']],
          },
          {
            t: 'O **Security Hub** reúne as descobertas em um só lugar.',
            on: ['ins', 'gd', 'sh'],
            go: [
              ['ins', 'sh', 'achados'],
              ['gd', 'sh', 'achados'],
            ],
          },
          {
            t: 'O **Detective** ajuda a achar a causa raiz, e a equipe responde.',
            on: ['gd', 'det', 'sh', 'eq'],
            go: [
              ['gd', 'det', 'investiga'],
              ['sh', 'eq', 'ação'],
            ],
          },
        ],
      },
      game: {
        t: 'match',
        title: 'Serviço e função',
        pairs: [
          ['Amazon Inspector', 'Procura vulnerabilidades de software'],
          ['Amazon GuardDuty', 'Detecta ameaças continuamente'],
          ['Amazon Detective', 'Investiga a causa raiz'],
          ['AWS Security Hub', 'Agrega descobertas em uma visão única'],
          ['AWS Marketplace', 'Ferramentas de segurança de terceiros'],
        ],
      },
      check: [
        {
          q: 'Uma equipe detectou uma ameaça e precisa investigar a causa raiz com visualizações interativas. Qual serviço?',
          o: ['Amazon Detective', 'Amazon Inspector', 'AWS Shield', 'AWS KMS'],
          a: 0,
          e: 'O **Detective** investiga causa raiz.',
        },
        {
          q: 'Uma agência precisa agregar automaticamente descobertas de segurança em uma visão abrangente para uma auditoria. Qual serviço?',
          o: ['AWS Security Hub', 'Amazon Macie', 'AWS Secrets Manager', 'Amazon Polly'],
          a: 0,
          e: 'O **Security Hub** agrega e organiza descobertas.',
        },
        {
          q: 'Qual serviço avalia EC2, contêineres e Lambda em busca de vulnerabilidades?',
          o: ['Amazon Inspector', 'Amazon GuardDuty', 'AWS WAF', 'AWS Backup'],
          a: 0,
          e: 'O **Inspector** faz a avaliação de vulnerabilidades.',
        },
      ],
      terms: [
        ['Amazon Inspector', 'Avaliação automática de vulnerabilidades.'],
        ['Amazon GuardDuty', 'Detecção inteligente de ameaças.'],
        ['Amazon Detective', 'Análise de causa raiz com visualizações.'],
        ['AWS Security Hub', 'Visão unificada das descobertas de segurança.'],
      ],
    },
  ],
};
