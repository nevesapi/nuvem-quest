// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { QBuilder } from './builder';

/** Banco, domínio 1. A primeira alternativa é a correta; o site embaralha. */
export function declararD1(Q: QBuilder): void {
  Q(
    1,
    'Benefícios da nuvem',
    'Uma varejista tem picos de acesso na Black Friday e quase nenhum movimento no resto do ano. Qual benefício da nuvem MELHOR atende esse padrão?',
    'Elasticidade, que aumenta e reduz recursos conforme a demanda',
    [
      'Alta durabilidade, que replica os dados em várias zonas',
      'Economia de escala, que reduz o preço unitário por uso',
      'Tolerância a falhas, que mantém o sistema após uma queda',
    ],
    'A **elasticidade** ajusta a capacidade à demanda, para cima e para baixo. Durabilidade e tolerância a falhas tratam de perda de dados e de interrupções. Economia de escala é sobre o preço que a AWS consegue por volume.',
  );
  Q(
    1,
    'Benefícios da nuvem',
    'Qual é a principal mudança de modelo de custo ao migrar um data center próprio para a nuvem AWS?',
    'Trocar despesa de capital (CapEx) por despesa operacional (OpEx)',
    [
      'Trocar despesa operacional (OpEx) por despesa de capital (CapEx)',
      'Trocar custos variáveis por contratos fixos de longo prazo',
      'Eliminar todo custo recorrente com infraestrutura e pessoal',
    ],
    'Na nuvem você **paga pelo que usa** (OpEx), sem comprar servidores antecipadamente (CapEx). Ainda há custos recorrentes e pessoal, só que de outro tipo.',
  );
  Q(
    1,
    'Benefícios da nuvem',
    'Por que a AWS consegue oferecer preços por uso mais baixos do que a maioria das empresas teria em um data center próprio?',
    'Porque agrega o uso de milhares de clientes e ganha economia de escala',
    [
      'Porque cobra apenas pelo armazenamento e não pela computação',
      'Porque exige contrato mínimo de três anos para todos os serviços',
      'Porque usa hardware que não precisa de manutenção nem energia',
    ],
    'A AWS agrega a demanda de muitos clientes e compra em grande volume. Esse ganho de escala vira **preços menores** para todos.',
  );
  Q(
    1,
    'Benefícios da nuvem',
    'Uma equipe quer lançar um ambiente de testes em minutos e descartá-lo quando terminar. Qual vantagem da nuvem isso demonstra?',
    'Agilidade para experimentar e inovar mais rápido',
    [
      'Conformidade automática com todas as leis regionais',
      'Eliminação da necessidade de qualquer controle de custo',
      'Uso obrigatório de uma única Zona de Disponibilidade',
    ],
    '**Agilidade** é provisionar recursos em minutos, experimentar e descartar sem compra de hardware.',
  );
  Q(
    1,
    'Benefícios da nuvem',
    'Qual afirmação descreve o benefício "deixar de adivinhar a capacidade"?',
    'Dá para escalar para cima ou para baixo conforme a necessidade real',
    [
      'Dá para comprar servidores com antecedência e sem risco',
      'Dá para fixar a capacidade no pico previsto para todo o ano',
      'Dá para evitar monitoramento porque a AWS prevê a demanda',
    ],
    'Sem a nuvem, é preciso estimar a capacidade antes e acertar o pico. Com ela, você ajusta conforme o **uso real**, sem sobra nem falta.',
  );
  Q(
    1,
    'Alta disponibilidade',
    'O que MELHOR descreve alta disponibilidade na AWS?',
    'A capacidade de continuar operando mesmo quando um componente falha',
    [
      'A capacidade de recuperar um sistema apenas após horas de espera',
      'A capacidade de guardar cópias dos dados em fita magnética',
      'A capacidade de reduzir o custo de instâncias por 3 anos',
    ],
    'Alta disponibilidade é manter o serviço **no ar** apesar de falhas, geralmente com redundância em várias AZs.',
  );
  Q(
    1,
    'Infraestrutura global',
    'Qual é a MELHOR forma de proteger uma aplicação contra a falha de um data center inteiro?',
    'Distribuir os recursos em várias Zonas de Disponibilidade da mesma Região',
    [
      'Colocar todos os recursos em uma única Zona de Disponibilidade',
      'Usar uma instância maior em uma única Zona de Disponibilidade',
      'Usar um local de borda no lugar de uma Zona de Disponibilidade',
    ],
    'As AZs são isoladas entre si (energia, rede e refrigeração próprias). Usar **várias AZs** mantém o serviço quando uma delas cai.',
  );
  Q(
    1,
    'Infraestrutura global',
    'Qual é a relação entre Região e Zona de Disponibilidade?',
    'Uma Região tem várias Zonas de Disponibilidade isoladas entre si',
    [
      'Uma Zona de Disponibilidade contém várias Regiões',
      'Regiões e Zonas de Disponibilidade são o mesmo conceito',
      'Uma Região tem sempre uma única Zona de Disponibilidade',
    ],
    'Cada Região tem **três ou mais AZs** (cada uma com um ou mais data centers).',
  );
  Q(
    1,
    'Infraestrutura global',
    'Uma empresa precisa que os dados fiquem dentro de um país por exigência legal. O que ela deve escolher primeiro?',
    'Uma Região da AWS localizada dentro desse país',
    [
      'A Região com o menor preço por hora de instância',
      'A Região com o maior número de serviços lançados',
      'A Região mais próxima dos clientes de outro continente',
    ],
    'A **conformidade** vem antes dos demais fatores. Depois entram proximidade, disponibilidade de serviços e preço.',
  );
  Q(
    1,
    'Infraestrutura global',
    'Qual serviço usa locais de borda para entregar conteúdo com baixa latência?',
    'Amazon CloudFront',
    ['Amazon EBS', 'AWS Outposts', 'Amazon EFS'],
    'O **CloudFront** é a CDN que guarda cópias do conteúdo nos locais de borda. EBS e EFS são armazenamento, e o Outposts leva infraestrutura AWS ao seu data center.',
  );
  Q(
    1,
    'Infraestrutura global',
    'Qual afirmação sobre dados em uma Região da AWS é verdadeira?',
    'Os dados não saem da Região sem que você autorize a movimentação',
    [
      'Os dados são replicados automaticamente para todas as Regiões',
      'A AWS decide em qual Região seus dados ficam a cada dia',
      'Os dados saem da Região quando a Região fica sem capacidade',
    ],
    'Cada Região é **isolada**. A replicação entre Regiões só acontece se você configurar.',
  );
  Q(
    1,
    'Well-Architected',
    'Quantos pilares tem o AWS Well-Architected Framework?',
    'Seis',
    ['Três', 'Quatro', 'Oito'],
    'Os seis pilares são excelência operacional, segurança, confiabilidade, eficiência de performance, otimização de custos e sustentabilidade.',
  );
  Q(
    1,
    'Well-Architected',
    'Qual pilar do Well-Architected trata de se recuperar de falhas e atender à demanda?',
    'Confiabilidade',
    ['Excelência operacional', 'Otimização de custos', 'Sustentabilidade'],
    '**Confiabilidade** é a capacidade de a carga de trabalho funcionar de forma correta e se recuperar de interrupções.',
  );
  Q(
    1,
    'Well-Architected',
    'Uma equipe automatiza implantações e aprende com incidentes para melhorar os processos. Qual pilar isso representa?',
    'Excelência operacional',
    ['Segurança', 'Eficiência de performance', 'Confiabilidade'],
    '**Excelência operacional** cobre operar e monitorar sistemas e melhorar processos continuamente.',
  );
  Q(
    1,
    'Well-Architected',
    'Qual pilar do Well-Architected se preocupa em reduzir o impacto ambiental das cargas de trabalho?',
    'Sustentabilidade',
    ['Otimização de custos', 'Eficiência de performance', 'Excelência operacional'],
    'A **sustentabilidade** foca em minimizar o impacto ambiental, como consumo de energia e uso de recursos.',
  );
  Q(
    1,
    'Well-Architected',
    'Uma empresa desliga ambientes de desenvolvimento à noite para pagar menos. Qual pilar do Well-Architected isso reflete?',
    'Otimização de custos',
    ['Confiabilidade', 'Segurança', 'Excelência operacional'],
    '**Otimização de custos** é evitar gastos desnecessários e pagar só pelo que usa.',
  );
  Q(
    1,
    'Well-Architected',
    'Qual ferramenta da AWS ajuda a avaliar cargas de trabalho em relação às boas práticas do Well-Architected?',
    'AWS Well-Architected Tool',
    ['AWS Cost Explorer', 'AWS Artifact', 'AWS Snowball'],
    'A **Well-Architected Tool** guia uma revisão da arquitetura, com perguntas por pilar e recomendações.',
  );
  Q(
    1,
    'Projeto de sistemas',
    'Qual princípio de projeto na nuvem recomenda que componentes se comuniquem sem depender uns dos outros diretamente?',
    'Acoplamento fraco (loose coupling)',
    [
      'Acoplamento forte (tight coupling)',
      'Monólito em um único servidor',
      'Dependência de uma única instância',
    ],
    'Com **acoplamento fraco**, a falha de uma parte não derruba as outras. Filas (SQS) e eventos (SNS, EventBridge) ajudam nisso.',
  );
  Q(
    1,
    'Projeto de sistemas',
    'O que significa escalar horizontalmente?',
    'Adicionar mais instâncias para dividir a carga',
    [
      'Trocar a instância por uma com mais CPU e memória',
      'Reduzir o número de usuários permitidos',
      'Mover a aplicação para outra Região',
    ],
    'Escala **horizontal** = mais instâncias. Escala **vertical** = instância maior.',
  );
  Q(
    1,
    'Projeto de sistemas',
    'Qual serviço adiciona e remove instâncias EC2 automaticamente conforme a demanda?',
    'Amazon EC2 Auto Scaling',
    ['AWS Direct Connect', 'Amazon Route 53', 'AWS Artifact'],
    'O **Auto Scaling** ajusta o número de instâncias por regras ou por métricas.',
  );
  Q(
    1,
    'Projeto de sistemas',
    'Qual prática ajuda a tornar uma arquitetura tolerante a falhas?',
    'Remover pontos únicos de falha com componentes redundantes',
    [
      'Concentrar todos os dados em um único servidor',
      'Evitar balanceadores de carga para reduzir custos',
      'Manter uma única AZ para simplificar a operação',
    ],
    'Redundância elimina **pontos únicos de falha**: se um componente cai, outro assume.',
  );
  Q(
    1,
    'Projeto de sistemas',
    'Uma aplicação deve tratar picos sem intervenção humana. Qual combinação é MAIS adequada?',
    'Elastic Load Balancing com Auto Scaling',
    [
      'Uma única instância EC2 muito grande',
      'Servidores físicos comprados para o pico anual',
      'Um script manual executado por um administrador',
    ],
    'O balanceador distribui o tráfego e o **Auto Scaling** cria ou remove instâncias de forma automática.',
  );
  Q(
    1,
    'CAF',
    'O que é o AWS Cloud Adoption Framework (AWS CAF)?',
    'Um conjunto de orientações para planejar e conduzir a adoção da nuvem',
    [
      'Um serviço que migra bancos de dados automaticamente',
      'Uma ferramenta de monitoramento de custos em tempo real',
      'Um programa de certificação para profissionais de TI',
    ],
    'O **CAF** organiza a transformação em perspectivas e ajuda a identificar lacunas de habilidade e processo.',
  );
  Q(
    1,
    'CAF',
    'Qual perspectiva do AWS CAF trata de cultura, estrutura organizacional e treinamento?',
    'Pessoas',
    ['Plataforma', 'Segurança', 'Operações'],
    'A perspectiva **Pessoas** liga a tecnologia à mudança cultural e às habilidades da equipe.',
  );
  Q(
    1,
    'CAF',
    'Qual perspectiva do AWS CAF foca em garantir que a tecnologia gere resultados de negócio?',
    'Negócios',
    ['Governança', 'Plataforma', 'Operações'],
    'A perspectiva de **Negócios** alinha a TI às metas da empresa. Governança cuida de gerenciar riscos e valor.',
  );
  Q(
    1,
    'CAF',
    'Qual perspectiva do AWS CAF cobre a arquitetura e a implementação de soluções na nuvem?',
    'Plataforma',
    ['Pessoas', 'Governança', 'Negócios'],
    '**Plataforma** trata de projetar, implementar e otimizar as soluções técnicas.',
  );
  Q(
    1,
    'CAF',
    'Quais são perspectivas do AWS CAF? (Selecione DUAS.)',
    ['Segurança', 'Governança'],
    ['Gamificação', 'Hardware', 'Marketing'],
    'As seis perspectivas: Negócios, Pessoas, Governança, Plataforma, Segurança e Operações.',
  );
  Q(
    1,
    'Migração',
    'Uma empresa move um aplicativo para a nuvem sem mudar o código, apenas trocando a infraestrutura. Qual estratégia é essa?',
    'Rehospedar (lift and shift)',
    [
      'Refatorar para uma arquitetura nativa da nuvem',
      'Aposentar o aplicativo e desligar o servidor',
      'Recomprar o software como um serviço pronto',
    ],
    '**Rehospedar** é mover como está. Refatorar exige reescrever para aproveitar serviços da nuvem.',
  );
  Q(
    1,
    'Migração',
    'Qual estratégia de migração substitui um sistema legado por um produto SaaS?',
    'Recomprar (repurchase)',
    ['Rehospedar', 'Reter', 'Realocar'],
    '**Recomprar** troca o sistema por outro produto, por exemplo um CRM em SaaS.',
  );
  Q(
    1,
    'Migração',
    'Qual estratégia de migração reescreve um aplicativo para usar serviços nativos como Lambda e DynamoDB?',
    'Refatorar (re-architect)',
    ['Rehospedar', 'Reter', 'Aposentar'],
    '**Refatorar** custa mais no início, mas aproveita elasticidade e serviços gerenciados.',
  );
  Q(
    1,
    'Migração',
    'Qual serviço ajuda a migrar bancos de dados para a AWS com tempo de inatividade mínimo?',
    'AWS Database Migration Service (AWS DMS)',
    [
      'AWS Snowball Edge, para transporte físico de dados',
      'Amazon Rekognition, para análise de imagens',
      'AWS Artifact, para relatórios de conformidade',
    ],
    'O **DMS** replica e migra bancos, inclusive entre engines diferentes (com a AWS Schema Conversion Tool).',
  );
  Q(
    1,
    'Migração',
    'Qual serviço da AWS migra servidores e aplicações, replicando-os de forma contínua para a AWS?',
    'AWS Application Migration Service',
    [
      'Amazon QuickSight, para painéis de análise',
      'AWS Shield, para proteção contra DDoS',
      'Amazon Macie, para dados sensíveis no S3',
    ],
    'O **Application Migration Service** faz lift and shift de servidores físicos, virtuais e de outras nuvens.',
  );
  Q(
    1,
    'Migração',
    'Uma empresa precisa transferir 50 TB de dados para a AWS em uma conexão lenta. Qual solução MELHOR atende?',
    'AWS Snowball Edge',
    ['Amazon CloudFront', 'Amazon Route 53', 'AWS Shield'],
    'A família **Snow** transfere grandes volumes de dados de forma física, sem depender da rede.',
  );
  Q(
    1,
    'Migração',
    'Qual serviço da AWS oferece o transporte físico de petabytes a exabytes de dados em contêineres de transporte?',
    'AWS Snowmobile',
    ['AWS Snowcone', 'AWS DataSync', 'AWS Transfer Family'],
    'O **Snowmobile** é um contêiner carregado em caminhão para transferências extremas de dados.',
  );
  Q(
    1,
    'Migração',
    'Qual serviço move dados online entre o armazenamento local e a AWS de forma automatizada e rápida?',
    'AWS DataSync',
    ['AWS Snowmobile', 'AWS Artifact', 'Amazon Inspector'],
    'O **DataSync** automatiza e acelera transferências pela rede (ou Direct Connect) para S3, EFS e FSx.',
  );
  Q(
    1,
    'Economia da nuvem',
    'Qual ferramenta compara o custo de rodar cargas em data center próprio com o da AWS?',
    'AWS Pricing Calculator, com estimativa de TCO',
    [
      'AWS Artifact, com relatórios de conformidade',
      'Amazon Inspector, com varreduras de vulnerabilidades',
      'AWS CloudTrail, com o registro das chamadas de API',
    ],
    'O **Pricing Calculator** estima o custo mensal na AWS. Combinado ao TCO, ajuda a justificar a migração.',
  );
  Q(
    1,
    'Economia da nuvem',
    'O que o TCO (custo total de propriedade) considera ao comparar nuvem e infraestrutura local?',
    'Hardware, energia, espaço, pessoal e licenças, além do custo do serviço',
    [
      'Apenas o preço de compra dos servidores físicos no primeiro mês de operação',
      'Apenas o custo mensal da conexão de internet contratada pela empresa',
      'Apenas o custo das licenças de sistema operacional dos servidores',
    ],
    'O TCO soma **todos** os custos diretos e indiretos de manter o ambiente, não só a compra do equipamento.',
  );
  Q(
    1,
    'Economia da nuvem',
    'Qual vantagem da nuvem reduz a necessidade de manter servidores ociosos o ano todo?',
    'Pagar apenas pelos recursos usados, no momento em que são usados',
    [
      'Fixar a capacidade no tamanho do maior pico previsto',
      'Comprar mais capacidade do que o necessário por segurança',
      'Assinar um contrato anual para todos os serviços',
    ],
    'O modelo **pague pelo uso** elimina o desperdício de capacidade ociosa.',
  );
  Q(
    1,
    'Responsabilidades',
    'Qual é uma vantagem de usar serviços gerenciados como o Amazon RDS?',
    'A AWS cuida de tarefas como backups e aplicação de patches no banco',
    [
      'O cliente passa a ser responsável pelo hardware do banco',
      'O cliente precisa instalar o sistema operacional do servidor',
      'O cliente perde o direito de acessar os dados armazenados',
    ],
    'Em serviços **gerenciados**, a AWS assume mais operações. Você segue responsável pelos dados e pelo acesso.',
  );
  Q(
    1,
    'Responsabilidades',
    'Qual afirmação sobre a infraestrutura global da AWS é verdadeira?',
    'Os clientes podem implantar recursos em várias Regiões em minutos',
    [
      'Implantar em outra Região leva meses de aquisição de hardware',
      'Cada Região exige uma conta separada de faturamento',
      'Os dados são copiados entre Regiões sem configuração',
    ],
    'A infraestrutura global permite **alcance mundial** rapidamente, sem comprar hardware.',
  );
  Q(
    1,
    'Computação sem servidor',
    'Qual afirmação descreve melhor a computação sem servidor (serverless)?',
    'O cliente não gerencia servidores e paga apenas pelo uso',
    [
      'O cliente administra o sistema operacional de cada servidor',
      'O cliente precisa reservar capacidade fixa para um ano',
      'O cliente instala patches manualmente nas instâncias',
    ],
    'Em **serverless**, como no AWS Lambda, a AWS gerencia a infraestrutura e a cobrança é por uso.',
  );
  Q(
    1,
    'Computação sem servidor',
    'Qual destes serviços é considerado serverless?',
    'AWS Lambda',
    ['Amazon EC2', 'Amazon EBS', 'Amazon Lightsail'],
    'O **Lambda** executa código sem que você gerencie servidores. No EC2 você cuida do sistema operacional.',
  );
  Q(
    1,
    'Computação sem servidor',
    'Uma função executa por 2 segundos a cada hora. Qual modelo de compute tende a custar MENOS?',
    'AWS Lambda, que cobra pelo tempo de execução',
    [
      'Uma instância EC2 sob demanda ligada o tempo todo',
      'Uma instância EC2 reservada por 3 anos',
      'Um servidor físico no data center local',
    ],
    'Para cargas curtas e esporádicas, o **Lambda** cobra só pelas execuções.',
  );
  Q(
    1,
    'Custo e desempenho',
    'Qual serviço fornece recomendações para reduzir custos, melhorar desempenho e segurança na sua conta?',
    'AWS Trusted Advisor',
    ['AWS Artifact', 'Amazon Macie', 'AWS Snowball'],
    'O **Trusted Advisor** verifica a conta em categorias como custo, desempenho, segurança, tolerância a falhas e limites de serviço.',
  );
  Q(
    1,
    'Custo e desempenho',
    'Qual característica descreve o "pague pelo que usar" na AWS?',
    'O custo acompanha o consumo, sem investimento inicial obrigatório',
    [
      'O custo é fixo todos os meses, independentemente do uso',
      'O custo exige um pagamento antecipado de 12 meses de uso',
      'O custo depende da quantidade de contas criadas na empresa',
    ],
    'Sem compromisso inicial obrigatório, você paga o que consome e pode ajustar a qualquer momento.',
  );
  Q(
    1,
    'Infraestrutura global',
    'O que são Local Zones da AWS?',
    'Extensões de uma Região que ficam mais perto de grandes centros urbanos',
    [
      'Locais de borda usados apenas para resolver consultas DNS do Route 53',
      'Regiões isoladas, exclusivas para agências do governo dos EUA',
      'Bancos de dados replicados automaticamente entre várias contas',
    ],
    'As **Local Zones** colocam computação e armazenamento perto dos usuários para baixa latência.',
  );
  Q(
    1,
    'Infraestrutura global',
    'Qual serviço da AWS leva infraestrutura e serviços AWS para o data center do cliente?',
    'AWS Outposts',
    ['Amazon CloudFront', 'AWS Snowmobile', 'Amazon Lightsail'],
    'O **Outposts** instala racks gerenciados pela AWS nas suas instalações, para uma experiência híbrida consistente.',
  );
  Q(
    1,
    'Infraestrutura global',
    'Qual afirmação descreve uma Zona de Disponibilidade?',
    'Um ou mais data centers com energia, rede e refrigeração independentes',
    [
      'Um único rack de servidores dentro de um mesmo data center',
      'Uma rede de borda usada para cache de conteúdo estático',
      'Uma conta isolada para cada departamento da empresa',
    ],
    'AZs são projetadas para **isolar falhas**, com baixa latência entre elas dentro da mesma Região.',
  );
  Q(
    1,
    'Benefícios da nuvem',
    'Quais são benefícios de usar a nuvem AWS? (Selecione DUAS.)',
    ['Pagar apenas pelo que usa', 'Implantar globalmente em minutos'],
    ['Comprar hardware com meses de antecedência', 'Manter data centers próprios para tudo'],
    'Sem compra antecipada de hardware e com infraestrutura global sob demanda, a nuvem reduz custo e acelera a entrega.',
  );
  Q(
    1,
    'Benefícios da nuvem',
    'Quais são vantagens de adotar a nuvem AWS? (Selecione DUAS.)',
    [
      'Aumentar a velocidade e a agilidade',
      'Parar de gastar dinheiro com manutenção de data centers',
    ],
    ['Controlar fisicamente cada servidor', 'Garantir que nunca haverá falhas'],
    'A nuvem aumenta a **agilidade** e tira do cliente o peso do data center físico. Nenhum provedor garante zero falhas: o cliente projeta para tolerá-las.',
  );
  Q(
    1,
    'Projeto de sistemas',
    'Qual princípio do Well-Architected recomenda automatizar tarefas repetitivas?',
    'Automatizar para reduzir erros e tornar a operação consistente',
    [
      'Executar tudo manualmente para manter o controle',
      'Evitar versionar a infraestrutura para ganhar tempo',
      'Documentar processos apenas em planilhas',
    ],
    'A automação, inclusive com infraestrutura como código, torna as implantações **repetíveis** e reduz erros humanos.',
  );
  Q(
    1,
    'Projeto de sistemas',
    'O que significa tolerância a falhas?',
    'Continuar funcionando sem interrupção mesmo com a falha de um componente',
    [
      'Reduzir a probabilidade de falha de qualquer componente para zero',
      'Recuperar o serviço manualmente depois de várias horas de manutenção',
      'Fazer um único backup manual por ano e guardá-lo fora do ar',
    ],
    'Tolerância a falhas usa **redundância** para que o sistema siga operando quando algo falha.',
  );
  Q(
    1,
    'Cloud Computing',
    'Qual modelo de implantação combina recursos locais e na nuvem?',
    'Nuvem híbrida',
    ['Nuvem pública', 'Nuvem privada', 'Nuvem comunitária'],
    'Na **nuvem híbrida**, ambientes locais e na AWS operam de forma integrada.',
  );
  Q(
    1,
    'Cloud Computing',
    'Em qual modelo de serviço o cliente gerencia aplicações e dados, e a AWS cuida do sistema operacional e da infraestrutura?',
    'Plataforma como serviço (PaaS)',
    ['Infraestrutura como serviço (IaaS)', 'Software como serviço (SaaS)', 'Nuvem privada'],
    'No **PaaS**, como o Elastic Beanstalk, você cuida de código e dados. No IaaS (EC2), também gerencia o sistema operacional.',
  );
  Q(
    1,
    'Cloud Computing',
    'Qual serviço é um exemplo clássico de IaaS na AWS?',
    'Amazon EC2',
    ['AWS Elastic Beanstalk', 'Amazon Chime', 'AWS Lambda'],
    'O **EC2** entrega servidores virtuais: você gerencia o sistema operacional e o que roda nele.',
  );
  Q(
    1,
    'Economia da nuvem',
    'Qual opção descreve uma economia de escala?',
    'O custo por unidade cai conforme o volume total de uso aumenta',
    [
      'O custo por unidade sobe conforme o uso aumenta',
      'O custo é igual para todos os clientes sem exceção',
      'O custo é definido apenas pelo tamanho do data center do cliente',
    ],
    'Quanto mais clientes e uso, **menor o custo unitário** que a AWS consegue repassar.',
  );
  Q(
    1,
    'Benefícios da nuvem',
    'Uma loja virtual lança uma promoção e o tráfego fica dez vezes maior por algumas horas, depois volta ao normal. Qual benefício da nuvem MELHOR atende a esse padrão?',
    'Elasticidade, que aumenta e reduz os recursos conforme a demanda',
    [
      'Economia de escala, que compra hardware em grande volume',
      'Capacidade fixa dimensionada para o pico do ano inteiro',
      'Implantação global, que leva o app a novas Regiões em minutos',
    ],
    'A **elasticidade** adiciona recursos no pico e os remove depois, pagando só pelo que foi usado.',
  );
  Q(
    1,
    'Migração',
    'Uma empresa quer mover um aplicativo para a AWS o mais rápido possível, sem alterar o código nem a arquitetura. Qual estratégia de migração descreve isso?',
    'Rehost (lift-and-shift)',
    [
      'Refactor (reprojetar para a nuvem)',
      'Repurchase (trocar por um produto SaaS)',
      'Retire (desativar o aplicativo)',
    ],
    'O **rehost** move as aplicações como estão. O refactor exige mudar a arquitetura, e as demais trocam ou eliminam o aplicativo.',
  );
  Q(
    1,
    'Alta disponibilidade',
    'Uma aplicação crítica precisa continuar no ar mesmo se uma Zona de Disponibilidade inteira falhar. Qual decisão de projeto atende a isso?',
    'Distribuir as instâncias em duas ou mais Zonas de Disponibilidade',
    [
      'Executar várias instâncias na mesma Zona de Disponibilidade',
      'Escolher um tipo de instância maior em uma única Zona',
      'Aumentar o tamanho do volume EBS de cada instância',
    ],
    'Espalhar a carga por **várias AZs** isola falhas. Várias instâncias na mesma AZ caem juntas.',
  );
  Q(
    1,
    'Well-Architected',
    'Uma equipe testa a arquitetura contra falhas e define como ela se recupera rápido de interrupções. Qual pilar do AWS Well-Architected isso reforça?',
    'Confiabilidade',
    ['Otimização de custos', 'Eficiência de performance', 'Sustentabilidade'],
    'O pilar de **Confiabilidade** trata de se recuperar de falhas e atender à demanda de forma consistente.',
  );
  Q(
    1,
    'Infraestrutura global',
    'Uma exigência legal determina que os dados dos clientes fiquem armazenados apenas no Brasil. Qual decisão atende ao requisito?',
    'Usar a Região de São Paulo e não replicar os dados para outras Regiões',
    [
      'Habilitar o CloudFront, que usa locais de borda no Brasil',
      'Escolher a Região mais barata e criptografar os dados',
      'Replicar os dados em três Regiões para ganhar disponibilidade',
    ],
    'Os dados ficam na **Região** escolhida. Só sai dela se você replicar. Cache em borda e criptografia não fixam a localização.',
  );
}
