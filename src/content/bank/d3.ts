// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { QBuilder } from './builder';

/** Banco, domínio 3. A primeira alternativa é a correta; o site embaralha. */
export function declararD3(Q: QBuilder): void {
  Q(
    3,
    'EC2',
    'Qual tipo de compra de instância EC2 oferece o MAIOR desconto para cargas tolerantes a interrupções?',
    'Instâncias Spot',
    ['Instâncias sob demanda', 'Instâncias dedicadas', 'Instâncias com Savings Plans de 3 anos'],
    'As **Spot** usam capacidade ociosa com até ~90% de desconto, mas podem ser interrompidas com aviso. Ideais para lotes e processamento flexível.',
  );
  Q(
    3,
    'EC2',
    'Uma carga estável e previsível roda 24 horas por dia durante 3 anos. Qual opção de compra tende a ser MAIS econômica?',
    'Savings Plans ou instâncias reservadas',
    ['Instâncias Spot', 'Instâncias sob demanda', 'AWS Lambda com tempo ilimitado'],
    'Com compromisso de uso de 1 ou 3 anos, **Savings Plans e Reservadas** dão descontos grandes em cargas estáveis.',
  );
  Q(
    3,
    'EC2',
    'Qual opção de compra do EC2 permite começar sem compromisso e pagar por segundo ou por hora de uso?',
    'Sob demanda',
    ['Reservada', 'Spot com lance mínimo', 'Host dedicado de 3 anos'],
    'Na **sob demanda** não há contrato nem pagamento adiantado. É ideal para cargas imprevisíveis e curtas.',
  );
  Q(
    3,
    'EC2',
    'Qual família de instâncias EC2 é otimizada para cargas que exigem muita memória, como bancos de dados em memória?',
    'Otimizada para memória',
    ['Otimizada para computação', 'Otimizada para armazenamento', 'Computação acelerada'],
    'As famílias **otimizadas para memória** (R, X) atendem bancos em memória e grandes caches.',
  );
  Q(
    3,
    'EC2',
    'Qual família de instâncias EC2 é voltada para cargas com muita computação, como codificação de vídeo e modelagem científica?',
    'Otimizada para computação',
    ['Otimizada para memória', 'Uso geral', 'Otimizada para armazenamento'],
    'A família **C** tem alta proporção de CPU, boa para processamento intenso.',
  );
  Q(
    3,
    'EC2',
    'O que é uma AMI?',
    'Um modelo com sistema operacional e software usado para lançar instâncias EC2',
    [
      'Um tipo de volume de armazenamento em bloco para instâncias EC2',
      'Uma regra de firewall aplicada às instâncias de uma sub-rede',
      'Um serviço de cache de conteúdo em locais de borda',
    ],
    'A **Amazon Machine Image** guarda o que é preciso para iniciar uma instância idêntica.',
  );
  Q(
    3,
    'EC2',
    'Qual recurso do EC2 executa um script quando a instância é iniciada pela primeira vez?',
    'Dados do usuário (user data)',
    [
      'Grupo de segurança, que filtra o tráfego da instância',
      'Perfil de instância, que entrega permissões do IAM',
      'Volume raiz, que guarda o sistema operacional',
    ],
    'O **user data** automatiza a configuração inicial, como instalar pacotes.',
  );
  Q(
    3,
    'EC2',
    'O que acontece com os dados em um volume de armazenamento de instância (instance store) quando a instância é encerrada?',
    'Os dados são perdidos',
    [
      'Os dados são copiados para o S3 automaticamente',
      'Os dados são replicados em outra Região',
      'Os dados são mantidos por 30 dias',
    ],
    'O **instance store** é efêmero. Para dados persistentes, use EBS, EFS ou S3.',
  );
  Q(
    3,
    'EC2',
    'Uma empresa precisa de licenças por soquete ou núcleo de um servidor físico dedicado. Qual opção do EC2 atende?',
    'Dedicated Hosts',
    ['Instâncias Spot', 'Instâncias sob demanda padrão', 'AWS Lambda'],
    'Os **Dedicated Hosts** dão visibilidade de soquetes e núcleos, úteis para licenças por servidor.',
  );
  Q(
    3,
    'Contêineres',
    'Qual serviço executa contêineres sem que o cliente gerencie servidores ou clusters de instâncias?',
    'AWS Fargate',
    ['Amazon EC2 com Docker manual', 'Amazon EBS', 'AWS Snowball'],
    'O **Fargate** é o mecanismo serverless para contêineres no ECS e no EKS.',
  );
  Q(
    3,
    'Contêineres',
    'Qual serviço orquestra contêineres Docker de forma gerenciada, com integração nativa à AWS?',
    'Amazon ECS',
    ['Amazon RDS', 'AWS CloudTrail', 'Amazon Route 53'],
    'O **ECS** executa e escala contêineres Docker em clusters.',
  );
  Q(
    3,
    'Contêineres',
    'Qual serviço executa Kubernetes gerenciado na AWS?',
    'Amazon EKS',
    ['Amazon ECS', 'AWS Lambda', 'Amazon Lightsail'],
    'O **EKS** é o Kubernetes gerenciado. Serve a quem já usa as ferramentas do ecossistema Kubernetes.',
  );
  Q(
    3,
    'Contêineres',
    'Qual serviço armazena e gerencia imagens de contêiner?',
    'Amazon ECR',
    ['Amazon EFS', 'Amazon S3 Glacier', 'AWS Config'],
    'O **ECR** é o registro de imagens Docker, integrado a ECS, EKS e Fargate.',
  );
  Q(
    3,
    'Computação',
    'Qual serviço implanta aplicações web enviando o código, enquanto a AWS cuida do provisionamento e do balanceamento?',
    'AWS Elastic Beanstalk',
    ['AWS Direct Connect', 'Amazon Macie', 'AWS Artifact'],
    'O **Elastic Beanstalk** (PaaS) cria e gerencia a infraestrutura para você. Você só envia o código.',
  );
  Q(
    3,
    'Computação',
    'Qual serviço oferece servidores privados virtuais simples e de preço previsível, para sites e aplicações pequenas?',
    'Amazon Lightsail',
    ['AWS Outposts', 'Amazon Redshift', 'AWS Fargate'],
    'O **Lightsail** reúne computação, armazenamento e rede em planos simples e com preço fixo.',
  );
  Q(
    3,
    'Computação',
    'Qual serviço executa trabalhos de processamento em lote, provisionando a computação necessária de forma automática?',
    'AWS Batch',
    ['Amazon CloudFront', 'AWS Shield', 'AWS Organizations'],
    'O **Batch** agenda e executa grandes volumes de tarefas em lote sobre EC2 ou Fargate.',
  );
  Q(
    3,
    'Lambda',
    'Qual é o limite principal para uma função do AWS Lambda?',
    'Tempo máximo de execução de 15 minutos por invocação',
    [
      'Tempo máximo de execução de 24 horas por invocação',
      'Execução permitida apenas em instâncias reservadas',
      'Execução sem nenhum limite de memória configurável',
    ],
    'O Lambda foi feito para tarefas **curtas**: cada invocação dura até 15 minutos.',
  );
  Q(
    3,
    'Lambda',
    'Qual evento pode acionar uma função Lambda automaticamente?',
    'O envio de um objeto para um bucket do S3',
    [
      'O encerramento do contrato com a AWS',
      'A troca do plano de suporte',
      'A criação de um usuário root',
    ],
    'O Lambda reage a eventos de S3, DynamoDB, API Gateway, SQS, EventBridge e outros.',
  );
  Q(
    3,
    'Lambda',
    'Qual é o modelo de cobrança do AWS Lambda?',
    'Pelo número de invocações e pela duração da execução',
    [
      'Por hora de servidor reservado, mesmo sem nenhuma invocação',
      'Por gigabyte de disco provisionado para cada função',
      'Por usuário cadastrado na conta, com valor fixo mensal',
    ],
    'Você paga pelo que **executa**. Se a função não roda, não há custo de computação.',
  );
  Q(
    3,
    'S3',
    'Qual é uma característica do Amazon S3?',
    'Armazenamento de objetos com alta durabilidade e escala praticamente ilimitada',
    [
      'Armazenamento em bloco anexado a uma única instância EC2, com baixa latência',
      'Sistema de arquivos de rede compartilhado entre várias instâncias Windows',
      'Banco de dados relacional gerenciado, com tabelas, índices e SQL',
    ],
    'O **S3** guarda objetos em buckets, com durabilidade de 11 noves.',
  );
  Q(
    3,
    'S3',
    'Qual classe do S3 é mais indicada para dados raramente acessados, mas que precisam de acesso rápido quando solicitados?',
    'S3 Standard-IA',
    ['S3 Glacier Deep Archive', 'S3 Standard', 'S3 Outposts'],
    'A **Standard-IA** cobra menos para armazenar e cobra por recuperação, com acesso em milissegundos.',
  );
  Q(
    3,
    'S3',
    'Qual classe do S3 tem o MENOR custo, para arquivamento de longo prazo com recuperação em horas?',
    'S3 Glacier Deep Archive',
    ['S3 Standard', 'S3 Intelligent-Tiering', 'S3 Standard-IA'],
    'O **Deep Archive** é a opção mais barata para retenção de anos, com recuperação mais lenta.',
  );
  Q(
    3,
    'S3',
    'Uma empresa não sabe com que frequência os dados serão acessados. Qual classe do S3 move objetos entre camadas automaticamente?',
    'S3 Intelligent-Tiering',
    ['S3 One Zone-IA', 'S3 Glacier Flexible Retrieval', 'S3 Standard'],
    'O **Intelligent-Tiering** monitora o acesso e move os objetos para a camada mais barata adequada.',
  );
  Q(
    3,
    'S3',
    'Qual recurso do S3 move ou exclui objetos automaticamente após um período definido?',
    'Regras de ciclo de vida',
    ['Replicação entre Regiões', 'Controle de versão', 'Regras de CORS'],
    'As **regras de ciclo de vida** transitam objetos para classes mais baratas ou os expiram.',
  );
  Q(
    3,
    'S3',
    'Qual recurso do S3 mantém várias versões de um objeto, permitindo recuperar uma exclusão acidental?',
    'Versionamento',
    ['Transfer Acceleration', 'Hospedagem de site estático', 'Notificações de evento'],
    'Com o **versionamento**, uma exclusão ou sobrescrita preserva a versão anterior.',
  );
  Q(
    3,
    'S3',
    'Qual recurso do S3 hospeda um site estático diretamente a partir de um bucket?',
    'Hospedagem de site estático do S3',
    [
      'S3 Select, para consultar dados dentro de um objeto',
      'S3 Object Lock, para impedir a exclusão de objetos',
      'S3 Inventory, para listar os objetos de um bucket',
    ],
    'O S3 pode servir HTML, CSS e JavaScript diretamente, sem servidor.',
  );
  Q(
    3,
    'S3',
    'Qual classe do S3 armazena dados em uma única Zona de Disponibilidade, com custo menor?',
    'S3 One Zone-IA',
    ['S3 Standard', 'S3 Standard-IA', 'S3 Intelligent-Tiering'],
    'A **One Zone-IA** não replica entre AZs. Serve para dados que podem ser recriados.',
  );
  Q(
    3,
    'EBS',
    'Qual serviço oferece volumes de armazenamento em bloco para instâncias EC2?',
    'Amazon EBS',
    ['Amazon S3', 'Amazon EFS', 'Amazon Glacier'],
    'O **EBS** funciona como um disco virtual persistente, vinculado à instância.',
  );
  Q(
    3,
    'EBS',
    'Como fazer um backup pontual de um volume EBS?',
    'Criar um snapshot',
    [
      'Copiar o volume para uma instância Spot',
      'Excluir e recriar o volume',
      'Habilitar o Transfer Acceleration',
    ],
    'Os **snapshots** são guardados no S3 e permitem recriar o volume.',
  );
  Q(
    3,
    'EFS',
    'Qual serviço oferece um sistema de arquivos compartilhado, elástico e acessível por muitas instâncias Linux ao mesmo tempo?',
    'Amazon EFS',
    ['Amazon EBS', 'AWS Snowcone', 'Amazon Glacier'],
    'O **EFS** cresce e diminui automaticamente e pode ser montado por várias instâncias simultaneamente.',
  );
  Q(
    3,
    'FSx',
    'Qual serviço oferece um sistema de arquivos Windows totalmente gerenciado, com suporte a SMB e Active Directory?',
    'Amazon FSx for Windows File Server',
    [
      'Amazon EFS, sistema de arquivos NFS para Linux',
      'Amazon EBS, volumes de blocos para instâncias EC2',
      'Amazon S3, armazenamento de objetos em buckets',
    ],
    'O **FSx** tem variantes (Windows, Lustre, NetApp ONTAP, OpenZFS) para cargas específicas.',
  );
  Q(
    3,
    'Armazenamento',
    'Qual serviço dá acesso a armazenamento em nuvem por protocolos como NFS e SMB, a partir do ambiente local?',
    'AWS Storage Gateway',
    ['AWS Shield', 'Amazon Macie', 'AWS Batch'],
    'O **Storage Gateway** conecta o ambiente local ao armazenamento da AWS, com cache local.',
  );
  Q(
    3,
    'Armazenamento',
    'Qual serviço de backup centraliza e automatiza backups de vários serviços da AWS?',
    'AWS Backup',
    ['AWS Config', 'AWS Artifact', 'Amazon Inspector'],
    'O **AWS Backup** cria políticas centralizadas para EBS, RDS, DynamoDB, EFS e outros.',
  );
  Q(
    3,
    'RDS',
    'Qual serviço oferece bancos de dados relacionais gerenciados, com backups e patches automáticos?',
    'Amazon RDS',
    ['Amazon DynamoDB', 'Amazon S3', 'Amazon ElastiCache'],
    'O **RDS** suporta MySQL, PostgreSQL, MariaDB, Oracle, SQL Server e Db2, além do Aurora.',
  );
  Q(
    3,
    'RDS',
    'Qual recurso do RDS fornece alta disponibilidade com um standby em outra Zona de Disponibilidade?',
    'Implantação Multi-AZ',
    ['Réplicas de leitura', 'Snapshots manuais', 'Parâmetros de grupo'],
    'O **Multi-AZ** replica de forma síncrona e faz failover automático. As **réplicas de leitura** servem para escalar a leitura.',
  );
  Q(
    3,
    'RDS',
    'Qual recurso do RDS ajuda a escalar o desempenho de LEITURA de um banco muito consultado?',
    'Réplicas de leitura',
    ['Multi-AZ', 'Backups automáticos', 'Reserva de instância'],
    'As **réplicas de leitura** distribuem consultas. O Multi-AZ é para disponibilidade, não para desempenho.',
  );
  Q(
    3,
    'Aurora',
    'Qual banco da AWS é compatível com MySQL e PostgreSQL e promete desempenho maior que as versões convencionais?',
    'Amazon Aurora',
    ['Amazon DynamoDB', 'Amazon Redshift', 'Amazon Neptune'],
    'O **Aurora** é relacional, nativo da nuvem e armazena os dados em seis cópias em três AZs.',
  );
  Q(
    3,
    'DynamoDB',
    'Qual serviço é um banco de dados NoSQL de chave-valor, serverless e com latência de milissegundos em qualquer escala?',
    'Amazon DynamoDB',
    ['Amazon RDS', 'Amazon Redshift', 'Amazon Aurora'],
    'O **DynamoDB** escala automaticamente e não exige gerenciar servidores.',
  );
  Q(
    3,
    'DynamoDB',
    'Qual recurso do DynamoDB acelera leituras com cache em memória na escala de microssegundos?',
    'DynamoDB Accelerator (DAX)',
    ['Amazon S3 Select', 'Aurora Global Database', 'Amazon Kinesis'],
    'O **DAX** é um cache em memória totalmente gerenciado, feito para o DynamoDB.',
  );
  Q(
    3,
    'Redshift',
    'Qual serviço é um data warehouse para análises complexas em grandes volumes de dados?',
    'Amazon Redshift',
    ['Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon RDS'],
    'O **Redshift** é colunar e voltado a análises (OLAP). O RDS atende cargas transacionais (OLTP).',
  );
  Q(
    3,
    'ElastiCache',
    'Qual serviço fornece cache em memória (Redis ou Memcached) para reduzir a carga em bancos de dados?',
    'Amazon ElastiCache',
    ['Amazon Redshift', 'Amazon Neptune', 'Amazon DocumentDB'],
    'O **ElastiCache** dá respostas em microssegundos para dados acessados com frequência.',
  );
  Q(
    3,
    'Bancos de dados',
    'Qual serviço é um banco de dados de grafos, indicado para redes sociais e detecção de fraudes?',
    'Amazon Neptune',
    ['Amazon DocumentDB', 'Amazon Redshift', 'Amazon Timestream'],
    'O **Neptune** modela relações entre entidades de forma eficiente.',
  );
  Q(
    3,
    'Bancos de dados',
    'Qual serviço é um banco de documentos compatível com MongoDB?',
    'Amazon DocumentDB',
    ['Amazon Neptune', 'Amazon Keyspaces', 'Amazon QLDB'],
    'O **DocumentDB** armazena documentos JSON com compatibilidade com as APIs do MongoDB.',
  );
  Q(
    3,
    'Bancos de dados',
    'Qual serviço é um banco de dados de séries temporais, indicado para IoT e métricas de aplicações?',
    'Amazon Timestream',
    ['Amazon Neptune', 'Amazon RDS', 'Amazon DocumentDB'],
    'O **Timestream** é feito para dados indexados no tempo, como sensores e telemetria.',
  );
  Q(
    3,
    'Bancos de dados',
    'Qual é a melhor escolha para dados altamente estruturados com relacionamentos e consultas SQL complexas?',
    'Banco relacional, como o Amazon RDS',
    [
      'Amazon DynamoDB, banco NoSQL de chave-valor',
      'Amazon S3 Glacier, arquivamento de longo prazo',
      'Amazon Neptune, banco de dados de grafos',
    ],
    'Dados estruturados e com junções combinam com **bancos relacionais**. Para esquemas flexíveis e escala massiva, considere NoSQL.',
  );
  Q(
    3,
    'VPC',
    'O que é uma Amazon VPC?',
    'Uma rede virtual isolada, definida por você, dentro da AWS',
    [
      'Um serviço de CDN que entrega conteúdo por locais de borda',
      'Um banco de dados gerenciado, com backups automáticos',
      'Uma conexão física dedicada entre o data center e a AWS',
    ],
    'A **VPC** permite controlar faixas de IP, sub-redes, tabelas de rota e gateways.',
  );
  Q(
    3,
    'VPC',
    'O que torna uma sub-rede pública?',
    'Ter uma rota para um Internet Gateway',
    [
      'Ter instâncias com nomes curtos',
      'Estar na primeira Zona de Disponibilidade',
      'Ter um volume EBS anexado',
    ],
    'A **rota para o Internet Gateway** na tabela de rotas define uma sub-rede pública.',
  );
  Q(
    3,
    'VPC',
    'Qual recurso conecta duas VPCs para que se comuniquem usando endereços IP privados?',
    'VPC peering',
    ['AWS Shield', 'Amazon CloudFront', 'AWS Snowball'],
    'O **peering** liga duas VPCs. Para muitas VPCs, use o Transit Gateway.',
  );
  Q(
    3,
    'VPC',
    'Qual serviço conecta centenas de VPCs e redes locais por meio de um hub central?',
    'AWS Transit Gateway',
    ['VPC peering', 'Amazon Route 53', 'AWS Artifact'],
    'O **Transit Gateway** substitui malhas complexas de peering por uma topologia em estrela.',
  );
  Q(
    3,
    'VPC',
    'Qual recurso permite acessar serviços como o S3 de dentro da VPC sem passar pela internet pública?',
    'VPC endpoint',
    ['Internet Gateway', 'NAT Gateway', 'AWS WAF'],
    'Os **VPC endpoints** mantêm o tráfego dentro da rede da AWS.',
  );
  Q(
    3,
    'Conectividade',
    'Qual serviço fornece uma conexão de rede privada e dedicada entre o data center do cliente e a AWS?',
    'AWS Direct Connect',
    ['AWS Site-to-Site VPN', 'Amazon CloudFront', 'AWS Global Accelerator'],
    'O **Direct Connect** usa uma linha dedicada, com latência mais previsível. A VPN passa pela internet.',
  );
  Q(
    3,
    'Route 53',
    'Qual serviço da AWS é o DNS e também oferece registro de domínios e verificação de integridade?',
    'Amazon Route 53',
    ['Amazon CloudFront', 'AWS Direct Connect', 'Elastic Load Balancing'],
    'O **Route 53** resolve nomes e roteia usuários por políticas como latência, geolocalização e failover.',
  );
  Q(
    3,
    'Route 53',
    'Qual política do Route 53 encaminha usuários para o recurso com menor atraso de rede?',
    'Roteamento baseado em latência',
    [
      'Roteamento simples, para um único recurso',
      'Roteamento ponderado, que divide o tráfego por pesos',
      'Roteamento de failover, que usa um recurso reserva',
    ],
    'A **latência** escolhe a Região que responde mais rápido. A ponderada divide o tráfego por pesos, e a de failover usa uma opção reserva.',
  );
  Q(
    3,
    'CloudFront',
    'Qual serviço reduz a latência armazenando em cache conteúdo estático e dinâmico em locais de borda?',
    'Amazon CloudFront',
    ['Amazon EFS', 'AWS Direct Connect', 'Amazon RDS'],
    'O **CloudFront** serve o conteúdo do local de borda mais próximo do usuário.',
  );
  Q(
    3,
    'Global Accelerator',
    'Qual serviço melhora a disponibilidade e o desempenho usando a rede global da AWS e endereços IP estáticos?',
    'AWS Global Accelerator',
    ['Amazon CloudFront', 'Amazon Route 53', 'AWS Direct Connect'],
    'O **Global Accelerator** roteia o tráfego pela rede da AWS para o endpoint saudável mais próximo.',
  );
  Q(
    3,
    'ELB',
    'Qual tipo de Elastic Load Balancer é ideal para tráfego HTTP/HTTPS com roteamento por caminho ou host?',
    'Application Load Balancer',
    ['Network Load Balancer', 'Gateway Load Balancer', 'Classic Load Balancer apenas'],
    'O **ALB** atua na camada 7. O **NLB** (camada 4) atende a altíssimo desempenho e IPs estáticos.',
  );
  Q(
    3,
    'ELB',
    'Qual tipo de Elastic Load Balancer atende a milhões de requisições por segundo com latência muito baixa na camada 4?',
    'Network Load Balancer',
    ['Application Load Balancer', 'AWS WAF', 'Amazon Route 53'],
    'O **NLB** lida com TCP/UDP em alto volume e suporta IP estático por AZ.',
  );
  Q(
    3,
    'ELB',
    'Qual é o papel do Elastic Load Balancing?',
    'Distribuir o tráfego entre destinos saudáveis em várias Zonas de Disponibilidade',
    [
      'Armazenar backups das instâncias em várias Regiões do mundo',
      'Criptografar dados em repouso com chaves gerenciadas pelo cliente',
      'Converter nomes de domínio em endereços IP para os usuários finais',
    ],
    'O **ELB** reparte as requisições e para de enviar tráfego a destinos que falham nas verificações de saúde.',
  );
  Q(
    3,
    'Mensageria',
    'Qual serviço oferece filas de mensagens para desacoplar componentes de uma aplicação?',
    'Amazon SQS',
    ['Amazon SNS', 'AWS Config', 'Amazon Route 53'],
    'O **SQS** guarda mensagens até que um consumidor as processe. O **SNS** publica notificações para vários assinantes (pub/sub).',
  );
  Q(
    3,
    'Mensageria',
    'Qual serviço envia notificações por e-mail, SMS e para outras aplicações usando o modelo publicar/assinar?',
    'Amazon SNS',
    ['Amazon SQS', 'AWS Step Functions', 'Amazon Kinesis'],
    'O **SNS** distribui uma mensagem para muitos assinantes ao mesmo tempo.',
  );
  Q(
    3,
    'Mensageria',
    'Qual serviço conecta aplicações por eventos, inclusive de aplicações SaaS, com regras de roteamento?',
    'Amazon EventBridge',
    ['Amazon SQS', 'AWS Direct Connect', 'Amazon EFS'],
    'O **EventBridge** é um barramento de eventos serverless, com regras e agendamentos.',
  );
  Q(
    3,
    'Mensageria',
    'Qual serviço coordena fluxos de trabalho com várias etapas, como funções Lambda encadeadas, em formato visual?',
    'AWS Step Functions',
    ['Amazon SNS', 'Amazon CloudFront', 'AWS Backup'],
    'O **Step Functions** modela máquinas de estado com tratamento de erro e novas tentativas.',
  );
  Q(
    3,
    'API',
    'Qual serviço cria, publica e gerencia APIs REST e WebSocket em escala?',
    'Amazon API Gateway',
    ['AWS Direct Connect', 'Amazon Macie', 'AWS DataSync'],
    'O **API Gateway** é a porta de entrada das APIs e costuma acionar funções Lambda.',
  );
  Q(
    3,
    'Streaming',
    'Qual serviço coleta e processa fluxos de dados em tempo real, como cliques e telemetria?',
    'Amazon Kinesis',
    ['Amazon S3 Glacier', 'Amazon Redshift', 'AWS Backup'],
    'O **Kinesis** ingere e processa dados contínuos com baixa latência.',
  );
  Q(
    3,
    'Streaming',
    'Qual serviço executa o Apache Kafka de forma gerenciada na AWS?',
    'Amazon MSK',
    ['Amazon SQS', 'Amazon SNS', 'Amazon EventBridge'],
    'O **Amazon MSK** é o Kafka gerenciado, para quem já usa esse ecossistema.',
  );
  Q(
    3,
    'Automação',
    'Qual serviço cria e gerencia recursos da AWS por meio de modelos, tratando a infraestrutura como código?',
    'AWS CloudFormation',
    ['AWS CloudTrail', 'Amazon Inspector', 'AWS Artifact'],
    'O **CloudFormation** descreve a infraestrutura em modelos JSON ou YAML e cria pilhas repetíveis.',
  );
  Q(
    3,
    'Automação',
    'Qual ferramenta permite gerenciar serviços da AWS pela linha de comando e automatizar com scripts?',
    'AWS CLI',
    ['AWS Artifact', 'Amazon Macie', 'AWS Snowball'],
    'A **CLI** controla serviços por comandos. Os **SDKs** permitem usar a AWS dentro do código da aplicação.',
  );
  Q(
    3,
    'Automação',
    'Qual serviço fornece uma visão operacional unificada e permite executar tarefas em grande escala em instâncias?',
    'AWS Systems Manager',
    ['AWS Shield', 'Amazon Rekognition', 'Amazon Kinesis'],
    'O **Systems Manager** automatiza patches, comandos e inventário em frotas de instâncias.',
  );
  Q(
    3,
    'Monitoramento',
    'Qual serviço coleta métricas, logs e alarmes para monitorar recursos e aplicações?',
    'Amazon CloudWatch',
    ['AWS CloudTrail', 'AWS Artifact', 'AWS Organizations'],
    'O **CloudWatch** monitora desempenho e dispara alarmes. O **CloudTrail** audita chamadas de API.',
  );
  Q(
    3,
    'Monitoramento',
    'Um alarme precisa disparar quando a CPU de uma instância passar de 80%. Qual serviço é usado?',
    'Amazon CloudWatch',
    ['AWS Config', 'AWS Trusted Advisor', 'AWS Artifact'],
    'Alarmes do **CloudWatch** observam uma métrica e executam uma ação, como notificar ou escalar.',
  );
  Q(
    3,
    'Monitoramento',
    'Qual serviço rastreia requisições entre componentes de uma aplicação distribuída para encontrar gargalos?',
    'AWS X-Ray',
    ['AWS CloudTrail', 'AWS Config', 'Amazon GuardDuty'],
    'O **X-Ray** mostra o caminho e os tempos de uma requisição entre serviços.',
  );
  Q(
    3,
    'Analytics',
    'Qual serviço consulta dados no S3 com SQL padrão, sem servidores para gerenciar?',
    'Amazon Athena',
    ['Amazon Redshift apenas', 'Amazon EBS', 'AWS Direct Connect'],
    'O **Athena** é serverless e cobra pelos dados varridos em cada consulta.',
  );
  Q(
    3,
    'Analytics',
    'Qual serviço prepara e transforma dados (ETL) e mantém um catálogo de metadados?',
    'AWS Glue',
    ['Amazon Athena', 'Amazon Kinesis', 'AWS Snowball'],
    'O **Glue** descobre, cataloga e transforma dados para análise.',
  );
  Q(
    3,
    'Analytics',
    'Qual serviço cria painéis e visualizações de negócio com aprendizado de máquina embutido?',
    'Amazon QuickSight',
    ['Amazon Athena', 'Amazon Redshift', 'AWS Glue'],
    'O **QuickSight** é a ferramenta de BI da AWS, com painéis interativos.',
  );
  Q(
    3,
    'Analytics',
    'Qual serviço executa estruturas de big data, como Apache Spark e Hadoop, em clusters gerenciados?',
    'Amazon EMR',
    ['AWS Lambda', 'Amazon DynamoDB', 'AWS Backup'],
    'O **EMR** processa grandes volumes de dados com Spark, Hadoop, Hive e outros.',
  );
  Q(
    3,
    'Analytics',
    'Qual serviço fornece busca e análise de logs com o OpenSearch?',
    'Amazon OpenSearch Service',
    ['Amazon DynamoDB', 'Amazon SQS', 'AWS Backup'],
    'O **OpenSearch Service** indexa e busca grandes volumes de logs e documentos.',
  );
  Q(
    3,
    'Analytics',
    'Qual serviço ajuda a criar e gerenciar um data lake seguro, com permissões centralizadas?',
    'AWS Lake Formation',
    ['AWS Shield', 'Amazon Lightsail', 'AWS Direct Connect'],
    'O **Lake Formation** simplifica montar e proteger um data lake, em cima do S3 e do Glue.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço permite criar, treinar e implantar modelos de aprendizado de máquina?',
    'Amazon SageMaker',
    ['Amazon Rekognition', 'Amazon Polly', 'Amazon Lex'],
    'O **SageMaker** cobre todo o ciclo de ML. Rekognition, Polly e Lex são serviços de IA prontos para uso.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço analisa imagens e vídeos para identificar objetos, pessoas e texto?',
    'Amazon Rekognition',
    ['Amazon Transcribe', 'Amazon Comprehend', 'Amazon Polly'],
    'O **Rekognition** faz visão computacional por API.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço converte fala em texto?',
    'Amazon Transcribe',
    ['Amazon Polly', 'Amazon Translate', 'Amazon Lex'],
    'O **Transcribe** transcreve áudio. O **Polly** faz o contrário: texto em fala.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço converte texto em fala natural?',
    'Amazon Polly',
    ['Amazon Transcribe', 'Amazon Comprehend', 'Amazon Textract'],
    'O **Polly** sintetiza voz a partir de texto.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço extrai informações de texto, como sentimento, entidades e frases-chave?',
    'Amazon Comprehend',
    ['Amazon Textract', 'Amazon Polly', 'Amazon Rekognition'],
    'O **Comprehend** faz processamento de linguagem natural em textos.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço extrai texto e dados de documentos digitalizados, incluindo formulários e tabelas?',
    'Amazon Textract',
    ['Amazon Comprehend', 'Amazon Transcribe', 'Amazon Polly'],
    'O **Textract** vai além de OCR e reconhece a estrutura de formulários e tabelas.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço cria interfaces de conversa, como chatbots, por voz e texto?',
    'Amazon Lex',
    ['Amazon Polly', 'Amazon Textract', 'Amazon Translate'],
    'O **Lex** usa o mesmo tipo de tecnologia da Alexa para criar bots.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço traduz textos entre idiomas?',
    'Amazon Translate',
    ['Amazon Comprehend', 'Amazon Lex', 'Amazon Polly'],
    'O **Translate** faz tradução automática neural por API.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço dá acesso a modelos de base (IA generativa) de vários provedores por meio de uma única API?',
    'Amazon Bedrock',
    ['Amazon Rekognition', 'Amazon Textract', 'AWS Glue'],
    'O **Bedrock** é totalmente gerenciado e dá acesso a modelos de base sem gerenciar infraestrutura.',
  );
  Q(
    3,
    'IA/ML',
    'Qual é um assistente de IA generativa da AWS para ajudar desenvolvedores e empresas a escrever código e responder perguntas?',
    'Amazon Q',
    ['Amazon Lex', 'Amazon Polly', 'AWS Batch'],
    'O **Amazon Q** é o assistente de IA generativa para trabalho e desenvolvimento.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço oferece recomendações personalizadas, como as de um site de e-commerce?',
    'Amazon Personalize',
    ['Amazon Kendra', 'Amazon Textract', 'Amazon Lex'],
    'O **Personalize** cria recomendações em tempo real com base no comportamento dos usuários.',
  );
  Q(
    3,
    'IA/ML',
    'Qual serviço oferece busca inteligente em documentos corporativos usando linguagem natural?',
    'Amazon Kendra',
    ['Amazon Personalize', 'Amazon Polly', 'AWS Glue'],
    'O **Kendra** é a busca corporativa com ML e perguntas em linguagem natural.',
  );
  Q(
    3,
    'Outros serviços',
    'Qual serviço da AWS permite criar um contact center na nuvem?',
    'Amazon Connect',
    ['Amazon Chime', 'Amazon WorkSpaces', 'Amazon Lex apenas'],
    'O **Amazon Connect** é a central de atendimento omnichannel, com integração a Lex e Polly.',
  );
  Q(
    3,
    'Outros serviços',
    'Qual serviço fornece desktops virtuais na nuvem?',
    'Amazon WorkSpaces',
    ['Amazon AppStream 2.0', 'AWS Lambda', 'Amazon Lightsail'],
    'O **WorkSpaces** entrega desktops Windows ou Linux. O **AppStream 2.0** transmite aplicações individuais.',
  );
  Q(
    3,
    'Outros serviços',
    'Qual serviço conecta dispositivos IoT à nuvem de forma segura?',
    'AWS IoT Core',
    ['Amazon Kinesis Video Streams', 'AWS Direct Connect', 'Amazon Macie'],
    'O **IoT Core** gerencia a conexão e as mensagens de bilhões de dispositivos.',
  );
  Q(
    3,
    'Outros serviços',
    'Qual serviço orquestra as etapas de um pipeline de entrega contínua (CI/CD)?',
    'AWS CodePipeline',
    ['AWS CloudTrail', 'Amazon Inspector', 'AWS Backup'],
    'O **CodePipeline** automatiza as etapas de código, build, teste e implantação.',
  );
  Q(
    3,
    'Armazenamento',
    'Quais classes do Amazon S3 são indicadas para dados acessados raramente? (Selecione DUAS.)',
    ['S3 Standard-IA', 'S3 One Zone-IA'],
    ['S3 Standard', 'S3 Express One Zone', 'S3 Outposts'],
    'As classes **Infrequent Access** cobram menos pelo armazenamento e mais por recuperação. A Standard e a Express One Zone atendem acesso frequente.',
  );
  Q(
    3,
    'Computação',
    'Quais serviços são sem servidor, ou seja, dispensam gerenciar as instâncias subjacentes? (Selecione DUAS.)',
    ['AWS Lambda', 'AWS Fargate'],
    ['Amazon EC2', 'Amazon Lightsail', 'AWS Outposts'],
    'O **Lambda** e o **Fargate** escondem os servidores. No EC2 e no Lightsail você ainda trabalha com instâncias.',
  );
  Q(
    3,
    'Bancos de dados',
    'Quais serviços são bancos de dados NoSQL? (Selecione DUAS.)',
    ['Amazon DynamoDB', 'Amazon DocumentDB'],
    ['Amazon RDS', 'Amazon Redshift', 'Amazon Aurora'],
    'O **DynamoDB** (chave-valor) e o **DocumentDB** (documentos) são NoSQL. RDS e Aurora são relacionais, e o Redshift é um data warehouse.',
  );
  Q(
    3,
    'Monitoramento',
    'Quais serviços ajudam a acompanhar métricas dos recursos e a registrar as chamadas de API feitas na conta? (Selecione DUAS.)',
    ['Amazon CloudWatch', 'AWS CloudTrail'],
    ['Amazon Route 53', 'Amazon SQS', 'AWS Snowball'],
    'O **CloudWatch** coleta métricas e logs, e o **CloudTrail** registra quem chamou qual API.',
  );
  Q(
    3,
    'Mensageria',
    'Quais serviços ajudam a desacoplar os componentes de uma aplicação? (Selecione DUAS.)',
    ['Amazon SQS', 'Amazon SNS'],
    ['Amazon EBS', 'AWS Direct Connect', 'Amazon Macie'],
    'O **SQS** guarda mensagens em filas e o **SNS** publica notificações para vários assinantes. Assim, uma parte falha sem derrubar as outras.',
  );
  Q(
    3,
    'CloudFront',
    'Quais serviços ajudam a reduzir a latência para usuários espalhados pelo mundo? (Selecione DUAS.)',
    ['Amazon CloudFront', 'AWS Global Accelerator'],
    ['Amazon EBS', 'AWS Backup', 'Amazon Macie'],
    'O **CloudFront** entrega conteúdo em cache nos locais de borda, e o **Global Accelerator** leva o tráfego pela rede global da AWS.',
  );
  Q(
    3,
    'EBS',
    'Quais afirmações descrevem o Amazon EBS? (Selecione DUAS.)',
    [
      'Os dados persistem além do ciclo de vida da instância',
      'É possível criar snapshots incrementais dos volumes',
    ],
    [
      'O volume é um sistema de arquivos compartilhado por centenas de instâncias',
      'Os dados são apagados sempre que a instância é interrompida',
    ],
    'O **EBS** é armazenamento em bloco persistente, com snapshots. O sistema de arquivos compartilhado é o **EFS**, e perder dados ao parar é o comportamento do **instance store**.',
  );
  Q(
    3,
    'IA/ML',
    'Quais serviços analisam ou traduzem texto escrito? (Selecione DUAS.)',
    ['Amazon Comprehend', 'Amazon Translate'],
    ['Amazon Rekognition', 'Amazon Polly', 'Amazon Transcribe'],
    'O **Comprehend** extrai insights do texto e o **Translate** traduz entre idiomas. Rekognition é imagem, Polly gera voz e Transcribe converte fala em texto.',
  );
  Q(
    3,
    'Bancos de dados',
    'Um aplicativo de jogos precisa de um banco chave-valor com latência de poucos milissegundos que escale automaticamente para milhões de requisições. Qual serviço?',
    'Amazon DynamoDB',
    ['Amazon RDS for MySQL', 'Amazon Redshift', 'Amazon Neptune'],
    'O **DynamoDB** é NoSQL totalmente gerenciado, com baixa latência e escala automática.',
  );
  Q(
    3,
    'Analytics',
    'Uma equipe quer consultar com SQL arquivos já guardados no S3, sem carregar os dados em um banco e pagando por consulta. Qual serviço?',
    'Amazon Athena',
    [
      'Amazon Redshift com cluster sempre ligado',
      'Amazon RDS com importação dos arquivos',
      'Amazon ElastiCache',
    ],
    'O **Athena** consulta dados no S3 direto, sem servidor, e cobra pelos dados varridos.',
  );
  Q(
    3,
    'Analytics',
    'Uma empresa precisa analisar petabytes de dados estruturados com SQL para relatórios de BI. Qual serviço é o mais adequado?',
    'Amazon Redshift',
    ['Amazon DynamoDB', 'Amazon RDS for PostgreSQL', 'Amazon ElastiCache'],
    'O **Redshift** é o data warehouse da AWS, feito para análises em grande escala.',
  );
  Q(
    3,
    'CloudFront',
    'Um site de e-commerce com muitas imagens estáticas recebe reclamações de lentidão de clientes em vários continentes. O que adotar?',
    'Amazon CloudFront para armazenar o conteúdo em cache perto dos usuários',
    [
      'Um volume EBS maior em cada instância web',
      'Um grupo de segurança mais restritivo',
      'O AWS Backup com retenção maior',
    ],
    'O **CloudFront** serve o conteúdo dos locais de borda mais próximos, reduzindo a latência.',
  );
  Q(
    3,
    'Contêineres',
    'Uma empresa quer executar contêineres Docker sem gerenciar servidores nem clusters de instâncias EC2. Qual opção atende?',
    'Amazon ECS com AWS Fargate',
    [
      'Amazon ECS com instâncias EC2 gerenciadas pela equipe',
      'Amazon ECR sozinho',
      'AWS Batch com instâncias EC2 próprias',
    ],
    'O **Fargate** é o modo sem servidor para ECS e EKS. O ECR apenas guarda as imagens.',
  );
  Q(
    3,
    'Automação',
    'Uma equipe quer criar a mesma infraestrutura várias vezes, de forma repetível, a partir de um modelo em texto. Qual serviço usar?',
    'AWS CloudFormation',
    ['AWS Trusted Advisor', 'AWS Config', 'Amazon Inspector'],
    'O **CloudFormation** provisiona recursos a partir de modelos (infraestrutura como código).',
  );
  Q(
    3,
    'IA/ML',
    'Um aplicativo precisa detectar objetos e rostos em fotos sem que a equipe treine um modelo próprio. Qual serviço?',
    'Amazon Rekognition',
    ['Amazon Comprehend', 'Amazon Polly', 'Amazon Transcribe'],
    'O **Rekognition** analisa imagens e vídeos com modelos prontos.',
  );
  Q(
    3,
    'Route 53',
    'Uma empresa tem o app em duas Regiões e quer que cada usuário seja direcionado à Região com menor latência. Qual recurso usar?',
    'Política de roteamento por latência do Amazon Route 53',
    [
      'Regras de entrada do grupo de segurança',
      'Um Internet Gateway adicional',
      'Volumes EBS replicados',
    ],
    'O **Route 53** tem políticas de roteamento, e a de **latência** escolhe a Região mais rápida para o usuário.',
  );
}
