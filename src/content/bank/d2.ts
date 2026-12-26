// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { QBuilder } from './builder';

/** Banco, domínio 2. A primeira alternativa é a correta; o site embaralha. */
export function declararD2(Q: QBuilder): void {
  Q(
    2,
    'Responsabilidade compartilhada',
    'No modelo de responsabilidade compartilhada, quem é responsável pela segurança FÍSICA dos data centers?',
    'A AWS, que protege as instalações físicas e o hardware',
    [
      'O cliente, que contrata a segurança física de cada data center',
      'A AWS e o cliente, dividindo o custo da segurança física',
      'O provedor de internet que conecta o cliente à AWS',
    ],
    'A AWS cuida da segurança **da** nuvem: instalações físicas, hardware, rede e virtualização.',
  );
  Q(
    2,
    'Responsabilidade compartilhada',
    'Qual item é responsabilidade do CLIENTE no modelo de responsabilidade compartilhada?',
    'Configurar as regras do grupo de segurança de uma instância EC2',
    [
      'Substituir discos com defeito nos servidores dos data centers',
      'Controlar o acesso físico às salas onde ficam os servidores',
      'Manter o hipervisor que roda as instâncias EC2 do cliente',
    ],
    'O cliente cuida da segurança **na** nuvem: configuração de rede, sistema operacional, dados e acesso.',
  );
  Q(
    2,
    'Responsabilidade compartilhada',
    'Em uma instância EC2, quem aplica os patches do sistema operacional convidado?',
    'O cliente, que administra o sistema operacional da instância',
    [
      'A AWS, que aplica os patches automaticamente em todas as instâncias',
      'O fabricante do processador, por meio de atualizações de firmware',
      'O provedor de DNS, sempre que o domínio é atualizado',
    ],
    'No EC2 (IaaS) o **cliente** administra sistema operacional, patches e aplicações.',
  );
  Q(
    2,
    'Responsabilidade compartilhada',
    'No Amazon RDS, quem aplica patches no software do mecanismo de banco de dados e no sistema operacional da instância?',
    'A AWS, porque o RDS é um serviço gerenciado',
    [
      'O cliente, que precisa aplicar cada patch manualmente na instância',
      'O cliente, abrindo um chamado no AWS Support a cada atualização',
      'Ninguém, pois bancos de dados gerenciados não precisam de patches',
    ],
    'O RDS é **gerenciado**: a AWS cuida do sistema operacional e dos patches do mecanismo. O cliente cuida dos dados, do acesso e da configuração.',
  );
  Q(
    2,
    'Responsabilidade compartilhada',
    'Qual item é responsabilidade da AWS e NÃO do cliente?',
    'Proteger o hardware e o software que executam os serviços de infraestrutura',
    [
      'Criptografar os dados que o cliente armazena em seus buckets e bancos',
      'Gerenciar os usuários, grupos e permissões do IAM da conta do cliente',
      'Configurar o firewall do sistema operacional das instâncias do cliente',
    ],
    'A AWS protege a infraestrutura que executa os serviços. Dados, IAM e configuração ficam com o cliente.',
  );
  Q(
    2,
    'Responsabilidade compartilhada',
    'Quais são responsabilidades do cliente? (Selecione DUAS.)',
    [
      'Gerenciar os dados armazenados no Amazon S3',
      'Configurar as permissões de acesso dos usuários',
    ],
    [
      'Manter a energia e o resfriamento dos data centers',
      'Substituir o hardware de rede usado pela AWS',
    ],
    'Dados e permissões são sempre do cliente. Energia e hardware de rede pertencem à AWS.',
  );
  Q(
    2,
    'Responsabilidade compartilhada',
    'Qual conceito descreve controles que a AWS e o cliente compartilham, como treinamento e gestão de patches?',
    'Controles compartilhados, aplicados pelos dois lados',
    [
      'Controles herdados, que o cliente recebe da AWS',
      'Controles específicos do cliente, definidos só por ele',
      'Controles de borda, aplicados nos locais de borda',
    ],
    'Nos **controles compartilhados**, cada parte cumpre sua responsabilidade em seu contexto. Nos **herdados**, o cliente herda da AWS, como a segurança física.',
  );
  Q(
    2,
    'IAM',
    'Qual é a prática recomendada para a conta root da AWS?',
    'Ativar MFA e evitar usá-la no dia a dia',
    [
      'Compartilhar as credenciais com toda a equipe de administração',
      'Criar chaves de acesso root e usá-las nos scripts de automação',
      'Usá-la para todas as tarefas administrativas da conta',
    ],
    'A conta **root** tem acesso total. Proteja com MFA e use usuários ou funções do IAM para o trabalho diário.',
  );
  Q(
    2,
    'IAM',
    'Qual princípio de segurança diz para conceder apenas as permissões necessárias para uma tarefa?',
    'Privilégio mínimo',
    ['Defesa em profundidade', 'Separação de funções', 'Segurança por obscuridade'],
    'O **privilégio mínimo** reduz o estrago caso uma credencial seja comprometida.',
  );
  Q(
    2,
    'IAM',
    'O que é uma função (role) do IAM?',
    'Uma identidade com permissões que pode ser assumida temporariamente',
    [
      'Um usuário com senha permanente e chaves de acesso fixas',
      'Um grupo que contém apenas usuários humanos',
      'Uma política que nega todo o acesso a uma conta',
    ],
    'Uma **role** entrega credenciais temporárias a pessoas, serviços ou aplicações, sem chaves de longo prazo.',
  );
  Q(
    2,
    'IAM',
    'Uma aplicação em uma instância EC2 precisa acessar um bucket do S3. Qual é a MELHOR forma de conceder esse acesso?',
    'Anexar uma função do IAM à instância',
    [
      'Gravar as chaves de acesso do usuário root no código da aplicação',
      'Criar um usuário IAM e deixar a senha salva no servidor',
      'Tornar o bucket público para que a instância consiga ler',
    ],
    'Uma **role na instância** fornece credenciais temporárias e rotacionadas automaticamente. Nunca embuta chaves no código.',
  );
  Q(
    2,
    'IAM',
    'Qual recurso do IAM agrupa usuários para aplicar as mesmas permissões a todos?',
    'Grupos do IAM',
    ['Funções do IAM', 'Chaves de acesso', 'Tags de recurso'],
    'Um **grupo** facilita gerenciar permissões de vários usuários de uma vez.',
  );
  Q(
    2,
    'IAM',
    'Qual documento define permissões no IAM?',
    'Uma política (policy) em formato JSON',
    [
      'Um certificado SSL emitido pelo ACM',
      'Um relatório de conformidade do AWS Artifact',
      'Um arquivo CSV com a lista de usuários',
    ],
    'As **políticas** em JSON dizem quem pode (ou não) executar quais ações em quais recursos.',
  );
  Q(
    2,
    'IAM',
    'Qual afirmação sobre o IAM é verdadeira?',
    'O IAM é um recurso global e não tem custo adicional',
    [
      'O IAM é cobrado por usuário, a cada hora de uso',
      'O IAM funciona apenas dentro de uma única Região',
      'O IAM exige uma licença específica para cada conta',
    ],
    'O **IAM** é global e gratuito. Você paga pelos recursos que cria com ele, não pelo serviço.',
  );
  Q(
    2,
    'IAM',
    'Qual recurso adiciona uma segunda camada de proteção além de usuário e senha?',
    'Autenticação multifator (MFA)',
    [
      'Política de bucket do S3',
      'Grupo de segurança da instância',
      'Lista de controle de acesso (ACL)',
    ],
    'O **MFA** exige algo que você sabe (senha) e algo que você tem (dispositivo ou chave).',
  );
  Q(
    2,
    'IAM',
    'Qual serviço centraliza o acesso de funcionários a várias contas AWS e aplicações usando o diretório corporativo?',
    'AWS IAM Identity Center',
    ['Amazon Cognito', 'AWS Shield', 'Amazon Inspector'],
    'O **IAM Identity Center** dá login único (SSO) para contas do Organizations e aplicações. O Cognito cuida dos usuários dos seus aplicativos.',
  );
  Q(
    2,
    'IAM',
    'Qual serviço adiciona cadastro, login e controle de acesso aos usuários finais de um aplicativo web ou móvel?',
    'Amazon Cognito',
    ['AWS IAM Identity Center', 'AWS Organizations', 'AWS Config'],
    'O **Cognito** gerencia identidades dos clientes do seu app, inclusive login social e MFA.',
  );
  Q(
    2,
    'IAM',
    'Qual é o risco de manter chaves de acesso de longo prazo no código-fonte?',
    'Elas podem vazar em repositórios e conceder acesso indevido',
    [
      'Elas expiram a cada hora e fazem a aplicação parar de funcionar',
      'Elas aumentam automaticamente o custo da conta a cada uso',
      'Elas impedem que a conta use funções do IAM no futuro',
    ],
    'Credenciais expostas em repositórios são uma causa comum de incidentes. Prefira **roles** e credenciais temporárias.',
  );
  Q(
    2,
    'Organizations',
    'Qual serviço permite gerenciar várias contas AWS e aplicar políticas centralizadas?',
    'AWS Organizations',
    ['AWS IAM Identity Center', 'AWS Config', 'AWS Service Catalog'],
    'O **Organizations** agrupa contas em unidades organizacionais, centraliza faturamento e aplica SCPs.',
  );
  Q(
    2,
    'Organizations',
    'O que é uma política de controle de serviço (SCP)?',
    'Um limite de permissões que se aplica às contas de uma organização',
    [
      'Uma política que concede acesso a um bucket específico do S3',
      'Uma regra de firewall aplicada a todas as sub-redes',
      'Um relatório mensal de custos separado por conta',
    ],
    'As **SCPs** definem o máximo de permissões possível nas contas-membro, mas não concedem acesso por si só.',
  );
  Q(
    2,
    'Organizations',
    'Qual benefício o faturamento consolidado do AWS Organizations oferece?',
    'Uma única fatura e descontos por volume somando o uso das contas',
    [
      'Isenção total de impostos sobre todos os serviços usados nas contas',
      'Acesso gratuito ao plano de suporte Enterprise para todas as contas',
      'Eliminação do custo de transferência de dados entre as contas',
    ],
    'O **faturamento consolidado** soma o uso e pode destravar descontos por volume e compartilhar desconto de reservas.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Qual serviço detecta ameaças analisando logs de VPC, DNS e CloudTrail com aprendizado de máquina?',
    'Amazon GuardDuty',
    ['Amazon Inspector', 'Amazon Macie', 'AWS Config'],
    'O **GuardDuty** monitora continuamente a conta e as cargas de trabalho em busca de atividade maliciosa ou incomum.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Qual serviço faz varreduras automáticas de vulnerabilidades em instâncias EC2, imagens de contêiner e funções Lambda?',
    'Amazon Inspector',
    ['Amazon GuardDuty', 'Amazon Macie', 'AWS Config'],
    'O **Inspector** procura vulnerabilidades de software e exposição de rede nas cargas de trabalho.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Qual serviço descobre e protege dados sensíveis, como informações pessoais, armazenados no Amazon S3?',
    'Amazon Macie',
    ['Amazon Inspector', 'AWS KMS', 'Amazon GuardDuty'],
    'O **Macie** usa aprendizado de máquina para encontrar dados sensíveis e avisar sobre buckets expostos.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Qual serviço protege contra ataques de negação de serviço distribuída (DDoS)?',
    'AWS Shield',
    ['AWS WAF', 'AWS Firewall Manager', 'Amazon GuardDuty'],
    'O **Shield** protege contra DDoS. O Shield Standard é gratuito e automático. O Advanced oferece proteção extra e suporte especializado.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Qual serviço filtra requisições HTTP maliciosas, como injeção de SQL e XSS, em aplicações web?',
    'AWS WAF',
    ['AWS Shield Standard', 'Amazon Inspector', 'Amazon GuardDuty'],
    'O **WAF** inspeciona requisições na camada 7 e bloqueia padrões maliciosos por meio de regras.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Qual serviço ajuda a investigar a causa raiz de um achado de segurança, correlacionando logs e atividades?',
    'Amazon Detective',
    ['Amazon GuardDuty', 'Amazon Inspector', 'AWS CloudTrail'],
    'O **Detective** monta uma visão ligada entre recursos e eventos para investigar incidentes.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Qual serviço reúne alertas de segurança de vários serviços da AWS e produtos de terceiros em um único painel?',
    'AWS Security Hub',
    ['Amazon GuardDuty', 'AWS Config', 'AWS Artifact'],
    'O **Security Hub** centraliza achados e verifica conformidade com padrões de segurança.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Qual serviço protege a rede de uma VPC com regras de entrada e saída, inclusive inspeção de pacotes, em toda a VPC?',
    'AWS Network Firewall',
    ['AWS WAF', 'AWS Shield Standard', 'AWS Firewall Manager'],
    'O **Network Firewall** é um firewall gerenciado para a VPC, com regras com estado e filtragem de tráfego.',
  );
  Q(
    2,
    'Criptografia',
    'Qual serviço cria e controla as chaves de criptografia usadas para proteger dados?',
    'AWS Key Management Service (AWS KMS)',
    ['AWS Secrets Manager', 'AWS Certificate Manager', 'AWS IAM Identity Center'],
    'O **KMS** gerencia chaves e se integra a S3, EBS, RDS e a muitos outros serviços.',
  );
  Q(
    2,
    'Criptografia',
    'Qual é a diferença entre criptografia em repouso e em trânsito?',
    'Em repouso protege dados armazenados. Em trânsito protege dados enquanto se movem pela rede',
    [
      'Em repouso protege dados na rede. Em trânsito protege dados no disco',
      'Ambas protegem apenas o tráfego de rede',
      'Ambas protegem apenas os dados em memória',
    ],
    'Em repouso: discos e buckets (KMS). Em trânsito: TLS/HTTPS entre cliente e servidor.',
  );
  Q(
    2,
    'Criptografia',
    'Qual serviço armazena e rotaciona senhas de banco de dados e chaves de API, evitando deixá-las no código?',
    'AWS Secrets Manager',
    ['AWS Key Management Service (AWS KMS)', 'AWS Certificate Manager', 'AWS CloudHSM'],
    'O **Secrets Manager** guarda segredos e pode rotacioná-los automaticamente.',
  );
  Q(
    2,
    'Criptografia',
    'Qual serviço emite e gerencia certificados SSL/TLS para uso com serviços da AWS?',
    'AWS Certificate Manager (ACM)',
    ['AWS Key Management Service (AWS KMS)', 'AWS Secrets Manager', 'AWS IAM Identity Center'],
    'O **ACM** provisiona e renova certificados públicos, integrando-se ao CloudFront e ao Elastic Load Balancing.',
  );
  Q(
    2,
    'Criptografia',
    'Qual serviço oferece módulos de segurança de hardware (HSM) dedicados, controlados exclusivamente pelo cliente?',
    'AWS CloudHSM',
    [
      'AWS KMS, com HSMs compartilhados entre clientes',
      'AWS Secrets Manager',
      'AWS Certificate Manager',
    ],
    'O **CloudHSM** dá ao cliente um HSM dedicado e conforme com padrões exigentes de controle de chaves.',
  );
  Q(
    2,
    'Auditoria e conformidade',
    'Qual serviço registra as chamadas de API feitas na conta, mostrando quem fez o quê e quando?',
    'AWS CloudTrail',
    ['Amazon CloudWatch', 'AWS Config', 'AWS X-Ray'],
    'O **CloudTrail** audita ações de usuários, funções e serviços. O CloudWatch monitora métricas e logs de desempenho.',
  );
  Q(
    2,
    'Auditoria e conformidade',
    'Qual serviço avalia continuamente se as configurações dos recursos estão em conformidade com regras definidas?',
    'AWS Config',
    ['AWS CloudTrail', 'Amazon Inspector', 'Amazon CloudWatch'],
    'O **Config** registra o histórico de configuração dos recursos e avalia regras de conformidade.',
  );
  Q(
    2,
    'Auditoria e conformidade',
    'Onde um cliente baixa relatórios de conformidade e certificações da AWS sob demanda, como SOC e ISO?',
    'AWS Artifact',
    ['AWS Config', 'AWS Audit Manager', 'AWS Trusted Advisor'],
    'O **Artifact** é o portal de relatórios de conformidade e de acordos, útil em auditorias.',
  );
  Q(
    2,
    'Auditoria e conformidade',
    'Qual serviço ajuda a coletar evidências de forma contínua para auditorias de conformidade?',
    'AWS Audit Manager',
    ['AWS Artifact', 'AWS Config', 'Amazon Inspector'],
    'O **Audit Manager** automatiza a coleta de evidências para frameworks de conformidade.',
  );
  Q(
    2,
    'Auditoria e conformidade',
    'Quem é responsável por garantir que a sua carga de trabalho cumpra as leis do seu país?',
    'O cliente, que decide como usar a nuvem para cumprir a lei',
    [
      'A AWS, que garante a conformidade legal de qualquer carga de trabalho',
      'O provedor de internet que conecta a empresa à AWS',
      'O governo local, que ajusta as configurações automaticamente',
    ],
    'A AWS fornece conformidade da infraestrutura. Cumprir a lei com os **seus** dados e aplicações é responsabilidade do cliente.',
  );
  Q(
    2,
    'Auditoria e conformidade',
    'Qual serviço oferece avisos sobre eventos da AWS que podem afetar seus recursos e a saúde da conta?',
    'AWS Health Dashboard',
    ['AWS Trusted Advisor', 'Amazon GuardDuty', 'AWS CloudTrail'],
    'O **Health Dashboard** mostra a situação dos serviços e eventos específicos que afetam a sua conta.',
  );
  Q(
    2,
    'Rede e segurança',
    'Qual é a diferença entre grupo de segurança e Network ACL?',
    'O grupo de segurança atua na instância e é stateful. A NACL atua na sub-rede e é stateless',
    [
      'O grupo de segurança atua na sub-rede e é stateless. A NACL atua na instância e é stateful',
      'Ambos atuam em nível de Região e avaliam apenas o tráfego de entrada',
      'Ambos permitem regras de negação explícita e avaliam as regras em ordem',
    ],
    'O **SG** só tem regras de permissão e lembra a conexão (stateful). A **NACL** avalia entrada e saída separadamente (stateless) e aceita Deny.',
  );
  Q(
    2,
    'Rede e segurança',
    'Qual recurso bloqueia um endereço IP específico em uma sub-rede?',
    'Network ACL com regra de negação',
    [
      'Grupo de segurança com regra de negação explícita',
      'Política de bucket do S3 aplicada à sub-rede',
      'Perfil de instância do IAM associado à sub-rede',
    ],
    'Somente a **NACL** aceita regras de negação. Grupos de segurança só permitem.',
  );
  Q(
    2,
    'Rede e segurança',
    'Como uma instância em sub-rede privada pode baixar atualizações da internet sem receber conexões de fora?',
    'Por um NAT Gateway em uma sub-rede pública',
    [
      'Por um Internet Gateway ligado direto à instância',
      'Por um endereço IP público fixo na sub-rede privada',
      'Por uma regra de entrada aberta para 0.0.0.0/0',
    ],
    'O **NAT Gateway** permite saída para a internet sem aceitar conexões iniciadas de fora.',
  );
  Q(
    2,
    'Rede e segurança',
    'Qual é a MELHOR forma de permitir que um banco de dados aceite conexões somente das instâncias da aplicação?',
    'Regra no grupo de segurança que referencia o grupo de segurança da aplicação',
    [
      'Abrir a porta do banco de dados para toda a internet, em qualquer origem',
      'Liberar o endereço IP público de cada instância da aplicação, um por um',
      'Desativar o grupo de segurança do banco para simplificar o acesso',
    ],
    'Referenciar outro **grupo de segurança** libera só o tráfego dessas instâncias, mesmo quando os IPs mudam.',
  );
  Q(
    2,
    'Rede e segurança',
    'Qual recurso protege uma conexão entre uma rede local e a AWS usando criptografia pela internet?',
    'AWS Site-to-Site VPN',
    ['AWS Direct Connect', 'AWS PrivateLink', 'AWS Transit Gateway'],
    'A **VPN** cria túneis criptografados pela internet. O Direct Connect é uma conexão dedicada e privada.',
  );
  Q(
    2,
    'Boas práticas',
    'Qual prática protege contas de usuários que trabalham no console com acesso privilegiado?',
    'Exigir MFA e conceder privilégio mínimo',
    [
      'Dar a todos a política AdministratorAccess para evitar bloqueios',
      'Compartilhar uma única senha por equipe para facilitar a gestão',
      'Desativar o registro de atividades para reduzir custos',
    ],
    'Combinar **MFA** com permissões mínimas reduz bastante o risco.',
  );
  Q(
    2,
    'Boas práticas',
    'Quais são boas práticas de segurança na AWS? (Selecione DUAS.)',
    ['Ativar o CloudTrail em todas as Regiões', 'Alternar credenciais periodicamente'],
    [
      'Compartilhar chaves de acesso entre colegas de equipe',
      'Usar a conta root nas tarefas rotineiras de administração',
    ],
    'Auditar a atividade e rotacionar credenciais são práticas básicas. Compartilhar chaves e usar o root são riscos.',
  );
  Q(
    2,
    'Boas práticas',
    'Qual serviço ajuda a verificar se há buckets do S3 com acesso público, chaves de acesso expostas e MFA ausente na conta root?',
    'AWS Trusted Advisor',
    ['AWS Artifact', 'Amazon Cognito', 'AWS Health Dashboard'],
    'As verificações de **segurança** do Trusted Advisor sinalizam esses riscos comuns.',
  );
  Q(
    2,
    'Boas práticas',
    'Para dificultar a exclusão acidental de objetos no S3, qual recurso adiciona uma camada extra?',
    'Versionamento e MFA Delete no bucket',
    [
      'Desativar a criptografia do bucket',
      'Remover os logs de acesso do bucket',
      'Mover os objetos para a classe S3 Glacier Deep Archive',
    ],
    'O **versionamento** guarda versões anteriores, e o **MFA Delete** exige um segundo fator para excluir.',
  );
  Q(
    2,
    'Boas práticas',
    'Qual ação deve ser tomada primeiro ao suspeitar que a chave de acesso de um usuário IAM foi exposta?',
    'Desativar ou excluir a chave e criar uma nova',
    [
      'Aguardar até que a chave expire sozinha, sem nenhuma ação',
      'Enviar a chave ao suporte por e-mail para verificação',
      'Excluir o usuário root da conta para encerrar o risco',
    ],
    'Invalide a credencial exposta imediatamente. Depois, investigue o uso no CloudTrail.',
  );
  Q(
    2,
    'Suporte à segurança',
    'Qual serviço fornece uma equipe de resposta a ataques DDoS durante incidentes, no nível avançado de proteção?',
    'AWS Shield Advanced',
    ['AWS Shield Standard', 'AWS WAF', 'AWS Firewall Manager'],
    'O **Shield Advanced** inclui acesso à equipe de resposta a DDoS e proteção de custos contra picos causados por ataques.',
  );
  Q(
    2,
    'Suporte à segurança',
    'Qual serviço da AWS ajuda a autenticar usuários com um diretório Microsoft Active Directory gerenciado?',
    'AWS Directory Service',
    ['Amazon Cognito', 'AWS Organizations', 'AWS KMS'],
    'O **Directory Service** oferece o Microsoft AD gerenciado na AWS e integra diretórios existentes.',
  );
  Q(
    2,
    'Suporte à segurança',
    'Qual serviço gerencia regras de firewall de forma centralizada entre contas e recursos, como WAF e grupos de segurança?',
    'AWS Firewall Manager',
    ['AWS Organizations', 'AWS Config', 'Amazon GuardDuty'],
    'O **Firewall Manager** aplica e monitora regras de segurança em todas as contas do Organizations.',
  );
  Q(
    2,
    'Auditoria e conformidade',
    'Uma empresa precisa mostrar aos auditores que a infraestrutura da AWS segue normas como SOC e ISO. Qual opção exige o MENOR esforço operacional?',
    'Baixar os relatórios de conformidade da AWS no AWS Artifact',
    [
      'Contratar uma auditoria própria dos data centers da AWS',
      'Executar o Amazon Inspector nas instâncias EC2 e exportar o resultado',
      'Habilitar o AWS CloudTrail e entregar os logs de API aos auditores',
    ],
    'O **Artifact** entrega relatórios prontos sobre a conformidade da infraestrutura da AWS.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Quais serviços ajudam a proteger uma aplicação web contra ataques de rede e de aplicação? (Selecione DUAS.)',
    ['AWS WAF', 'AWS Shield'],
    ['AWS Artifact', 'Amazon Cognito', 'AWS Directory Service'],
    'O **WAF** filtra requisições maliciosas (camada 7) e o **Shield** protege contra DDoS.',
  );
  Q(
    2,
    'IAM',
    'Uma função AWS Lambda precisa ler itens de uma tabela do DynamoDB, seguindo o princípio do privilégio mínimo. O que fazer?',
    'Criar uma função de execução com permissão somente de leitura nessa tabela',
    [
      'Anexar a política AdministratorAccess à função de execução',
      'Gravar as chaves de um usuário IAM nas variáveis de ambiente da função',
      'Tornar a tabela do DynamoDB pública para leitura',
    ],
    'A **função de execução** dá credenciais temporárias e a política deve liberar só o necessário.',
  );
  Q(
    2,
    'Organizations',
    'Uma empresa quer impedir que qualquer conta da organização desative o AWS CloudTrail. Qual recurso resolve isso?',
    'Uma SCP que nega a ação de desativar o CloudTrail',
    [
      'Uma política de grupo do IAM criada manualmente em cada conta',
      'Um grupo de segurança que bloqueia a porta usada pelo CloudTrail',
      'Uma regra do AWS Config que remove os logs antigos',
    ],
    'As **SCPs** definem limites que valem para todas as contas-membro, até para os administradores delas.',
  );
  Q(
    2,
    'Proteção contra ameaças',
    'Qual é a diferença entre o Amazon GuardDuty e o Amazon Inspector?',
    'O GuardDuty detecta atividade suspeita na conta. O Inspector procura vulnerabilidades e exposição de rede nas cargas de trabalho',
    [
      'O GuardDuty procura vulnerabilidades em imagens. O Inspector detecta atividade maliciosa na rede',
      'Ambos servem para criptografar dados em repouso com chaves do cliente',
      'O GuardDuty é um serviço de DNS e o Inspector é um serviço de backup',
    ],
    'O **GuardDuty** detecta **ameaças**. O **Inspector** encontra **vulnerabilidades**.',
  );
  Q(
    2,
    'Boas práticas',
    'Quais ações reduzem o risco de uso indevido de credenciais? (Selecione DUAS.)',
    ['Usar funções do IAM com credenciais temporárias', 'Ativar MFA para usuários privilegiados'],
    [
      'Guardar chaves de acesso em um repositório privado de código',
      'Compartilhar um usuário IAM entre vários administradores',
      'Aumentar o prazo de validade das senhas',
    ],
    '**Roles** evitam chaves de longo prazo e o **MFA** protege contas privilegiadas.',
  );
}
