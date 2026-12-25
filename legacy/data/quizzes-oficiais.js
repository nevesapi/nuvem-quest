/* Quizzes oficiais do curso (módulos 4 a 13), extraídos do material enviado */
(() => {
 const Q = {
 "m4": [
  {
   "q": "**Qual resposta descreve os principais atributos e benefícios da solução AWS CloudFormation?**",
   "o": [
    "Com a solução CloudFormation, os usuários podem armazenar em cache o conteúdo acessado com frequência. Dessa forma, os usuários experimentam menor latência ao acessar os recursos da nuvem.",
    "Com a solução CloudFormation, os usuários podem modelar e configurar os recursos da AWS com o uso de código para automatizar o provisionamento e o gerenciamento da infraestrutura. Esse método pode ajudar a reduzir erros e manter a consistência em todos os ambientes.",
    "A solução CloudFormation é um serviço que fornece uma interface visual para configurar de forma manual cada recurso da AWS, um por um, sem a necessidade de nenhum código.",
    "A solução CloudFormation é uma ferramenta de otimização de custos que analisa o uso da AWS e recomenda as práticas recomendadas para reduzir as contas da AWS de uma empresa."
   ],
   "a": 1,
   "e": "O **CloudFormation** é infraestrutura como código: você descreve os recursos em um modelo e a AWS provisiona tudo de forma automática e repetível, o que reduz erros e mantém os ambientes consistentes. Cache de conteúdo é o **CloudFront**, e otimização de custos é o **Cost Explorer** ou o **Trusted Advisor**."
  },
  {
   "q": "Uma equipe de uma empresa de tecnologia biomédica tem a tarefa de implantar uma nova aplicação médica em várias Regiões AWS para ajudar a manter a alta disponibilidade e a tolerância a falhas. A aplicação consiste em vários componentes, inclusive um servidor web, um banco de dados e uma fila de mensagens. A implantação precisa ser consistente e repetível e deve minimizar os erros manuais por meio da automação. **Qual abordagem é a MAIS adequada para implantar essa aplicação de acordo com as necessidades de automação e consistência?**",
   "o": [
    "Uso do Console de Gerenciamento da AWS para implantar de forma manual cada componente em cada região",
    "Escrever um script para implantar de forma programática a aplicação com uso da API do provedor de nuvem",
    "Usar um serviço de infraestrutura como código (IaC), como a solução AWS CloudFormation, para implantar a aplicação",
    "Combinar abordagens programáticas e de console para diferentes níveis da aplicação"
   ],
   "a": 2,
   "e": "Uma aplicação com vários componentes em várias Regiões pede **infraestrutura como código (IaC)**. Com o **CloudFormation** o mesmo modelo cria tudo igual em cada Região, sem cliques manuais e sem scripts frágeis, e a consistência sustenta a alta disponibilidade."
  },
  {
   "q": "**Qual resposta MELHOR descreve a relação entre Regiões, Zonas de Disponibilidade e locais da borda da AWS?**",
   "o": [
    "As Regiões, as Zonas de Disponibilidade e os locais da borda da AWS são a mesma coisa e são usados de forma intercambiável.",
    "As regiões da AWS são locais físicos em todo o mundo onde a AWS tem várias Zonas de Disponibilidade. Cada Zona de Disponibilidade tem um ou mais locais da borda.",
    "As regiões da AWS contêm vários locais da borda, e cada local da borda pode ter uma ou mais Zonas de Disponibilidade.",
    "As regiões da AWS são locais físicos em todo o mundo onde a AWS tem várias Zonas de Disponibilidade. Os locais da borda estão localizados fora das Regiões AWS e armazenam em cache o conteúdo acessado com frequência."
   ],
   "a": 3,
   "e": "Uma **Região** é um local geográfico com várias **Zonas de Disponibilidade** (data centers isolados entre si). Os **locais da borda** ficam em muitas cidades, fora das Regiões, e servem para entregar conteúdo perto do usuário. Não são a mesma coisa, e uma AZ não contém locais de borda."
  },
  {
   "q": "**Qual resposta MELHOR descreve o propósito e os benefícios dos locais da borda da AWS?**",
   "o": [
    "Os locais da borda são compostos por data centers físicos que hospedam a maioria dos serviços e aplicações da AWS.",
    "Os locais da borda têm como objetivo fornecer soluções de armazenamento redundantes para dados críticos.",
    "Os locais da borda são usados de forma exclusiva para executar aplicações e bancos de dados com uso intensivo de computação.",
    "Os locais da borda armazenam conteúdo em cache para fornecer dados com menor latência e maiores velocidades de transferência aos usuários finais."
   ],
   "a": 3,
   "e": "Os **locais da borda** guardam **cópias em cache** do conteúdo perto dos usuários (CloudFront), entregando com menos latência e mais velocidade. Eles não hospedam a maioria dos serviços, não são para armazenamento redundante e não rodam bancos de dados."
  },
  {
   "q": "Uma organização sem fins lucrativos está migrando todos os seus recursos para a nuvem AWS. Ela está tentando decidir em qual Região AWS implantar seus recursos. **Qual opção lista os fatores que a organização precisa considerar ao decidir onde colocar seus recursos de nuvem?**",
   "o": [
    "Conformidade, proximidade com os clientes, disponibilidade de recursos e preços",
    "Licenciamento de software, especificações de hardware, conjunto de profissionais em nuvem e avaliações de clientes",
    "Velocidade da rede, criptografia de dados, interface do usuário e capacidade de armazenamento",
    "Tempo de atividade do servidor, desempenho da aplicação, satisfação dos profissionais e localização do escritório"
   ],
   "a": 0,
   "e": "Os quatro fatores da escolha de uma Região são **conformidade** (onde a lei permite guardar os dados), **proximidade** dos clientes (menor latência), **disponibilidade de recursos** (nem todo serviço existe em toda Região) e **preços** (variam por Região)."
  },
  {
   "q": "**O que MELHOR descreve os principais benefícios do uso de várias Regiões AWS e várias Zonas de Disponibilidade? (Selecione DUAS alternativas.)**",
   "o": [
    "Alta disponibilidade e tolerância a falhas",
    "Baixa latência para usuários finais",
    "Maior capacidade de armazenamento",
    "Migração mais rápida do banco de dados",
    "Protocolo de segurança aprimorado"
   ],
   "a": [
    0,
    1
   ],
   "e": "Usar várias Regiões e várias AZs dá **alta disponibilidade e tolerância a falhas** (se um local cai, outro continua) e **baixa latência**, porque os recursos ficam perto do usuário. Não aumenta capacidade de armazenamento, não acelera migrações e não muda o protocolo de segurança."
  }
 ],
 "m5": [
  {
   "q": "Uma empresa quer estabelecer uma conexão segura e privada entre o data center on-premises e a solução Amazon VPC para criar uma arquitetura de nuvem híbrida. **Qual componente ela deve usar para ajudar a garantir uma conexão segura?**",
   "o": [
    "Sub-rede",
    "Gateway privado virtual",
    "Tabela de rotas",
    "Gateway da internet"
   ],
   "a": 1,
   "e": "O **gateway privado virtual (virtual private gateway)** é o lado AWS de uma conexão **VPN** ou **Direct Connect** entre o data center e a VPC, base de uma arquitetura híbrida. O gateway da internet dá acesso público, a sub-rede é só um segmento da VPC e a tabela de rotas apenas direciona o tráfego."
  },
  {
   "q": "**Qual é a função principal de uma Zona de Disponibilidade na nuvem AWS?**",
   "o": [
    "Ela aumenta a disponibilidade da aplicação e a tolerância a falhas ao permitir que os recursos sejam implantados em várias zonas.",
    "Ela provisiona uma seção logicamente isolada da nuvem AWS em que seja possível iniciar recursos da AWS em uma rede virtual definida por você.",
    "Ela permite criar uma subseção de uma nuvem privada virtual (VPC) na qual é possível isolar recursos e controlar o acesso.",
    "Ela filtra o tráfego de entrada e saída para instâncias do EC2 em uma VPC."
   ],
   "a": 0,
   "e": "Uma **Zona de Disponibilidade** é um ou mais data centers isolados dentro de uma Região. Ao distribuir recursos em várias AZs, a aplicação ganha **disponibilidade e tolerância a falhas**. As outras descrições são da **VPC**, da **sub-rede** e do **grupo de segurança**."
  },
  {
   "q": "Um cliente está explorando os serviços de rede de ponta para melhorar a disponibilidade, o desempenho e a segurança das aplicações. Ele precisa de uma solução para roteamento de tráfego quando algo de errado ocorrer em um dos locais de suas aplicações. De forma específica, ele leva em consideração a integridade do endpoint, a localização do usuário e as políticas. **Qual solução da AWS MELHOR atenderia às suas necessidades?**",
   "o": [
    "Amazon CloudFront",
    "Amazon Route 53",
    "AWS Global Accelerator",
    "AWS Direct Connect"
   ],
   "a": 2,
   "e": "O **Global Accelerator** leva o tráfego pela rede global da AWS e o direciona ao endpoint saudável mais adequado, considerando **saúde do endpoint, localização do usuário e políticas**, com failover rápido. O CloudFront faz cache, o Route 53 faz DNS e o Direct Connect é uma conexão dedicada."
  },
  {
   "q": "**Qual é a função principal de um serviço de nome de domínio (DNS)?**",
   "o": [
    "Ele converte nomes de domínio legíveis por humanos em endereços IP legíveis por máquina.",
    "Ele filtra o tráfego de entrada e saída para instâncias da solução Amazon EC2 em uma nuvem privada virtual (VPC).",
    "Ele provisiona uma seção logicamente isolada da nuvem AWS em que seja possível iniciar recursos da AWS em uma rede virtual definida por você.",
    "Ele permite criar uma subseção de uma nuvem privada virtual (VPC) na qual é possível isolar recursos e controlar o acesso."
   ],
   "a": 0,
   "e": "O **DNS** traduz nomes de domínio legíveis (como exemplo.com) em **endereços IP**. No AWS esse serviço é o **Route 53**. Filtrar tráfego é função de grupos de segurança e ACLs, e as outras descrições são da VPC e da sub-rede."
  },
  {
   "q": "**O que é rede na nuvem AWS?**",
   "o": [
    "Seção logicamente isolada da nuvem AWS, onde é possível iniciar os recursos da AWS em uma rede virtual definida",
    "Dispositivos interconectados que podem trocar dados e recursos",
    "Data centers fisicamente isolados ou conjunto de data centers dentro de uma Região da AWS",
    "Sistema que traduz nomes de domínio legíveis em endereços IP"
   ],
   "a": 1,
   "e": "**Rede** é um conjunto de dispositivos interconectados que trocam dados e recursos. A seção isolada da nuvem é a **VPC**, o conjunto de data centers é a **AZ** e a tradução de nomes é o **DNS**."
  },
  {
   "q": "Um cliente está explorando soluções para estabelecer conexões seguras e criptografadas entre as redes on-premises em seus data centers e filiais. Ele está procurando a maneira MAIS econômica de conectar os escritórios a outros sites e aos serviços da AWS. Ele não pretende aumentar a quantidade de largura de banda. **Qual solução MELHOR atenderia às suas necessidades?**",
   "o": [
    "AWS PrivateLink",
    "AWS Client VPN",
    "AWS Site-to-Site VPN",
    "AWS Direct Connect"
   ],
   "a": 2,
   "e": "A **Site-to-Site VPN** cria um túnel **criptografado pela internet** entre a rede local e a AWS usando a infraestrutura que você já tem, por isso é a opção **mais econômica** quando não precisa de links dedicados. O Direct Connect exige linha dedicada (mais caro), o Client VPN conecta usuários individuais e o PrivateLink acessa serviços sem sair da rede da AWS."
  },
  {
   "q": "Um cliente está migrando sua aplicação para uma Amazon VPC e quer configurar um controle de tráfego no nível da sub-rede. Ele precisa de um amplo controle do tráfego de entrada e saída e gostaria de usar as regras do tipo permitir e negar. **Qual solução ou atributo atenderia às suas necessidades?**",
   "o": [
    "Usar grupos de segurança.",
    "Mudar a sub-rede pública para uma sub-rede privada para evitar o acesso público à internet.",
    "Configurar um gateway privado virtual de acordo com os requisitos da aplicação.",
    "Usar listas de controle de acesso à rede (ACLs de rede)."
   ],
   "a": 3,
   "e": "As **ACLs de rede** controlam o tráfego no nível da **sub-rede**, têm regras de **permitir e negar** para entrada e saída e são **stateless**. Grupos de segurança atuam na instância e só permitem. O gateway privado virtual e a mudança para sub-rede privada não resolvem esse controle."
  },
  {
   "q": "Uma empresa de mídia precisa de um serviço para gerenciar os registros de domínio com diferentes provedores. Ela também usará o serviço para direcionar o tráfego da internet para seus recursos hospedados na nuvem AWS e em outros lugares. **Qual solução da AWS MELHOR atenderia às suas necessidades?**",
   "o": [
    "AWS Direct Connect",
    "AWS Global Accelerator",
    "Amazon CloudFront",
    "Amazon Route 53"
   ],
   "a": 3,
   "e": "O **Route 53** é o DNS da AWS: **registra e gerencia domínios**, inclusive de outros provedores, e direciona o tráfego da internet para recursos na AWS ou fora dela. O Direct Connect é um link dedicado, o Global Accelerator otimiza rotas e o CloudFront entrega conteúdo em cache."
  },
  {
   "q": "Um cliente de varejo está hospedando sua aplicação em uma Amazon VPC e quer configurar regras de tráfego para as instâncias da solução Amazon EC2 em execução em uma sub-rede pública. A aplicação exige que várias regras sejam definidas no nível da instância. **Qual solução ou atributo atenderia às suas necessidades?**",
   "o": [
    "Configurar listas de controle de acesso à rede (ACLs de rede) para as instâncias da solução Amazon EC2 de acordo com os requisitos da aplicação.",
    "Configurar um gateway privado virtual de acordo com os requisitos da aplicação.",
    "Configurar grupos de segurança para as instâncias da solução Amazon EC2 de acordo com os requisitos da aplicação.",
    "Mudar a sub-rede pública para uma sub-rede privada para evitar o acesso público à internet."
   ],
   "a": 2,
   "e": "Regras no **nível da instância** são feitas com **grupos de segurança**, que funcionam como firewall virtual da instância EC2. ACLs de rede são da sub-rede, o gateway privado virtual é para conexão híbrida, e trocar para sub-rede privada tira o acesso público, mas não cria as regras pedidas."
  },
  {
   "q": "Um cliente empresarial acabou de se fundir com outra empresa e precisa de uma forma rápida de escalar e fornecer uma forma para que a nova equipe de vendas mundial acesse seus recursos na AWS. Ele quer um serviço totalmente gerenciado com autenticação avançada para seus novos profissionais remotos. **Qual solução MELHOR atenderia às suas necessidades?**",
   "o": [
    "AWS Site-to-Site VPN",
    "AWS PrivateLink",
    "AWS Client VPN",
    "AWS Direct Connect"
   ],
   "a": 2,
   "e": "O **AWS Client VPN** é um serviço **totalmente gerenciado** que escala sob demanda e dá a usuários remotos acesso seguro, com autenticação avançada, aos recursos na AWS. A Site-to-Site VPN conecta redes, não pessoas. O PrivateLink e o Direct Connect não atendem a usuários remotos individuais."
  },
  {
   "q": "Um cliente financeiro precisa de uma solução de entrega de conteúdo para fornecer os vídeos de treinamento e o conteúdo estático necessários para seus consultores financeiros em todo o mundo. Ele quer garantir que a solução ofereça baixa latência. **Qual solução da AWS MELHOR atenderia às suas necessidades?**",
   "o": [
    "Amazon CloudFront",
    "Amazon Route 53",
    "AWS Global Accelerator",
    "AWS Direct Connect"
   ],
   "a": 0,
   "e": "O **CloudFront** é a **CDN** da AWS: guarda vídeos e conteúdo estático em cache nos locais da borda e entrega com **baixa latência** para usuários em todo o mundo. O Route 53 resolve nomes, o Global Accelerator acelera tráfego dinâmico e o Direct Connect é um link dedicado."
  },
  {
   "q": "Um cliente está criando uma Amazon VPC para sua aplicação. Ele quer criar um segmento privado na solução Amazon VPC para que os recursos iniciados possam ser isolados dos usuários na internet. **Qual componente de rede MELHOR atenderia às suas necessidades?**",
   "o": [
    "Uma sub-rede privada",
    "Uma sub-rede pública ou uma sub-rede privada funcionariam",
    "Uma sub-rede pública",
    "Uma Zona de Disponibilidade em vez de uma sub-rede"
   ],
   "a": 0,
   "e": "A **sub-rede privada** não tem rota direta para a internet, então isola os recursos dos usuários externos. A pública é acessível pela internet e uma AZ é um local físico, não um segmento de rede dentro da VPC."
  },
  {
   "q": "Um cliente está criando seus recursos de aplicações em suas sub-redes de nuvem privada virtual (VPC). Ele quer proteger os recursos na nuvem de forma específica nas tarefas de proteção do tráfego de rede. **Por qual componente o cliente é responsável de acordo com o modelo de responsabilidade compartilhada?**",
   "o": [
    "Proteger o acesso aos data centers e instalações da AWS que executam os AWS Cloud Services",
    "Proteger o tráfego de rede com sub-redes e recursos com listas de controle de acesso à rede (ACLs de rede) e grupos de segurança",
    "Proteger o software que executa os AWS Cloud Services",
    "Proteger o hardware que executa os AWS Cloud Services"
   ],
   "a": 1,
   "e": "Pelo modelo de responsabilidade compartilhada, a AWS protege a infraestrutura física, o hardware e o software dos serviços. **O cliente protege o que configura na VPC**: o tráfego de rede, com sub-redes, **ACLs de rede** e **grupos de segurança**."
  },
  {
   "q": "Um cliente procura uma forma de estabelecer uma conexão dedicada de sua rede on-premises com uma solução Amazon VPC. Ele precisa de uma solução que ofereça uma experiência de rede mais consistente com maior largura de banda. **Qual tipo de conexão com a nuvem AWS MELHOR atenderia às suas necessidades?**",
   "o": [
    "Gateway da internet",
    "Gateway privado virtual",
    "Amazon CloudFront",
    "AWS Direct Connect"
   ],
   "a": 3,
   "e": "O **AWS Direct Connect** é uma conexão de rede **dedicada** entre a rede local e a AWS, com **largura de banda maior** e experiência **mais consistente** que a internet. O gateway da internet usa a internet pública, o gateway privado virtual é o ponto de chegada da VPN e o CloudFront é CDN."
  }
 ],
 "m6": [
  {
   "q": "A AnyCompany Technology precisa implementar uma solução de armazenamento centralizada para sua equipe de desenvolvimento que permita que várias instâncias do Amazon EC2 acessem o mesmo sistema de arquivos simultaneamente. A solução precisa atender aos seguintes critérios: • Forneça um serviço totalmente gerenciado. • Escale automaticamente. • Elimine a necessidade de planejamento de capacidade. • Ofereça suporte a aplicações baseadas em Linux com interfaces de sistema de arquivos padrão. • Mantenha o acesso consistente de baixa latência em todos os ambientes de desenvolvimento. • Ofereça alta durabilidade sem exigir configurações complexas de replicação. **Qual serviço de armazenamento da AWS é mais adequado para esse cenário?**",
   "o": [
    "Volume do Amazon EBS",
    "Amazon S3",
    "Amazon Elastic File System (Amazon EFS)",
    "Amazon FSx"
   ],
   "a": 2,
   "e": "Vários EC2 Linux acessando o **mesmo sistema de arquivos** ao mesmo tempo, com escala automática e sem planejar capacidade: **Amazon EFS**. O EBS se conecta a uma instância por vez, o S3 é armazenamento de objetos (não é sistema de arquivos padrão) e o FSx atende a casos específicos, como Windows (SMB)."
  },
  {
   "q": "A AnyCompany AI está desenvolvendo uma aplicação de machine learning que exige processamento de dados extremamente rápido para conjuntos de dados temporários de treinamento do modelo. Os dados são gerados durante as sessões de treinamento e armazenados separadamente em um armazenamento persistente. A equipe está tentando determinar a melhor solução de armazenamento para usar junto com sua aplicação. A solução precisa atender aos seguintes critérios: • O maior desempenho de E/S possível • Conectado diretamente às suas instâncias do Amazon EC2 • Armazenamento temporário — os dados não persistem quando as instâncias são interrompidas ou encerradas **Qual serviço da AWS melhor atende às necessidades de armazenamento temporário descritas nesse cenário?**",
   "o": [
    "Amazon S3",
    "Armazenamento de instância do Amazon EC2",
    "Amazon Elastic File System (Amazon EFS)",
    "Amazon Elastic Block Store (Amazon EBS)"
   ],
   "a": 1,
   "e": "O **armazenamento de instância (instance store)** é um disco **ligado fisicamente ao host**, com o maior desempenho de E/S, e é **temporário**: os dados somem quando a instância é interrompida ou encerrada. S3, EFS e EBS são persistentes e passam pela rede."
  },
  {
   "q": "O AnyCompany Manufacturing mantém uma grande quantidade de desenhos de engenharia e arquivos de projeto que suas equipes precisam acessar diariamente a partir de suas aplicações on-premises. Eles querem migrar gradualmente esses arquivos para a AWS para reduzir seus custos de armazenamento local e, ao mesmo tempo, manter o acesso de baixa latência aos arquivos usados com frequência. A solução precisa atender aos seguintes critérios: • Integre-se aos fluxos de trabalho existentes baseados em arquivos. • Forneça um caminho perfeito para o armazenamento na nuvem sem interromper as operações atuais. • Mantenha o acesso local e de baixa latência aos arquivos usados com frequência. **Qual serviço de armazenamento da AWS eles devem usar com base nesses requisitos?**",
   "o": [
    "Amazon FSx para Windows File Server",
    "Amazon S3 Glacier Flexible Retrieval",
    "Amazon Elastic File System (Amazon EFS)",
    "AWS Storage Gateway – Gateway de arquivos"
   ],
   "a": 3,
   "e": "O **Storage Gateway – Gateway de arquivos** liga o ambiente local ao S3: as aplicações continuam usando protocolos de arquivo (NFS/SMB), os arquivos vão para a nuvem e os usados com frequência ficam em **cache local** com baixa latência. É a solução **híbrida** para migrar aos poucos."
  },
  {
   "q": "**Qual declaração melhor descreve o Amazon S3?**",
   "o": [
    "Um serviço de armazenamento em nível de bloco que fornece armazenamento persistente para instâncias do Amazon EC2.",
    "Um serviço de armazenamento de arquivos que fornece uma interface de sistema de arquivos tradicional para compartilhar arquivos entre várias instâncias.",
    "Um serviço de armazenamento de objetos dimensionável usado para armazenar e recuperar qualquer quantidade de dados de qualquer lugar na web.",
    "Um serviço de armazenamento projetado principalmente para arquivamento e backup de longo prazo de dados que raramente são acessados."
   ],
   "a": 2,
   "e": "O **Amazon S3** é armazenamento de **objetos**, dimensionável, com acesso de qualquer lugar pela web. Bloco é o **EBS**, arquivos compartilhados é o **EFS**, e arquivamento de longo prazo é o **S3 Glacier** (uma classe do S3, não a definição do serviço)."
  },
  {
   "q": "O AnyCompany Marketing precisa de uma solução de armazenamento que possa ser usada para distribuir grandes coleções de imagens, vídeos e arquivos de design de alta resolução para as campanhas de seus clientes. Alguns ativos são acessados com frequência, enquanto outros são arquivados para referência ocasional. A solução precisa atender aos seguintes critérios: • Capacidade de armazenamento ilimitada • Alta durabilidade • Fácil compartilhamento de arquivos por meio de URLs • Capacidade de organizar ativos por cliente e projeto • Opções de armazenamento econômicas • Controles de segurança para impedir o acesso não autorizado a ativos específicos **Qual serviço da AWS é o mais adequado para as necessidades de armazenamento descritas nesse cenário?**",
   "o": [
    "Amazon FSx",
    "Amazon Elastic Block Storage (Amazon EBS)",
    "Amazon S3",
    "Amazon Elastic File System (Amazon EFS)"
   ],
   "a": 2,
   "e": "O **S3** tem capacidade praticamente ilimitada, durabilidade altíssima, objetos acessíveis por **URL**, organização por buckets e prefixos, **classes de armazenamento** para economizar (frequente vs arquivo) e controles como políticas de bucket e IAM. EBS, EFS e FSx não distribuem arquivos por URL."
  },
  {
   "q": "**Qual declaração melhor descreve o AWS Storage Gateway?**",
   "o": [
    "Um dispositivo de hardware físico que deve ser instalado em um data center",
    "Uma ferramenta de migração que transfere automaticamente todos os dados on-premises para a nuvem",
    "Uma rede privada virtual que cria conexões seguras entre um data center e a AWS",
    "Uma solução de armazenamento na nuvem híbrida que fornece às aplicações on-premises acesso a armazenamento na nuvem praticamente ilimitado"
   ],
   "a": 3,
   "e": "O **Storage Gateway** é uma solução de **nuvem híbrida**: dá às aplicações locais acesso a armazenamento na AWS praticamente ilimitado. Pode ser um appliance virtual ou físico, mas não é só hardware, não migra tudo sozinho e não é uma VPN."
  },
  {
   "q": "Recentemente, a AnyCompany Commerce migrou sua aplicação principal para uma instância do Amazon EC2 na AWS. À medida que sua base de clientes se expande, eles estão explorando soluções de armazenamento que podem crescer dinamicamente com as necessidades de dados da aplicação. A solução precisa atender aos seguintes critérios: • Tenha armazenamento em bloco persistente que forneça desempenho consistente de baixa latência. • Poder ser conectado e desconectado da instância do EC2 conforme necessário. • Redimensione de forma independente a capacidade de armazenamento sem interromper a instância. • Crie backups pontuais para proteger dados essenciais do cliente e do inventário. **Qual serviço de armazenamento da AWS melhor atenderia aos requisitos do cenário?**",
   "o": [
    "Amazon S3",
    "Amazon Elastic Block Store (Amazon EBS)",
    "Amazon FSx",
    "Amazon Elastic File System (Amazon EFS)"
   ],
   "a": 1,
   "e": "Armazenamento em **bloco persistente** para EC2, que se conecta e desconecta, **redimensiona sem parar a instância** e tem **snapshots** pontuais: **Amazon EBS**. S3 é de objetos, EFS é compartilhado entre instâncias e FSx é para sistemas de arquivos específicos."
  },
  {
   "q": "**Qual declaração melhor descreve o AWS Elastic Disaster Recovery?**",
   "o": [
    "Um serviço que minimiza o tempo de inatividade e a perda de dados, fornecendo recuperação rápida e confiável de aplicações on-premises e baseadas na nuvem usando armazenamento acessível, computação mínima e recuperação pontual",
    "Um serviço de backup que cria instantâneos periódicos dos recursos da AWS e os armazena em buckets do Amazon S3",
    "Um serviço de banco de dados gerenciado que fornece backups automatizados e replicação entre regiões",
    "Um serviço que escala automaticamente a capacidade de computação com base nas demandas de workload durante eventos de desastre"
   ],
   "a": 0,
   "e": "O **AWS Elastic Disaster Recovery** replica continuamente os servidores (locais ou na AWS) e permite **recuperação rápida** com mínimo de inatividade e perda de dados. Backup periódico é o **AWS Backup**, e banco gerenciado com replicação é o **RDS/Aurora**."
  },
  {
   "q": "**Qual é a função principal das classes de armazenamento do Amazon S3?**",
   "o": [
    "Para organizar objetos dentro de buckets de forma hierárquica",
    "Criptografar dados em repouso e em trânsito",
    "Para replicar dados em várias regiões AWS automaticamente",
    "Fornecer diferentes opções de armazenamento otimizadas para diferentes casos de uso e padrões de acesso"
   ],
   "a": 3,
   "e": "As **classes de armazenamento do S3** oferecem opções otimizadas para diferentes **padrões de acesso e custos** (Standard, Standard-IA, Glacier e outras). A hierarquia de pastas é função dos prefixos, a criptografia é recurso separado e a replicação entre Regiões é feita com a replicação do S3."
  },
  {
   "q": "**Qual declaração melhor descreve o Amazon Elastic File System (Amazon EFS)?**",
   "o": [
    "Um serviço de armazenamento em bloco que fornece volumes para anexar a uma única instância do Amazon EC2",
    "Um sistema de armazenamento de arquivos de capacidade fixa que exige scaling e gerenciamento manuais",
    "Um serviço de armazenamento de objetos projetado para arquivamento de longo prazo de dados raramente acessados",
    "Um sistema de arquivos elástico e totalmente gerenciado que se dimensiona automaticamente à medida que os arquivos são adicionados e removidos"
   ],
   "a": 3,
   "e": "O **EFS** é um sistema de arquivos **elástico e totalmente gerenciado**: cresce e encolhe sozinho conforme você adiciona e remove arquivos e pode ser montado por várias instâncias. Bloco para uma instância é o EBS, capacidade fixa não descreve o EFS, e arquivamento é Glacier."
  },
  {
   "q": "**Qual declaração melhor descreve o Amazon FSx?**",
   "o": [
    "Um serviço totalmente gerenciado que fornece armazenamento de arquivos econômico e dimensionável, baseado em sistemas de arquivos amplamente usados",
    "Um serviço de armazenamento em bloco que fornece volumes de alto desempenho para instâncias do EC2",
    "Um serviço usado para configurar o compartilhamento privado de arquivos somente em um data center on-premises",
    "Uma solução de armazenamento de objetos projetada para arquivar dados raramente acessados"
   ],
   "a": 0,
   "e": "O **Amazon FSx** entrega sistemas de arquivos **totalmente gerenciados** baseados em tecnologias conhecidas (Windows File Server, Lustre, NetApp ONTAP, OpenZFS). Bloco é o EBS, o compartilhamento só local não descreve o FSx e arquivamento é o Glacier."
  },
  {
   "q": "O AnyCompany Marketing precisa migrar seus compartilhamentos de arquivos existentes para a AWS para apoiar suas equipes de design que trabalham com grandes arquivos criativos. Eles precisam de ajuda para escolher uma solução de armazenamento que possa facilitar essa migração. A solução precisa atender aos seguintes requisitos: • Forneça um serviço totalmente gerenciado. • Integre-se perfeitamente às aplicações do Windows. • Ofereça suporte ao protocolo SMB. • Ofereça integração com o Active Directory para autenticação de usuários. • Ofereça suporte à desduplicação de dados para otimizar os custos de armazenamento. • Forneça latências consistentes de menos de um milissegundo. • Forneça alta disponibilidade. **Qual serviço de armazenamento da AWS melhor atende aos requisitos descritos no cenário?**",
   "o": [
    "Amazon S3",
    "Amazon FSx para Windows File Server",
    "Amazon Elastic File System (Amazon EFS)",
    "Amazon Storage Gateway"
   ],
   "a": 1,
   "e": "Windows, **SMB**, integração com **Active Directory**, desduplicação e latência abaixo de milissegundo: **Amazon FSx para Windows File Server**. O S3 é de objetos, o EFS é NFS para Linux e o Storage Gateway conecta o ambiente local."
  },
  {
   "q": "**Qual das declarações descreve MELHOR o Amazon Elastic Block Store (Amazon EBS)?**",
   "o": [
    "Um serviço de armazenamento em nível de bloco que fornece volumes de armazenamento persistentes para instâncias do Amazon EC2",
    "Um cache na memória usado para melhorar o desempenho do banco de dados",
    "Um sistema de armazenamento de arquivos que permite que várias instâncias acessem os mesmos dados simultaneamente",
    "Uma opção de armazenamento temporário que é perdida quando uma instância é interrompida ou encerrada"
   ],
   "a": 0,
   "e": "O **EBS** é armazenamento em **bloco persistente** para instâncias EC2, como um disco virtual que sobrevive à parada da instância. Cache em memória é o ElastiCache, compartilhamento entre várias instâncias é o EFS, e o armazenamento que some ao parar é o instance store."
  },
  {
   "q": "**Qual é a principal característica dos preços das classes de armazenamento do Amazon S3?**",
   "o": [
    "Todas as classes de armazenamento têm o mesmo requisito de duração mínima de armazenamento.",
    "Os preços variam de acordo com os custos de armazenamento, taxas de recuperação e durações mínimas de armazenamento.",
    "O preço é determinado exclusivamente pela região geográfica do bucket.",
    "Todas as classes de armazenamento custam o mesmo, mas diferem na velocidade de recuperação."
   ],
   "a": 1,
   "e": "O preço das classes do S3 varia por **custo de armazenamento, taxa de recuperação e duração mínima de armazenamento**. Classes mais baratas (como Glacier) cobram recuperação e exigem permanência mínima. As classes não custam o mesmo, e a Região não é o único fator."
  },
  {
   "q": "A AnyCompany Software está implantando uma aplicação de produção crítica em instâncias do Amazon EC2 com vários volumes do Amazon Elastic Block Store (Amazon EBS) contendo código da aplicação e dados do cliente. A equipe está procurando um serviço da AWS que possa usar para fazer backup dos dados de sua aplicação. A solução precisa atender aos seguintes critérios: • Crie backups de dados regulares. • Crie ambientes duplicados para testes. • Crie uma estratégia de recuperação de desastres. • Crie backups completos ou incrementais sem afetar o desempenho da aplicação. • Ofereça economia para armazenamento de longo prazo. **Qual serviço ou atributo da AWS melhor atenderia aos requisitos do cenário?**",
   "o": [
    "Snapshots do EBS",
    "Amazon S3 Glacier Flexible Retrieval",
    "Amazon Elastic File System (Amazon EFS)",
    "Amazon FSx"
   ],
   "a": 0,
   "e": "**Snapshots do EBS** são backups **incrementais** pontuais dos volumes, guardados no S3 de forma transparente e sem afetar o desempenho da aplicação. Servem para recuperação de desastres e para criar volumes novos em ambientes de teste. O primeiro snapshot é completo e os seguintes só guardam o que mudou."
  }
 ],
 "m7": [
  {
   "q": "**Qual explicação MELHOR descreve a solução Amazon RDS?**",
   "o": [
    "Um serviço totalmente gerenciado que ajuda a configurar, operar e escalar bancos de dados relacionais na nuvem",
    "Um serviço de cache em memória totalmente gerenciado que se integra perfeitamente ao Redis, Valkey ou Memcached",
    "Um sistema de banco de dados NoSQL otimizado para dados não estruturados",
    "Uma solução de armazenamento de dados para processamento analítico"
   ],
   "a": 0,
   "e": "O **Amazon RDS** é um serviço **gerenciado de bancos relacionais**: a AWS cuida de backup, patches e escala, e você usa SQL. Cache em memória é o ElastiCache, NoSQL para dados não estruturados é o DynamoDB ou DocumentDB, e processamento analítico é o Redshift."
  },
  {
   "q": "**O que é um caso de uso prático para a solução Amazon DocumentDB (compatível com MongoDB)?**",
   "o": [
    "Executar aplicações bancárias transacionais de alto desempenho com requisitos rígidos de conformidade",
    "Armazenamento arquivístico de longo prazo de dados históricos com padrões de acesso pouco frequentes",
    "Armazenamento em cache em memória em tempo real de dados de sessões da web",
    "Armazenar e gerenciar um grande catálogo de produtos para uma aplicação de comércio eletrônico"
   ],
   "a": 3,
   "e": "O **DocumentDB** (compatível com MongoDB) guarda **documentos JSON**, bom para dados flexíveis como um **catálogo de produtos**. Transações bancárias rígidas pedem banco relacional, arquivamento pede Glacier e cache de sessão pede ElastiCache."
  },
  {
   "q": "**Qual é um atributo da solução AWS Backup?**",
   "o": [
    "A solução AWS Backup é limitada somente aos serviços de banco de dados.",
    "A solução AWS Backup fornece políticas e monitoramento de backup centralizados em várias contas e regiões da AWS.",
    "A solução AWS Backup exige configuração manual para cada recurso individual.",
    "A solução AWS Backup só pode fazer backup de recursos em uma única Região AWS."
   ],
   "a": 1,
   "e": "O **AWS Backup** centraliza **políticas e monitoramento de backup** de vários serviços, contas e Regiões em um só lugar, sem configurar cada recurso à mão. Não se limita a bancos de dados e não fica restrito a uma Região."
  },
  {
   "q": "**Qual problema a solução AWS Database Migration Service (AWS DMS) resolve?**",
   "o": [
    "Otimização de consultas SQL para melhorar o desempenho do banco de dados",
    "Fornecimento de uma interface gráfica para administradores de banco de dados criarem tabelas",
    "Minimização do tempo de inatividade da aplicação durante migrações de banco de dados",
    "Criação de programações automatizadas de backup de banco de dados"
   ],
   "a": 2,
   "e": "O **AWS DMS** migra bancos de dados para a AWS **mantendo a origem funcionando**, o que **minimiza o tempo de inatividade**. Ele não otimiza consultas SQL, não é uma interface de administração e não cria agendas de backup."
  },
  {
   "q": "**Qual é o principal benefício de usar a solução Amazon ElastiCache?**",
   "o": [
    "Recursos integrados de aprendizado de máquina para análise de dados",
    "Substituto completo para bancos de dados relacionais",
    "Auto scaling do armazenamento de banco de dados subjacente",
    "Melhor desempenho da aplicação por meio do armazenamento em cache em memória"
   ],
   "a": 3,
   "e": "O **ElastiCache** guarda dados em **memória** (Redis, Valkey ou Memcached), o que acelera leituras repetidas e **melhora o desempenho** da aplicação. Ele complementa o banco, não o substitui, e não faz machine learning nem escala o armazenamento do banco."
  },
  {
   "q": "**Qual opção descreve um cenário em que uma solução não gerenciada, como um banco de dados instalado diretamente em uma instância da solução Amazon EC2, seria preferível quanto ao uso de um serviço de banco de dados da AWS totalmente gerenciado?**",
   "o": [
    "Um desenvolvedor deseja que a AWS gerencie tarefas rotineiras de manutenção de banco de dados, como backups e patches.",
    "Um desenvolvedor precisa de controle total sobre o banco de dados e acesso ao sistema operacional subjacente, à instalação e à configuração do banco de dados.",
    "Um desenvolvedor quer escalar uma instância de banco de dados de acordo com padrões de workload sem se preocupar com complicações de licenciamento.",
    "Um desenvolvedor tem um tamanho de banco de dados menor do que os limites máximos impostos pela solução Amazon RDS."
   ],
   "a": 1,
   "e": "Banco **não gerenciado em EC2** vale quando você precisa de **controle total**: acesso ao sistema operacional, instalação e configuração personalizadas. Backups e patches automáticos, escala sem se preocupar e bancos pequenos são argumentos a favor de um serviço gerenciado."
  },
  {
   "q": "**Qual declaração descreve as responsabilidades dos clientes que usam serviços de banco de dados totalmente gerenciados da AWS?**",
   "o": [
    "Os clientes são responsáveis por monitorar e gerar métricas para seus dados.",
    "Os clientes são responsáveis por projetar estruturas de dados e gerenciar controles de acesso.",
    "Os clientes são responsáveis pelo provisionamento, scaling, aplicação de patches e backups.",
    "Os clientes são responsáveis por implantar e gerenciar soluções antivírus nos sistemas operacionais de serviços de banco de dados totalmente gerenciados."
   ],
   "a": 1,
   "e": "Nos bancos totalmente gerenciados, a AWS cuida de provisionamento, escala, patches e backups. **O cliente cuida de projetar a estrutura dos dados e gerenciar os controles de acesso** (quem pode ler e escrever). Antivírus no SO dos serviços gerenciados não é do cliente."
  },
  {
   "q": "**O que é um uso prático da solução Amazon Neptune?**",
   "o": [
    "Substituição de bancos de dados SQL tradicionais para todas as workloads",
    "Gerenciamento e consulta de conjuntos de dados altamente conectados com eficiência",
    "Otimização de pesquisa de texto em grandes bancos de dados de documentos",
    "Fornecimento de analytics de streaming em tempo real"
   ],
   "a": 1,
   "e": "O **Amazon Neptune** é um banco de **grafos**, feito para consultar com eficiência dados **altamente conectados**, como redes sociais, recomendações e detecção de fraudes. Ele não substitui bancos SQL em geral, não é para busca de texto nem para analytics de streaming."
  },
  {
   "q": "**Qual é a principal forma pela qual os bancos de dados NoSQL, como Amazon DynamoDB, diferem dos bancos de dados relacionais?**",
   "o": [
    "Os bancos de dados NoSQL usam designs de esquema flexíveis em vez de estruturas de tabela rígidas dos bancos de dados relacionais.",
    "Os bancos de dados relacionais exigem índices em todas as consultas, e os bancos de dados NoSQL não usam índices.",
    "Os bancos de dados relacionais fornecem auto scaling e os bancos de dados NoSQL exigem manual scaling.",
    "Os bancos de dados relacionais oferecem melhor desempenho para workloads transacionais do que qualquer solução NoSQL."
   ],
   "a": 0,
   "e": "Os bancos **NoSQL** usam **esquemas flexíveis** (cada item pode ter atributos diferentes), ao contrário das tabelas rígidas dos relacionais. Os dois tipos usam índices e os dois podem escalar, então essas não são as diferenças. Dizer que o relacional sempre vence em transações também é exagero."
  },
  {
   "q": "**Qual definição MELHOR descreve o armazenamento em cache em memória?**",
   "o": [
    "Um sistema de gerenciamento de banco de dados que armazena de forma permanente todos os dados da aplicação em unidades de estado sólido para velocidades de recuperação consistentes",
    "Um serviço baseado na nuvem que armazena dados na memória para acesso rápido, melhorando o desempenho e a escalabilidade da aplicação, além de reduzir a carga do banco de dados",
    "Um serviço de backup e recuperação que cria de forma automática snapshots de dados críticos a cada cinco minutos para evitar a perda de dados",
    "Uma solução de rede que otimiza os caminhos de roteamento da internet para reduzir a latência entre as solicitações de usuário e as aplicações baseadas na nuvem"
   ],
   "a": 1,
   "e": "**Cache em memória** guarda dados na RAM para acesso muito rápido, o que melhora o **desempenho e a escalabilidade** da aplicação e alivia o banco (serviço da AWS: **ElastiCache**). Não é banco permanente, não é backup e não é otimização de rotas de rede."
  },
  {
   "q": "**Qual declaração MELHOR descreve a solução Amazon DynamoDB?**",
   "o": [
    "O DynamoDB é um banco de dados NoSQL de chave-valor e documentos totalmente gerenciado que fornece desempenho rápido e previsível com escalabilidade perfeita.",
    "O DynamoDB é um serviço de banco de dados relacional que fornece recursos complexos de consulta SQL.",
    "O DynamoDB é um banco de dados de grafos totalmente gerenciado que requer manutenção do servidor durante o tempo de inatividade programado.",
    "O DynamoDB é um banco de dados orientado por colunas que exige definição de esquema antes de armazenar dados."
   ],
   "a": 0,
   "e": "O **DynamoDB** é um banco **NoSQL** de **chave-valor e documentos**, totalmente gerenciado, com desempenho rápido e previsível e escala automática. Não é relacional (SQL complexo é RDS/Aurora), não é de grafos (Neptune) e não exige definir esquema fixo de colunas."
  },
  {
   "q": "**Qual é um possível caso de uso da solução Amazon Aurora?**",
   "o": [
    "Processamento de fluxos de dados não estruturados em tempo real sem restrições de banco de dados relacional",
    "Substituição de mecanismos de banco de dados comercial de alto custo por uma solução mais econômica que ainda oferece desempenho e confiabilidade em nível empresarial",
    "Execução de bancos de dados temporários com requisitos mínimos de disponibilidade para ambientes de desenvolvimento",
    "Armazenamento de dados estáticos, raramente acessados, que exigem recursos mínimos de processamento"
   ],
   "a": 1,
   "e": "O **Aurora** é um banco relacional compatível com MySQL e PostgreSQL, com **desempenho e confiabilidade de bancos comerciais por uma fração do custo**. Por isso é usado para substituir mecanismos comerciais caros. Streaming, ambientes de baixa disponibilidade e dados raramente acessados não são seu caso de uso típico."
  }
 ],
 "m8": [
  {
   "q": "Uma grande organização de saúde quer melhorar a produtividade dos funcionários. A empresa está procurando um assistente de IA generativa pré-construído que possa responder perguntas, ajudar a resolver problemas e realizar ações usando os dados e a experiência encontrados em seus repositórios de informações. **Qual serviço da AWS funcionaria bem para esse caso de uso?**",
   "o": [
    "Amazon Q Business",
    "Amazon Q Developer",
    "Amazon Bedrock",
    "Amazon SageMaker JumpStart"
   ],
   "a": 0,
   "e": "O **Amazon Q Business** é um **assistente de IA generativa pronto** que responde perguntas, resolve problemas e executa ações usando os **dados e repositórios da empresa**. O Q Developer ajuda programadores, o Bedrock dá acesso a modelos de base para construir apps e o SageMaker JumpStart oferece modelos para treinar e implantar."
  },
  {
   "q": "A IA generativa é um tipo de aprendizado profundo alimentado por modelos extremamente grandes de machine learning (ML), conhecidos como modelos de base (FMs). **Quais são as características dos FMs? (Selecione DUAS alternativas.)**",
   "o": [
    "Os FMs são pré-treinados em vastas coleções de dados.",
    "Os FMs podem ser adaptados para realizar várias tarefas.",
    "Os FMs são treinados para realizar tarefas singulares.",
    "Os FMs são usados apenas para criar imagens.",
    "Os FMs são programados com regras explícitas."
   ],
   "a": [
    0,
    1
   ],
   "e": "Os **modelos de base (FMs)** são **pré-treinados em vastas coleções de dados** e podem ser **adaptados para muitas tarefas** (texto, imagem, código). Não são limitados a uma tarefa, nem só a imagens, e não seguem regras explícitas programadas: aprendem padrões dos dados."
  },
  {
   "q": "**Qual serviço da AWS pode ser usado para criar, treinar e implantar um modelo personalizado de machine learning (ML) sem se preocupar com a infraestrutura subjacente?**",
   "o": [
    "Amazon Comprehend",
    "Amazon EMR",
    "Amazon Personalize",
    "Amazon SageMaker IA"
   ],
   "a": 3,
   "e": "O **Amazon SageMaker AI** permite **criar, treinar e implantar** modelos de ML personalizados sem gerenciar a infraestrutura. Comprehend e Personalize são serviços de IA prontos para usar, e o EMR processa big data com frameworks como o Spark."
  },
  {
   "q": "Os dados podem vir de muitas fontes diferentes. Para fornecer informações, os dados devem ser consolidados em um único local. Há duas opções de armazenamento para isso. Os data lakes armazenam grandes quantidades de dados brutos e os data warehouses são otimizados para business intelligence. **Quais serviços da AWS são normalmente usados como data lake e data warehouse?**",
   "o": [
    "O Amazon S3 é uma escolha popular para data lakes, enquanto o Amazon Redshift é um serviço de data warehouse.",
    "O Amazon Redshift é uma escolha popular para data lakes, enquanto o Amazon S3 é um serviço de data warehouse.",
    "O Amazon S3 é uma escolha popular para data lakes, enquanto o Amazon Athena é um serviço de data warehouse.",
    "O Amazon EMR é uma escolha popular para data lakes, enquanto o Amazon Redshift é um serviço de data warehouse."
   ],
   "a": 0,
   "e": "O **S3** é a base mais comum de **data lakes** (dados brutos em grande volume) e o **Redshift** é o **data warehouse** da AWS, otimizado para BI e análises. O Athena consulta dados no S3 e o EMR processa dados, mas nenhum deles é o data warehouse."
  },
  {
   "q": "Uma empresa de serviços financeiros está desenvolvendo uma aplicação para analisar dados de ações em tempo real para que sua equipe de analistas possa tomar decisões comerciais imediatas. A empresa precisa ingerir dados do mercado de ações em tempo real sem se preocupar com servidores ou capacidade de scaling. **Qual serviço da AWS atenderia a essa necessidade?**",
   "o": [
    "Amazon QuickSight",
    "Amazon Athena",
    "Amazon Kinesis Data Streams",
    "Amazon EMR"
   ],
   "a": 2,
   "e": "Para **ingerir dados em tempo real** sem gerenciar servidores ou capacidade, use o **Kinesis Data Streams**. O QuickSight é visualização de BI, o Athena consulta dados no S3 e o EMR processa big data em lote."
  },
  {
   "q": "Tanto a programação clássica quanto o machine learning podem ser usados para treinar computadores para realizar tarefas. **Qual é a principal diferença entre as duas abordagens?**",
   "o": [
    "A programação clássica cria regras explícitas para o computador seguir. No machine learning, os computadores fazem previsões usando padrões aprendidos com dados históricos.",
    "A programação clássica é usada para operações matemáticas, enquanto o machine learning é usado exclusivamente para reconhecimento de padrões em imagens e texto.",
    "A programação clássica é usada para tarefas simples, enquanto o machine learning é reservado para tarefas extremamente complexas.",
    "A programação clássica exige mais recursos computacionais do que o machine learning, o que a torna menos eficiente para tarefas complexas."
   ],
   "a": 0,
   "e": "Na **programação clássica** você escreve **regras explícitas** que o computador segue. No **machine learning**, o computador **aprende padrões nos dados** e faz previsões. A diferença não é complexidade da tarefa nem custo computacional."
  },
  {
   "q": "O processo de extração, transformação e carga (ETL) geralmente é usado para fornecer dados limpos e acessíveis em um formato que pode ser usado por ferramentas de análise e algoritmos de IA. **Como um pipeline de dados melhora esse processo?**",
   "o": [
    "Os pipelines de dados reduzem a variedade de fontes de dados usadas pelo ETL.",
    "Os pipelines de dados tornam o processo de ETL mais eficiente e repetível.",
    "Os pipelines de dados aumentam a quantidade de dados brutos coletados.",
    "Os pipelines de dados eliminam a necessidade de transformações de dados."
   ],
   "a": 1,
   "e": "Um **pipeline de dados** automatiza as etapas do ETL (extrair, transformar, carregar), tornando o processo **mais eficiente e repetível**. Ele não elimina transformações, não reduz a variedade das fontes nem aumenta a quantidade de dados brutos."
  },
  {
   "q": "Uma empresa de comércio eletrônico deseja adicionar um mecanismo de recomendação de produtos à sua aplicação on-line para aumentar as vendas. A equipe de desenvolvimento quer que as recomendações sejam relevantes para cada cliente. **Qual serviço pré-criado de IA da AWS funcionaria bem para esse caso de uso?**",
   "o": [
    "Amazon Lex",
    "Amazon Personalize",
    "Amazon Comprehend",
    "Amazon Kendra"
   ],
   "a": 1,
   "e": "O **Amazon Personalize** cria **recomendações personalizadas** para cada cliente a partir do comportamento deles, ideal para recomendar produtos. O Lex cria chatbots, o Comprehend analisa texto e o Kendra é busca inteligente em documentos."
  },
  {
   "q": "Uma pequena equipe de desenvolvimento está procurando adicionar um atributo à sua aplicação que converta texto em fala. **Qual serviço pré-criado de IA da AWS pode ser usado para essa tarefa?**",
   "o": [
    "Amazon Textract",
    "Amazon Comprehend",
    "Amazon Polly",
    "Amazon Personalize"
   ],
   "a": 2,
   "e": "O **Amazon Polly** converte **texto em fala**. O Textract extrai texto de documentos digitalizados, o Comprehend analisa texto e o Personalize faz recomendações."
  },
  {
   "q": "O Amazon Bedrock é um serviço totalmente gerenciado que foi projetado especificamente para trabalhar com grandes modelos de base (FMs) e criar aplicações de IA generativa. **O que o serviço oferece para acessar FMs da Amazon e das principais startups de IA?**",
   "o": [
    "Uso gratuito e ilimitado",
    "Armazenamento na nuvem dedicado",
    "Uma única API",
    "Um repositório de código aberto"
   ],
   "a": 2,
   "e": "O **Bedrock** dá acesso a FMs da Amazon e de startups de IA por **uma única API**, o que facilita testar e trocar de modelo sem mudar a aplicação. Ele não é gratuito, não é um armazenamento dedicado e não é um repositório de código aberto."
  }
 ],
 "m9": [
  {
   "q": "Uma grande empresa de marketing tem um conjunto padrão de permissões usado para conceder aos designers acesso a determinados buckets do Amazon S3. A empresa adicionou um novo bucket do S3 que todos os designers precisam acessar. **Qual controle do AWS Identity and Access Management (AWS IAM) a empresa pode usar para atribuir permissões que serão herdadas por todos os seus designers?**",
   "o": [
    "Usuário do IAM",
    "Política do IAM",
    "Perfil do IAM",
    "Grupo do IAM"
   ],
   "a": 3,
   "e": "Um **grupo do IAM** reúne usuários que compartilham as mesmas permissões. Ao atualizar as permissões do grupo dos designers, **todos os membros** passam a acessar o novo bucket de uma vez, sem mexer em cada usuário. Um perfil (role) é para entidades temporárias, e uma política sozinha precisa estar anexada a alguém."
  },
  {
   "q": "A equipe de segurança de uma grande empresa de desenvolvimento de software precisa verificar várias aplicações em busca de vulnerabilidades de segurança e desvios das práticas recomendadas de segurança. As aplicações estão sendo executadas no Amazon EC2, no AWS Lambda e em contêineres. **Qual serviço da AWS eles devem escolher para as avaliações de segurança?**",
   "o": [
    "Amazon Detective",
    "AWS Security Hub",
    "Amazon GuardDuty",
    "Amazon Inspector"
   ],
   "a": 3,
   "e": "O **Amazon Inspector** faz **varredura automática de vulnerabilidades** e desvios das práticas recomendadas em instâncias **EC2, funções Lambda e imagens de contêineres**. O GuardDuty detecta ameaças, o Detective investiga incidentes e o Security Hub agrega achados de segurança."
  },
  {
   "q": "Uma empresa de tecnologia está transferindo alguns de seus recursos para a AWS. A empresa quer fornecer acesso de Single Sign-On para seus funcionários na AWS usando sua origem de identidade existente. **Qual serviço pode ajudar a empresa a fazer isso?**",
   "o": [
    "AWS Secrets Manager",
    "AWS Identity and Access Management (AWS IAM)",
    "AWS Systems Manager",
    "Centro de identidade do AWS IAM"
   ],
   "a": 3,
   "e": "O **IAM Identity Center** (antigo AWS SSO) oferece **Single Sign-On** a várias contas e aplicações, conectado à origem de identidade que a empresa já usa (como o Active Directory). O Secrets Manager guarda segredos, o IAM gerencia permissões e o Systems Manager gerencia operações."
  },
  {
   "q": "Com o AWS Identity and Access Management (AWS IAM), todas as ações são negadas por padrão. Ao conceder permissões, o acesso deve ser fornecido somente quando necessário. **Como se chama esse conceito?**",
   "o": [
    "Política de negação por padrão",
    "Controle de acesso baseado em perfil",
    "Princípio de menor privilégio",
    "Framework de limite de permissão"
   ],
   "a": 2,
   "e": "O **princípio de menor privilégio** diz para conceder **somente as permissões necessárias** para a tarefa. A negação por padrão é o comportamento do IAM que sustenta o princípio, mas o nome do conceito descrito é menor privilégio."
  },
  {
   "q": "A equipe de segurança de uma grande empresa de comércio eletrônico precisa de uma forma centralizada de criar e gerenciar as chaves de criptografia que protegem seus dados na AWS. **Qual desses serviços é o mais adequado para essa equipe?**",
   "o": [
    "Amazon Macie",
    "AWS Certificate Manager (ACM)",
    "AWS Key Management Service (AWS KMS)",
    "AWS WAF"
   ],
   "a": 2,
   "e": "O **AWS KMS** cria e **gerencia chaves de criptografia** de forma centralizada e integra com muitos serviços. O Macie descobre dados sensíveis no S3, o ACM gerencia certificados TLS e o WAF é um firewall de aplicação web."
  },
  {
   "q": "Proteger dados confidenciais do cliente é um componente vital para manter a confiança do cliente. Isso envolve a criptografia de dados em repouso e em trânsito. **O que é usado para criptografar dados em trânsito?**",
   "o": [
    "Autenticação multifator (MFA)",
    "Certificados SSL/TLS",
    "Senhas fortes",
    "Chaves criptográficas"
   ],
   "a": 1,
   "e": "Dados **em trânsito** (viajando pela rede) são protegidos com **certificados SSL/TLS**. As chaves criptográficas servem à criptografia em geral, e MFA e senhas fortes protegem a **autenticação**, não os dados em trânsito."
  },
  {
   "q": "Todas as contas da AWS recebem um usuário-raiz da conta da AWS. O usuário-raiz é o proprietário da conta e tem permissões totais para realizar qualquer ação. **Quais são algumas maneiras de proteger essa conta poderosa? (Selecione DUAS alternativas.)**",
   "o": [
    "Exclua o usuário-raiz depois de configurar os usuários do AWS Identity and Access Management (AWS IAM).",
    "Associe uma senha forte à conta.",
    "Crie vários usuário-raiz para redundância.",
    "Ative a autenticação multifator (MFA).",
    "Delegue o acesso do usuário-raiz a outras pessoas."
   ],
   "a": [
    1,
    3
   ],
   "e": "Proteja o usuário-raiz com **senha forte** e **MFA**. Ele não pode ser excluído, não se criam vários e nunca se delega seu acesso. Depois de configurar a conta, use usuários do IAM no dia a dia e guarde o root só para tarefas que exigem esse acesso."
  },
  {
   "q": "Recentemente, uma pequena empresa de serviços financeiros transferiu seus recursos on-line para a AWS. A equipe de segurança estava preocupada com a proteção contra tipos comuns e frequentes de ataques de negação de serviço distribuída (DDoS). **Qual serviço da AWS protege automaticamente os clientes, sem nenhum custo, contra ataques de DDoS?**",
   "o": [
    "AWS Identity and Access Management (AWS IAM)",
    "Amazon Macie",
    "AWS Systems Manager",
    "AWS Shield"
   ],
   "a": 3,
   "e": "O **AWS Shield** protege automaticamente contra ataques **DDoS** comuns e frequentes (o Shield Standard vem sem custo extra). IAM controla acesso, Macie descobre dados sensíveis e Systems Manager gerencia operações."
  },
  {
   "q": "**Qual é a responsabilidade da AWS de acordo com o modelo de responsabilidade compartilhada da AWS?**",
   "o": [
    "Criptografando dados do cliente em repouso",
    "Gerenciando a segurança física dos data centers",
    "Configuração de grupos de segurança para instâncias do Amazon EC2",
    "Configuração de perfis e políticas do AWS Identity and Access Management (AWS IAM)"
   ],
   "a": 1,
   "e": "Pelo modelo de responsabilidade compartilhada, a AWS cuida **da** nuvem, incluindo a **segurança física dos data centers**. O cliente cuida **na** nuvem: criptografar os dados, configurar grupos de segurança e definir perfis e políticas do IAM."
  },
  {
   "q": "Um funcionário deseja verificar o portal on-line de funcionários da empresa para ver quantas horas de férias ele acumulou. Antes de acessar seus registros pessoais, eles inserem seu nome de usuário e senha para fazer login no site. **O que acontece durante esse processo de login?**",
   "o": [
    "Detecção",
    "Autenticação",
    "Criptografia",
    "Autorização"
   ],
   "a": 1,
   "e": "Informar usuário e senha para provar quem você é é **autenticação**: confirma a identidade. A **autorização** vem depois e define o que você pode acessar."
  }
 ],
 "m10": [
  {
   "q": "Um cliente está migrando da abordagem on-premises para a nuvem e decidiu usar o modelo traga sua própria licença (BYOL) para economizar custos. Ele está preocupado com o gerenciamento das licenças, procura uma forma de reduzir o risco de não conformidade e quer impor limites de uso da licença. **Qual solução melhor atenderia às suas necessidades?**",
   "o": [
    "AWS Organizations",
    "AWS License Manager",
    "AWS Control Tower",
    "AWS Service Catalog"
   ],
   "a": 1,
   "e": "O **AWS License Manager** ajuda a gerenciar licenças de software (inclusive **BYOL**), acompanha o uso, impõe **limites de licença** e reduz o risco de **não conformidade**. O Organizations gerencia contas, o Control Tower monta uma landing zone com guardrails e o Service Catalog distribui produtos aprovados."
  },
  {
   "q": "Um cliente corporativo cresceu de forma rápida e está tendo dificuldades para gerenciar o faturamento dos recursos e contas da AWS. Cada profissional criou contas independentes sem gerenciamento centralizado ou agrupamentos hierárquicos de contas. O cliente quer aumentar o faturamento e centralizar o gerenciamento em unidades organizacionais. **Qual serviço da AWS atenderia melhor às necessidades desse cliente?**",
   "o": [
    "AWS Service Catalog",
    "AWS Trusted Advisor",
    "AWS Organizations",
    "Uma Zona de Disponibilidade (AZ)"
   ],
   "a": 2,
   "e": "O **AWS Organizations** reúne várias contas sob uma organização, com **faturamento consolidado** (uma fatura só), agrupamento hierárquico em **unidades organizacionais** e controle centralizado. O Service Catalog distribui produtos aprovados, o Trusted Advisor dá recomendações e uma AZ é um local físico, não ferramenta de contas."
  },
  {
   "q": "**Qual serviço da AWS é um serviço que oferece de maneira gratuita acesso sob demanda a relatórios de segurança e conformidade da AWS e a determinados contratos on-line?**",
   "o": [
    "AWS CloudTrail",
    "AWS Artifact",
    "AWS Trusted Advisor",
    "Amazon CloudWatch"
   ],
   "a": 1,
   "e": "O **AWS Artifact** dá acesso **sob demanda e sem custo** aos **relatórios de segurança e conformidade** da AWS (como SOC e ISO) e a contratos online (como o BAA). CloudTrail registra chamadas de API, Trusted Advisor recomenda melhorias e CloudWatch monitora métricas."
  },
  {
   "q": "Uma empresa de roupas esportivas está hospedando sua aplicação nas instâncias da solução Amazon EC2. Ela quer coletar métricas em suas instâncias do EC2 e gostaria de receber notificações quando a utilização ultrapassar os limites. Ela também quer ter uma ação configurada para automatizar o aumento do número de instâncias do EC2 quando a utilização ultrapassar o limite. **Qual serviço da AWS atenderia melhor às suas necessidades?**",
   "o": [
    "AWS Artifact",
    "Amazon CloudWatch",
    "AWS Trusted Advisor",
    "AWS CloudTrail"
   ],
   "a": 1,
   "e": "O **Amazon CloudWatch** coleta **métricas** (como uso de CPU), dispara **alarmes** ao ultrapassar limites, envia notificações e pode acionar ações automáticas, como o **Auto Scaling**. Artifact é conformidade, Trusted Advisor é recomendação e CloudTrail registra quem fez o quê."
  },
  {
   "q": "Um cliente de pesquisa com uma grande equipe de desenvolvedores procura uma forma de garantir diretrizes de configuração específicas para os desenvolvedores ao criar recursos da AWS. Ele procura uma forma de avaliar e auditar os recursos da AWS para garantir que a equipe esteja usando a lista aprovada de recursos de computação mais econômica. **Qual solução ou recurso atenderia às suas necessidades?**",
   "o": [
    "AWS Audit Manager",
    "AWS Config",
    "AWS CloudTrail",
    "AWS Artifact"
   ],
   "a": 1,
   "e": "O **AWS Config** avalia e **audita a configuração dos recursos** contra regras (a lista aprovada de configurações) e registra o histórico de mudanças. O Audit Manager coleta evidências para auditoria, o CloudTrail registra chamadas de API e o Artifact entrega relatórios de conformidade."
  },
  {
   "q": "**Qual serviço da AWS fornece avaliação e verificações contínuas dos recursos da AWS e fornece sugestões para otimizar custos, desempenho, segurança e resiliência?**",
   "o": [
    "AWS Artifact",
    "AWS Trusted Advisor",
    "AWS CloudTrail",
    "Amazon CloudWatch"
   ],
   "a": 1,
   "e": "O **AWS Trusted Advisor** faz **verificações contínuas** dos recursos e sugere melhorias em **custo, desempenho, segurança, resiliência** e limites de serviço. Artifact é para relatórios de conformidade, CloudTrail registra ações e CloudWatch monitora métricas."
  },
  {
   "q": "Um cliente está usando a solução AWS Organizations para gerenciar de maneira centralizada as contas de faturamento de sua empresa para otimizar e organizar os custos. Ele quer configurar regras ou restrições nos serviços da AWS, recursos e ações individuais de API que os usuários podem acessar. **Qual recurso atenderia às suas necessidades?**",
   "o": [
    "Um usuário da solução AWS Identity and Access Management (IAM)",
    "Uma unidade organizacional (UO)",
    "Uma política de controle de serviços (SCP)",
    "Uma conta raiz"
   ],
   "a": 2,
   "e": "As **SCPs (políticas de controle de serviços)** do Organizations definem o que as contas podem fazer: **limitam serviços, recursos e ações de API** permitidos. Elas não concedem permissões, só definem o teto. Usuário IAM e conta raiz são identidades, e uma UO é só um agrupamento de contas."
  },
  {
   "q": "Uma empresa financeira está procurando uma solução para gerenciar um conjunto selecionado de recursos da AWS para seus profissionais. Quando os profissionais precisam selecionar e iniciar um novo recurso da AWS, eles querem oferecer uma forma de autoatendimento para criar, compartilhar e implantar os recursos da AWS. **Qual serviço da AWS atenderia melhor às suas necessidades?**",
   "o": [
    "AWS License Manager",
    "AWS Health",
    "AWS Artifact",
    "AWS Service Catalog"
   ],
   "a": 3,
   "e": "O **AWS Service Catalog** deixa a empresa criar um **catálogo de produtos aprovados** que os profissionais lançam em **autoatendimento**, com governança e configuração padronizada. License Manager cuida de licenças, o Health mostra o estado dos serviços e o Artifact entrega relatórios de conformidade."
  },
  {
   "q": "Uma empresa financeira com uma solução de nuvem híbrida quer acompanhar as alterações feitas em seus recursos da AWS, tanto na nuvem quanto on-premises. Especificamente, eles querem saber quem fez o quê e quando. **Qual serviço da AWS atenderia melhor às suas necessidades?**",
   "o": [
    "AWS CloudTrail",
    "AWS Trusted Advisor",
    "AWS Artifact",
    "Amazon CloudWatch"
   ],
   "a": 0,
   "e": "O **AWS CloudTrail** registra **quem fez o quê e quando**: chamadas de API e ações na conta, inclusive em ambientes híbridos. CloudWatch monitora métricas, Trusted Advisor recomenda melhorias e Artifact entrega relatórios de conformidade."
  },
  {
   "q": "**Qual é a finalidade de uma zona de pouso da solução AWS Control Tower?**",
   "o": [
    "Ela filtra o tráfego de entrada e saída para instâncias da solução Amazon EC2 em uma nuvem privada virtual (VPC).",
    "Trata-se do contêiner corporativo que contém todas as unidades organizacionais (OUs), contas, usuários e recursos a que você deseja submeter à regulamentação de conformidade.",
    "Trata-se de uma seção logicamente isolada da nuvem AWS na qual é possível iniciar recursos da AWS em uma rede virtual que você define.",
    "Ela é uma subseção de uma nuvem privada virtual (VPC) na qual é possível isolar recursos e controlar o acesso."
   ],
   "a": 1,
   "e": "A **zona de pouso (landing zone)** do Control Tower é o **ambiente multicontas bem arquitetado**, o contêiner corporativo com as OUs, contas, usuários e recursos que você quer submeter a governança. As outras opções descrevem grupo de segurança, VPC e sub-rede."
  },
  {
   "q": "**Onde os clientes podem encontrar recursos sobre conformidade da AWS, por exemplo, informações sobre histórias de conformidade de clientes, respostas às principais questões de conformidade e uma lista de verificação de auditoria de segurança?**",
   "o": [
    "Console de Gerenciamento da AWS",
    "AWS Artifact",
    "Centro de conformidade para o cliente",
    "AWS Organizaitons"
   ],
   "a": 2,
   "e": "O **Centro de conformidade para o cliente (Customer Compliance Center)** reúne **histórias de clientes, respostas a perguntas comuns e checklist de auditoria de segurança**. O Artifact entrega os relatórios e contratos em si, e o console e o Organizations têm outras funções."
  }
 ],
 "m11": [
  {
   "q": "Uma grande empresa deseja encontrar soluções de software prontas para conformidade para garantir que elas atendam às regulamentações do setor. Ela está explorando os serviços da AWS para ajudar no processo e quer implementar a solução o mais rápido possível. **Qual opção é a MAIS adequada para essa empresa e seus requisitos?**",
   "o": [
    "Desenvolver soluções personalizadas internamente.",
    "Encontrar soluções prontas para conformidade na solução AWS Marketplace.",
    "Usar a solução AWS Shield para se proteger contra ataques distribuídos de negação de serviço (DDoS).",
    "Usar ferramentas de autossuporte, como a documentação da AWS."
   ],
   "a": 1,
   "e": "Para achar **soluções de software prontas para conformidade** rapidamente, use o **AWS Marketplace**, um catálogo de software de terceiros que você contrata e implanta. Desenvolver internamente é lento, o Shield protege contra DDoS e a documentação é autossuporte, não uma solução pronta."
  },
  {
   "q": "Você é chief technology officer de uma grande empresa com aplicações de missão crítica em execução na AWS. Sua organização exige o mais alto nível de suporte, inclusive tempos de resposta de 15 minutos ou menos quando os sistemas essenciais estão inativos. **Qual plano de AWS Support você deve escolher?**",
   "o": [
    "Suporte Basic",
    "Enterprise Support",
    "Developer Support",
    "Business Support"
   ],
   "a": 1,
   "e": "Tempo de resposta de **15 minutos ou menos** para sistemas críticos fora do ar é do **Enterprise Support**, o nível mais alto de suporte, com TAM designado. Basic e Developer não têm esse prazo, e o Business responde em 1 hora para sistemas de produção fora do ar."
  },
  {
   "q": "Uma empresa financeira global atualmente possui seus recursos de tecnologia da informação (TI) on-premises e está avaliando a nuvem AWS. A empresa está acostumada com despesas fixas de capital e quer entender como pagaria migrando para a nuvem AWS. **Quais opções MELHOR descrevem como os clientes pagam pela AWS? (Selecione TRÊS opções.)**",
   "o": [
    "Economia com um compromisso",
    "Economia com uso de despesas fixas",
    "Assinatura de contratos fixos",
    "Pagamento conforme o uso",
    "Pague menos usando mais",
    "Pagamento total antecipado"
   ],
   "a": [
    0,
    3,
    4
   ],
   "e": "A nuvem tem três formas principais de pagar: **pagamento conforme o uso** (sem contrato), **economia com um compromisso** (Savings Plans e Reservas) e **pague menos usando mais** (preço por volume). Despesas fixas, contratos fixos e pagamento total antecipado são o modelo on-premises."
  },
  {
   "q": "Você é o líder técnico de uma empresa de comércio eletrônico de médio porte e está avaliando várias opções de suporte para sua infraestrutura da AWS. Seus desafios atuais incluem a otimização do desempenho do banco de dados e o planejamento de resposta a incidentes. Você também está buscando consultoria técnica sobre as práticas recomendadas para segurança. **Pensando em outros planos de suporte que não os do AWS Support, qual opção é a MAIS INDICADA para obter consultoria sobre as práticas recomendadas de segurança e conduzir uma auditoria de segurança de seu ambiente da AWS?**",
   "o": [
    "AWS re:Post",
    "AWS Professional Services",
    "Equipe de confiança e segurança da AWS",
    "Suporte AWS Básico"
   ],
   "a": 1,
   "e": "O **AWS Professional Services** é uma equipe de especialistas que ajuda a atingir **resultados de negócio**, como otimizar o desempenho de bancos e planejar a resposta a incidentes. O re:Post é uma comunidade de perguntas e respostas, e Trust and Safety e o suporte Basic têm outras finalidades."
  },
  {
   "q": "Uma empresa de varejo on-line está interessada em avançar com a migração de uma aplicação, mas gostaria de estimar os custos antes de começar. **Qual ferramenta ou serviço ela pode usar para estimar o custo dos serviços e configurações específicos da AWS de que precisam?**",
   "o": [
    "A solução Calculadora de Preços da AWS é uma ferramenta baseada na web que a empresa pode usar para configurar estimativas de custo para suas necessidades comerciais exclusivas.",
    "Com a solução AWS Budgets, a empresa pode monitorar as métricas agregadas de utilização e cobertura.",
    "A solução AWS Organizations é um serviço que a empresa pode usar para gerenciar e administrar o ambiente de maneira centralizada à medida que cresce e expande seus recursos da AWS.",
    "A solução AWS Cost Explorer é uma ferramenta que a empresa pode usar para visualizar e analisar os custos e uso."
   ],
   "a": 0,
   "e": "A **Calculadora de Preços da AWS** (AWS Pricing Calculator) **estima custos** de serviços e configurações específicas **antes** de usá-los. O Budgets acompanha gastos e alerta, o Organizations gerencia contas e o Cost Explorer analisa custos que já ocorreram."
  },
  {
   "q": "Além dos planos de AWS Support e de outras opções de assistência técnica, a AWS também fornece acesso a recursos de autossuporte. **Quais opções os clientes da AWS têm disponíveis como recursos de autossuporte? (Selecione TRÊS opções.)**",
   "o": [
    "Arquitetos de soluções da AWS",
    "AWS Professional Services",
    "Blog da AWS",
    "Guias de SDK",
    "Centro de Confiança e Segurança da AWS",
    "Documentação da AWS, como guias do usuário para serviços da AWS"
   ],
   "a": [
    2,
    3,
    5
   ],
   "e": "**Autosuporte** são recursos que você consulta sozinho: **blog da AWS, guias do SDK e documentação**. Solutions Architects e Professional Services são pessoas que prestam suporte, e o Centro de Confiança e Segurança trata de abuso e segurança."
  },
  {
   "q": "**Qual opção MELHOR descreve um dos principais benefícios de ser um parceiro da AWS?**",
   "o": [
    "Hardware AWS dedicado",
    "Acesso exclusivo a todos os treinamentos e certificações da AWS",
    "Acesso antecipado a todos os serviços da AWS",
    "Benefícios do financiamento para parceiros da AWS"
   ],
   "a": 3,
   "e": "Um dos benefícios de ser **parceiro da AWS** é o **financiamento para parceiros** (programas que ajudam a desenvolver e vender soluções). Parceiros não recebem hardware dedicado, acesso exclusivo a todos os treinamentos nem acesso antecipado a todos os serviços."
  },
  {
   "q": "**Qual opção MELHOR descreve a função da Rede de Parceiros da AWS (APN)?**",
   "o": [
    "Fornecer suporte ao cliente para usuários da AWS",
    "Oferecer certificação para usuários da AWS",
    "Desenvolvimento de novos serviços e atributos da AWS",
    "Ajudar empresas a criar, comercializar e vender soluções baseadas na AWS"
   ],
   "a": 3,
   "e": "A **Rede de Parceiros da AWS (APN)** ajuda empresas a **criar, comercializar e vender** soluções baseadas na AWS. Ela não é o suporte ao cliente da AWS, não oferece certificação e não desenvolve serviços da AWS."
  },
  {
   "q": "Você faz parte de uma equipe que deseja monitorar e gerenciar os custos de várias contas da AWS em diferentes departamentos de sua organização. **Qual serviço da AWS você pode usar para gerenciar e consolidar com eficácia as informações de faturamento dessas contas?**",
   "o": [
    "AWS Budgets",
    "AWS Cost Explorer",
    "Painel do Gerenciamento de Faturamento e Custos da AWS",
    "AWS Organizations"
   ],
   "a": 3,
   "e": "O **AWS Organizations** oferece **faturamento consolidado**: reúne a cobrança de várias contas em uma só fatura, com visão por conta e possibilidade de descontos por volume."
  },
  {
   "q": "A empresa EdTech está pensando em migrar sua aplicação educacional para a nuvem. O diretor financeiro (CFO) da empresa deseja entender como os preços dos serviços da AWS são calculados e quais fatores vão aumentar seu custo. **Embora o preço varie com base em diversos fatores, quais das opções são os influenciadores fundamentais do custo com a AWS? (Selecione TRÊS opções.)**",
   "o": [
    "Suporte",
    "Armazenamento",
    "Transferência de dados de saída",
    "Computação",
    "Segurança",
    "Transferência de dados de entrada"
   ],
   "a": [
    1,
    2,
    3
   ],
   "e": "Os três fatores que mais pesam no custo são **computação** (horas ou segundos de uso), **armazenamento** (GB guardados) e **transferência de dados de saída**. A **entrada** de dados normalmente é gratuita, e suporte e segurança não são fatores fundamentais de preço dos serviços."
  }
 ],
 "m12": [
  {
   "q": "**Qual é a função principal da solução AWS Cloud Adoption Framework (AWS CAF)?**",
   "o": [
    "Ela migra bancos de dados e dados on-premises para a nuvem AWS.",
    "Ela fornece ferramentas para ajudar a acelerar a jornada de migração, organizar recursos e alinhar o gerenciamento durante a transição.",
    "Ela também é conhecida como os sete Rs ou as sete estratégias de migração.",
    "Ela atua como um hub centralizado para gerenciar a migração de uma empresa para a nuvem AWS."
   ],
   "a": 1,
   "e": "O **AWS CAF** é um framework com orientações e ferramentas para **acelerar a jornada de adoção da nuvem**, organizar recursos e alinhar o gerenciamento durante a transição. Migrar dados é função do DMS e do DataSync, e os sete Rs são as estratégias de migração, não o CAF."
  },
  {
   "q": "Uma empresa de cartão de crédito está migrando grandes quantidades de dados sensíveis de seu armazenamento on-premises para a nuvem AWS. Ela quer automatizar o processo e programar a migração fora dos horários de pico. Ela também tem a necessidade de verificar o progresso e os relatórios de tarefas. Ela não têm uma conexão privada dedicada entre o data center e a nuvem AWS. **Qual solução de migração on-line atenderia às suas necessidades?**",
   "o": [
    "Gateway privado virtual",
    "AWS DataSync",
    "AWS Transfer Family",
    "Dispositivos AWS Snowball Edge Storage Optimized"
   ],
   "a": 1,
   "e": "O **AWS DataSync** **automatiza e acelera** a transferência on-line de grandes volumes de dados, permite **agendar** a execução fora do horário de pico e oferece **relatórios e monitoramento** das tarefas. O Transfer Family é para transferências por SFTP/FTPS e o Snowball Edge é para transporte físico offline."
  },
  {
   "q": "**Quais são as sete estratégias de migração comumente usadas quando os clientes migram para a nuvem AWS?**",
   "o": [
    "Não são sete, são três (avaliar, mobilizar, migrar e modernizar)",
    "Negócios, pessoas, governança, plataforma, segurança, operações e TI",
    "Realocar, redefinir a hospedagem, redefinir a plataforma, refatorar, recomprar, reter e retirar",
    "Realocar, remediar, reatualizar, refatorar, requalificar, refazer, remover"
   ],
   "a": 2,
   "e": "Os **7 Rs** são: **realocar, redefinir a hospedagem (rehost), redefinir a plataforma (replatform), refatorar, recomprar, reter e retirar**. Avaliar, mobilizar e migrar/modernizar são as fases da migração, e as perspectivas de negócios, pessoas, governança, plataforma, segurança e operações são as do CAF."
  },
  {
   "q": "Uma empresa de engenharia está migrando grandes quantidades de arquivos de design de propriedade intelectual proprietários de seu data center on-premises para a nuvem AWS. Ela quer um serviço que tenha suporte totalmente gerenciado para transferências seguras de arquivos com vários protocolos diferentes, como Secure File Transfer Protocol (SFTP) e File Transfer Protocol Secure (FTPS) **Qual solução de migração on-line atenderia às suas necessidades?**",
   "o": [
    "AWS Transfer Family",
    "AWS Direct Connect",
    "AWS DataSync",
    "Dispositivos AWS Snowball Edge Storage Optimized"
   ],
   "a": 0,
   "e": "O **AWS Transfer Family** é um serviço **totalmente gerenciado** para transferir arquivos com segurança usando **vários protocolos** (SFTP, FTPS, FTP e AS2) direto para S3 ou EFS. O DataSync automatiza cópias de dados, o Direct Connect é um link de rede e o Snowball Edge é offline."
  },
  {
   "q": "Durante a próxima migração, o administrador do banco de dados gostaria de migrar do banco de dados atual para um banco de dados gerenciado pela AWS para descarregar parte da administração do banco de dados. Ele também gostaria de usar uma ferramenta para planejar, avaliar, converter e migrar o banco de dados. **Qual solução de migração atenderia MELHOR às suas necessidades?**",
   "o": [
    "AWS Schema Conversion Tool (AWS SCT)",
    "AWS Migration Hub",
    "AWS Database Migration Service (AWS DMS)",
    "Migration Evaluator"
   ],
   "a": 2,
   "e": "O **AWS DMS** migra bancos de dados para a AWS (inclusive para serviços gerenciados), com ferramentas para **avaliar, converter esquemas e migrar** os dados, mantendo a origem funcionando. O SCT é a ferramenta clássica de conversão de esquema, o Migration Hub acompanha migrações e o Migration Evaluator monta o caso de negócios."
  },
  {
   "q": "Uma empresa de mídia está na fase de migração e modernização de sua migração e quer um local centralizado para visualizar as tarefas de migração e progresso. **Qual serviço de migração atenderia MELHOR às suas necessidades?**",
   "o": [
    "AWS Application Migration Service",
    "Migration Evaluator",
    "AWS Application Discovery Service",
    "AWS Migration Hub"
   ],
   "a": 3,
   "e": "O **AWS Migration Hub** dá um **local centralizado** para acompanhar o **progresso e as tarefas** da migração, mesmo com várias ferramentas. O Application Migration Service realiza a migração dos servidores, o Evaluator cria o caso de negócios e o Discovery Service descobre os recursos locais."
  },
  {
   "q": "A equipe de migração quer garantir que a organização considere uma estratégia de gerenciamento de mudanças em toda a empresa para uma adoção bem-sucedida da nuvem. **Qual perspectiva da solução Cloud Adoption Framework (CAF) eles usariam?**",
   "o": [
    "Segurança",
    "Operações",
    "Pessoas",
    "Negócios"
   ],
   "a": 2,
   "e": "A perspectiva **Pessoas** do CAF cuida da **gestão de mudanças**, cultura, treinamento e adoção pela organização. Negócios alinha a nuvem à estratégia, Segurança protege os dados e Operações mantém os serviços funcionando."
  },
  {
   "q": "Uma agência ambiental está migrando as aplicações para a nuvem AWS. Durante a migração, ela também procura maneiras de modernizar e reduzir os custos de suas aplicações. **Qual serviço de migração atenderia MELHOR às suas necessidades?**",
   "o": [
    "AWS Application Migration Service",
    "AWS Migration Hub",
    "Migration Evaluator",
    "AWS Application Discovery Service"
   ],
   "a": 0,
   "e": "O **AWS Application Migration Service (MGN)** faz **lift-and-shift** de servidores para a AWS de forma automatizada e rápida, o que reduz custos e já permite modernizar depois. O Migration Hub só acompanha, o Evaluator faz o caso de negócios e o Discovery Service inventaria o ambiente."
  },
  {
   "q": "Uma empresa de varejo está apenas começando a migração para a nuvem AWS. Ela precisam de ajuda para criar um caso de negócios para garantir o financiamento do diretor financeiro (CFO) e stakeholders. **Qual serviço de migração atenderia MELHOR às suas necessidades?**",
   "o": [
    "AWS Application Discovery Service",
    "Migration Evaluator",
    "AWS Migration Hub",
    "AWS Application Migration Service"
   ],
   "a": 1,
   "e": "O **Migration Evaluator** analisa o ambiente atual e projeta os **custos na AWS**, montando o **caso de negócios** que convence o CFO e os stakeholders na fase de avaliação. O Discovery Service levanta o inventário, o Migration Hub acompanha e o Application Migration Service executa a migração."
  }
 ],
 "m13": [
  {
   "q": "Uma empresa de manufatura precisa de uma forma de monitorar os equipamentos de linha de montagem para detectar quaisquer problemas de desempenho. **Qual serviço da AWS pode ajudá-la a criar uma solução de monitoramento para o equipamento?**",
   "o": [
    "AWS Well-Architected Tool",
    "Amazon AppStream 2.0",
    "Amazon Connect",
    "AWS IoT Core"
   ],
   "a": 3,
   "e": "O **AWS IoT Core** conecta **dispositivos e sensores** à nuvem de forma segura, o que permite monitorar equipamentos industriais e detectar problemas. Well-Architected Tool revisa arquiteturas, AppStream 2.0 faz streaming de aplicativos e Amazon Connect é central de atendimento."
  },
  {
   "q": "Uma pequena startup de tecnologia precisa fornecer à sua força de trabalho remota acesso seguro ao ambiente de trabalho. Os profissionais devem ser capazes de realizar as mesmas tarefas como se estivessem em um computador físico do escritório. **Qual serviço da AWS eles podem usar para fornecer esse acesso remoto?**",
   "o": [
    "Amazon AppStream 2.0",
    "Amazon WorkSpaces",
    "Amazon Connect",
    "AWS AppSync"
   ],
   "a": 1,
   "e": "O **Amazon WorkSpaces** entrega **desktops virtuais completos** na nuvem, com a mesma experiência de um computador de escritório. O AppStream 2.0 faz streaming de **aplicativos** individuais, o Connect é central de atendimento e o AppSync é API GraphQL."
  },
  {
   "q": "Uma startup está hospedando um aplicativo web crítico em uma única instância da solução Amazon EC2 em uma Zona de Disponibilidade. Depois de uma breve interrupção, ela decide reavaliar sua arquitetura. **Que prática da solução AWS Well-Architected Framework poderia melhorar essa situação?**",
   "o": [
    "Aumentar a escala verticalmente da instância para lidar com mais tráfego (eficiência de desempenho).",
    "Implantar instâncias em várias Zonas de Disponibilidade para tolerância a falhas (confiabilidade).",
    "Aumentar a proteção do firewall da instância (segurança).",
    "Reduzir o uso de recursos para evitar o provisionamento excessivo (otimização de custos)."
   ],
   "a": 1,
   "e": "Uma instância única em uma AZ é um ponto único de falha. Implantar em **várias Zonas de Disponibilidade** aumenta a **confiabilidade** (pilar de Confiabilidade): se uma AZ cair, outra continua. Escalar verticalmente, reforçar o firewall e cortar recursos não resolvem a falha de disponibilidade."
  },
  {
   "q": "O proprietário de uma grande empresa de hardware quer automatizar e otimizar os e-mails de marketing da empresa para melhorar o engajamento do cliente. **Qual serviço da AWS funcionaria bem para esse caso de uso?**",
   "o": [
    "Amazon Simple Email Service (Amazon SES)",
    "AWS Amplify",
    "Amazon AppStream 2.0",
    "Amazon Connect"
   ],
   "a": 0,
   "e": "O **Amazon SES** envia e-mails de forma escalável e econômica, ideal para **marketing e e-mails transacionais**, com métricas de engajamento. O Amplify desenvolve apps, o AppStream 2.0 faz streaming de aplicativos e o Connect é central de atendimento."
  },
  {
   "q": "Uma empresa está usando um grande tipo de instância da solução Amazon EC2 para um site de pouco tráfego, e o monitoramento mostra que o uso da CPU raramente ultrapassa 10%. **O que seria um bom próximo passo?**",
   "o": [
    "Automatizar o scaling das instâncias do EC2 de acordo com o tráfego.",
    "Atualizar a instância da solução EC2 para melhorar a proteção dos dados.",
    "Diminuir o número de instâncias para economizar dinheiro.",
    "Dimensionar adequadamente a instância da solução EC2 para um tipo menor para corresponder a workload real."
   ],
   "a": 3,
   "e": "CPU abaixo de **10%** indica instância **superdimensionada**. O passo certo é fazer o **rightsizing**: trocar por um tipo menor que combine com a carga real e pague menos (pilar de otimização de custos). Auto Scaling não ajuda se há só uma instância ociosa, e reduzir o número de instâncias não resolve o tamanho."
  },
  {
   "q": "Um desenvolvedor está trabalhando em uma aplicação full-stack hospedada na AWS. Ele está interessado na simplificação do processo de desenvolvimento ao adicionar de forma rápida atributos, como autenticação e armazenamento, com o mínimo de gerenciamento de infraestrutura. **Qual serviço da AWS forneceria a melhor solução para as necessidades do desenvolvedor?**",
   "o": [
    "AWS AppSync",
    "AWS Amplify",
    "AWS CodePipeline",
    "AWS Well-Architected Tool"
   ],
   "a": 1,
   "e": "O **AWS Amplify** facilita criar apps full-stack: adiciona **autenticação, armazenamento, APIs e hospedagem** rapidamente, com pouca gestão de infraestrutura. O AppSync cria APIs GraphQL, o CodePipeline automatiza entrega contínua e o Well-Architected Tool revisa arquiteturas."
  }
 ]
};
 Object.keys(Q).forEach(id => { const m = NQ.mod(id); if (m) m.quiz = Q[id]; });
})();
