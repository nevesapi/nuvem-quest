// Gerado a partir de legacy/data por scripts/gerar-conteudo.mjs. Não edite o texto à mão.
import type { QBuilder } from './builder';

/** Banco, domínio 4. A primeira alternativa é a correta; o site embaralha. */
export function declararD4(Q: QBuilder): void {
  Q(
    4,
    'Modelos de preço',
    'Quais são os três princípios básicos de preço da AWS?',
    'Pague pelo que usar, pague menos ao reservar e pague menos ao usar mais',
    [
      'Pague adiantado todo o contrato, pague uma taxa fixa mensal e pague por usuário cadastrado',
      'Pague por Região, pague por conta e pague por serviço contratado',
      'Pague pelo contrato anual, pague pela licença do software e pague pelo suporte',
    ],
    'O uso sob demanda, as **reservas** (Savings Plans e Reservadas) e os **descontos por volume** compõem a lógica de preço da AWS.',
  );
  Q(
    4,
    'Modelos de preço',
    'Qual transferência de dados normalmente NÃO gera cobrança na AWS?',
    'Dados entrando na AWS vindos da internet',
    [
      'Dados saindo da AWS para a internet, em qualquer volume',
      'Dados copiados entre duas Regiões diferentes da AWS',
      'Dados servidos pelo CloudFront acima da cota gratuita mensal',
    ],
    'A transferência **de entrada** (inbound) geralmente é gratuita. A de **saída** para a internet e entre Regiões costuma ser cobrada.',
  );
  Q(
    4,
    'Modelos de preço',
    'Qual transferência de dados costuma ter custo na AWS?',
    'Dados saindo da AWS para a internet',
    [
      'Dados entrando na AWS vindos da internet pública',
      'Dados trocados entre serviços dentro de uma mesma instância',
      'Dados enviados do EC2 para o S3 na mesma Região',
    ],
    'O tráfego de **saída para a internet** é cobrado. Entrada e, em geral, transferências dentro da mesma Região entre certos serviços não têm custo.',
  );
  Q(
    4,
    'Modelos de preço',
    'Qual é uma forma de reduzir custos de computação em cargas estáveis?',
    'Comprometer-se com Savings Plans ou instâncias reservadas',
    [
      'Manter todas as instâncias sempre sob demanda, sem compromisso',
      'Aumentar o tamanho das instâncias para o maior disponível',
      'Desativar o monitoramento para evitar cobranças extras',
    ],
    'O compromisso de 1 ou 3 anos dá **descontos significativos** em cargas previsíveis.',
  );
  Q(
    4,
    'Modelos de preço',
    'O que diferencia Savings Plans de instâncias reservadas (RIs)?',
    'Savings Plans (de computação) se comprometem com um gasto por hora e são mais flexíveis quanto a família e Região',
    [
      'Savings Plans exigem pagar tudo adiantado em qualquer caso, sem alternativas',
      'Savings Plans servem apenas para o armazenamento do S3 e do EBS',
      'Savings Plans substituem o faturamento consolidado do Organizations',
    ],
    'Nos **Savings Plans** você se compromete com um valor por hora (US$/h), com flexibilidade de uso. As RIs são amarradas a atributos específicos da instância.',
  );
  Q(
    4,
    'Modelos de preço',
    'Qual opção de pagamento de uma reserva oferece o MAIOR desconto?',
    'Pagamento total adiantado (All Upfront)',
    [
      'Sem pagamento adiantado (No Upfront)',
      'Pagamento parcial adiantado (Partial Upfront)',
      'Sob demanda, sem nenhum compromisso de prazo',
    ],
    'Quanto mais você paga **adiantado**, maior o desconto. All Upfront > Partial Upfront > No Upfront.',
  );
  Q(
    4,
    'Modelos de preço',
    'Uma empresa usa muito o Amazon S3. Como o preço por GB tende a se comportar à medida que o volume cresce?',
    'Diminui em faixas, com preços menores para volumes maiores',
    [
      'Aumenta a cada terabyte adicional armazenado',
      'Permanece o mesmo, independentemente do volume',
      'Fica gratuito depois do primeiro terabyte armazenado',
    ],
    'O **desconto por volume** em faixas é um dos princípios de preço da AWS.',
  );
  Q(
    4,
    'Ferramentas de custo',
    'Qual ferramenta mostra e analisa os custos e o uso da conta ao longo do tempo, com gráficos?',
    'AWS Cost Explorer',
    ['AWS Pricing Calculator', 'AWS Budgets', 'AWS Trusted Advisor'],
    'O **Cost Explorer** visualiza gastos passados e faz previsões. O **Pricing Calculator** estima o custo antes de implantar.',
  );
  Q(
    4,
    'Ferramentas de custo',
    'Qual ferramenta permite estimar o custo mensal de uma arquitetura antes de implantá-la?',
    'AWS Pricing Calculator',
    ['AWS Cost Explorer', 'AWS Budgets', 'AWS CloudTrail'],
    'O **Pricing Calculator** serve para planejar e comparar cenários antes do gasto.',
  );
  Q(
    4,
    'Ferramentas de custo',
    'Qual serviço envia alertas quando o custo real ou previsto ultrapassa um limite definido?',
    'AWS Budgets',
    ['AWS Cost Explorer', 'AWS Pricing Calculator', 'AWS Cost and Usage Report'],
    'O **Budgets** define orçamentos e dispara alertas por e-mail ou SNS ao se aproximar do limite.',
  );
  Q(
    4,
    'Ferramentas de custo',
    'Qual recurso fornece os dados de custo e uso mais detalhados, entregues em um bucket do S3?',
    'AWS Cost and Usage Report (CUR)',
    [
      'AWS Budgets, que avisa quando o gasto passa do limite',
      'AWS Trusted Advisor, que recomenda boas práticas',
      'AWS Health Dashboard, que mostra eventos da conta',
    ],
    'O **CUR** é o relatório mais granular, ideal para análises personalizadas no Athena ou QuickSight.',
  );
  Q(
    4,
    'Ferramentas de custo',
    'Para que servem as tags de alocação de custos?',
    'Para identificar recursos e dividir os gastos por projeto, equipe ou departamento',
    [
      'Para criptografar os recursos em repouso de forma automática',
      'Para aumentar o desempenho das instâncias que recebem a tag certa',
      'Para limitar o tráfego de rede entre as sub-redes de uma VPC',
    ],
    'Com **tags** ativadas como tags de alocação, os relatórios mostram quanto cada centro de custo gasta.',
  );
  Q(
    4,
    'Ferramentas de custo',
    'Qual serviço da AWS recomenda o tamanho ideal das instâncias com base no uso observado?',
    'AWS Compute Optimizer',
    ['AWS Pricing Calculator', 'AWS Budgets', 'AWS Health Dashboard'],
    'O **Compute Optimizer** analisa métricas e sugere tamanhos mais adequados, reduzindo custo.',
  );
  Q(
    4,
    'Ferramentas de custo',
    'O que o AWS Billing Dashboard oferece?',
    'Uma visão geral dos gastos atuais e acesso a faturas e métodos de pagamento',
    [
      'Uma análise de vulnerabilidades das instâncias e das imagens',
      'Uma lista de relatórios de conformidade e certificações',
      'Uma ferramenta de migração de bancos de dados para a AWS',
    ],
    'O **Billing and Cost Management** concentra faturas, pagamentos e visão geral de gastos.',
  );
  Q(
    4,
    'Faturamento',
    'Qual é a vantagem de usar o faturamento consolidado no AWS Organizations?',
    'Combinar o uso das contas para obter descontos por volume em uma única fatura',
    [
      'Eliminar o custo de transferência de dados entre as Regiões',
      'Remover a necessidade de usar tags de alocação de custos nas contas',
      'Isentar todas as contas do pagamento de impostos locais',
    ],
    'Uma fatura única e o **uso agregado** podem levar a faixas de preço melhores.',
  );
  Q(
    4,
    'Faturamento',
    'O que é o AWS Marketplace?',
    'Um catálogo digital para encontrar, comprar e implantar software de terceiros',
    [
      'Um serviço de DNS para registro e resolução de domínios na web',
      'Um serviço de migração de servidores locais para a nuvem',
      'Um programa de certificação profissional para os clientes da AWS',
    ],
    'No **Marketplace**, a cobrança do software terceirizado aparece na sua fatura da AWS.',
  );
  Q(
    4,
    'Faturamento',
    'O que são créditos da AWS?',
    'Valores que abatem os custos de uso dos serviços elegíveis',
    [
      'Pontos de fidelidade que podem ser trocados por hardware',
      'Licenças de software permanentes para uso local',
      'Descontos de uso exclusivos para empresas públicas',
    ],
    'Os **créditos** são aplicados à fatura até acabarem ou expirarem, conforme as regras de cada programa.',
  );
  Q(
    4,
    'Faturamento',
    'Como uma empresa pode evitar gastos inesperados em contas de testes?',
    'Configurar alertas de orçamento e revisar os custos com frequência',
    [
      'Desligar o faturamento da conta para parar as cobranças',
      'Aumentar os limites de uso de todos os serviços da conta',
      'Compartilhar as credenciais da conta root com toda a equipe',
    ],
    'Orçamentos e alertas, junto com tags e revisão periódica, ajudam a identificar **gastos fora do esperado**.',
  );
  Q(
    4,
    'Faturamento',
    'Qual ação ajuda a reduzir o custo de armazenamento no S3 para dados raramente acessados?',
    'Usar regras de ciclo de vida para mover os dados a classes mais baratas',
    [
      'Duplicar todos os dados em todas as Regiões disponíveis',
      'Manter tudo na classe S3 Standard, mesmo dados antigos',
      'Desativar o versionamento e a criptografia para reduzir custos',
    ],
    'O **ciclo de vida** automatiza a transição para classes de menor custo.',
  );
  Q(
    4,
    'Faturamento',
    'Qual serviço da AWS pode apresentar custo mesmo quando não há tráfego, apenas por manter o recurso provisionado?',
    'Instâncias EC2 ligadas, mesmo ociosas',
    [
      'Uma função AWS Lambda sem nenhuma invocação no mês',
      'Um bucket do S3 vazio, sem nenhum objeto armazenado',
      'Uma política do IAM criada, mas sem uso',
    ],
    'Recursos **provisionados** (EC2, endereços IP não usados, volumes EBS) geram cobrança mesmo sem uso. O Lambda sem invocação não cobra computação.',
  );
  Q(
    4,
    'Suporte',
    'Qual plano de suporte da AWS está incluído para todas as contas, sem custo?',
    'Basic',
    ['Developer', 'Business', 'Enterprise'],
    'O plano **Basic** dá acesso a documentação, fóruns, Health Dashboard e a verificações básicas do Trusted Advisor.',
  );
  Q(
    4,
    'Suporte',
    'Qual recurso de suporte dedicado oferece um gerente técnico de conta (TAM)?',
    'Plano Enterprise',
    ['Plano Developer', 'Plano Business', 'Fóruns da comunidade e documentação'],
    'O **Technical Account Manager** é um recurso dos planos de nível Enterprise. Em dez/2025 a AWS lançou os planos Business Support+, Enterprise Support e Unified Operations. Os nomes clássicos seguem no material do curso, então confirme na página oficial.',
  );
  Q(
    4,
    'Suporte',
    'Qual é a diferença básica entre os planos Developer e Business?',
    'O Business inclui suporte 24 horas por dia por telefone, chat e e-mail para cargas de produção',
    [
      'O Developer inclui um gerente técnico de contas dedicado, 24 horas',
      'O Business é gratuito para todas as contas, por tempo ilimitado',
      'O Developer cobre cargas críticas de produção com resposta imediata por padrão',
    ],
    'O **Developer** é para testes e experimentação, com suporte por e-mail em horário comercial. O **Business** atende produção. Em dez/2025 a AWS lançou os planos Business Support+, Enterprise Support e Unified Operations. Os nomes clássicos seguem no material do curso, então confirme na página oficial.',
  );
  Q(
    4,
    'Suporte',
    'Qual é o plano de suporte mínimo para acessar o conjunto completo de verificações do Trusted Advisor?',
    'Business',
    ['Basic', 'Developer', 'Todos os planos, inclusive o Basic'],
    'O conjunto **completo** de verificações do Trusted Advisor exige o plano Business ou superior. Basic e Developer têm um conjunto reduzido. Os planos podem mudar, então confirme na página oficial.',
  );
  Q(
    4,
    'Suporte',
    'Qual recurso da AWS ajuda a encontrar um parceiro certificado para implementar projetos na nuvem?',
    'AWS Partner Network (APN)',
    ['AWS Marketplace', 'AWS Professional Services', 'AWS Budgets'],
    'A **APN** reúne parceiros de consultoria e tecnologia que ajudam a construir soluções.',
  );
  Q(
    4,
    'Suporte',
    'Qual é a função do AWS Professional Services?',
    'Equipe de especialistas da AWS que ajuda empresas a atingir resultados com projetos na nuvem',
    [
      'Um plano de cobrança por uso, cobrado por hora de consultoria contratada',
      'Um serviço de armazenamento de longa duração para arquivos corporativos',
      'Uma ferramenta de monitoramento de rede para as instâncias EC2 da conta',
    ],
    'O **Professional Services** trabalha com o cliente em projetos de adoção e migração.',
  );
  Q(
    4,
    'Suporte',
    'Onde um iniciante encontra guias, artigos e fóruns da AWS sem custo?',
    'Nos recursos incluídos no plano Basic, como a documentação e o AWS re:Post',
    [
      'Apenas nos benefícios do plano Enterprise, mediante contrato anual',
      'Em um serviço pago de terceiros, vendido no AWS Marketplace',
      'Somente depois de contratar o AWS Professional Services',
    ],
    'A **documentação, os whitepapers e o re:Post** são acessíveis a todos.',
  );
  Q(
    4,
    'Suporte',
    'Qual serviço ajuda a verificar limites de serviço e uso da conta, avisando antes de atingir cotas?',
    'AWS Trusted Advisor',
    ['AWS Health Dashboard', 'AWS Config', 'Amazon Macie'],
    'A categoria de **limites de serviço** do Trusted Advisor alerta quando o uso se aproxima da cota.',
  );
  Q(
    4,
    'Suporte',
    'Qual recurso dá acesso a ajuda para avaliar e melhorar a arquitetura com o Well-Architected, geralmente com apoio de arquitetos da AWS?',
    'Revisão Well-Architected com um arquiteto de soluções ou parceiro',
    [
      'Uma migração de servidores com o AWS Snowball Edge e a AWS DMS',
      'Uma análise de imagens e vídeos com o Amazon Rekognition',
      'Uma conexão de rede dedicada com o AWS Direct Connect',
    ],
    'Arquitetos de soluções e parceiros podem conduzir uma **revisão** das cargas de trabalho com a Well-Architected Tool.',
  );
  Q(
    4,
    'Preços de serviços',
    'O que determina principalmente o custo do Amazon S3?',
    'Volume armazenado, requisições e transferência de dados para fora',
    [
      'Número de usuários do IAM cadastrados na conta da empresa',
      'Quantidade de Regiões habilitadas para uso na conta',
      'Número de tags aplicadas aos buckets e objetos',
    ],
    'O S3 cobra por **armazenamento, requisições e transferência**, além de recursos opcionais.',
  );
  Q(
    4,
    'Preços de serviços',
    'O que determina principalmente o custo do AWS Lambda?',
    'Número de requisições e tempo de execução, conforme a memória configurada',
    [
      'Horas de servidor ligado por mês, com preço fixo por hora',
      'Quantidade de usuários conectados à aplicação ao mesmo tempo',
      'Tamanho do disco do servidor que executa o código',
    ],
    'O Lambda cobra por **requisições e duração** (em GB-segundo).',
  );
  Q(
    4,
    'Preços de serviços',
    'O que determina principalmente o custo de uma instância do Amazon RDS?',
    'Classe da instância, armazenamento, backups e transferência de dados',
    [
      'Apenas o número de tabelas criadas no banco de dados',
      'Apenas a linguagem de consulta que a aplicação utiliza',
      'Apenas o número de usuários cadastrados no banco de dados',
    ],
    'O RDS combina **horas de instância, armazenamento e I/O**, além de backups e transferência.',
  );
  Q(
    4,
    'Preços de serviços',
    'Qual combinação reduz o custo de uma carga de trabalho que pode ser interrompida e é tolerante a falhas?',
    'Instâncias Spot',
    [
      'Instâncias sob demanda, sem desconto',
      'Dedicated Hosts, para licenças por soquete',
      'Reservas de 3 anos pagas adiantado',
    ],
    'Cargas flexíveis, como processamento em lote, aproveitam bem as **Spot**.',
  );
  Q(
    4,
    'Ferramentas de custo',
    'Quais ferramentas ajudam a controlar custos na AWS? (Selecione DUAS.)',
    ['AWS Budgets', 'AWS Cost Explorer'],
    ['AWS Shield', 'Amazon Macie', 'AWS Direct Connect'],
    'Budgets avisa quando o limite se aproxima, e o Cost Explorer mostra de onde vem o gasto.',
  );
  Q(
    4,
    'Faturamento',
    'Qual é uma vantagem de encerrar recursos que não são mais usados?',
    'Evita cobranças contínuas por recursos ociosos',
    [
      'Aumenta o limite do plano de suporte da conta',
      'Libera créditos adicionais automaticamente',
      'Desativa o monitoramento de toda a conta',
    ],
    'Recursos esquecidos, como volumes EBS e IPs elásticos sem uso, continuam gerando custo.',
  );
  Q(
    4,
    'Modelos de preço',
    'Uma empresa executa uma carga de trabalho estável e crítica, 24 horas por dia, e quer a MAIOR economia sem perder a confiabilidade. Qual é a melhor opção?',
    'Comprar um Savings Plan de computação de 3 anos',
    [
      'Usar instâncias sob demanda, para manter a flexibilidade',
      'Usar instâncias Spot em todos os servidores de produção',
      'Usar Dedicated Hosts, para ter hardware exclusivo',
    ],
    'Cargas **previsíveis** são o caso ideal para compromisso (Savings Plans ou RIs). Spot pode ser interrompida.',
  );
  Q(
    4,
    'Ferramentas de custo',
    'Uma empresa quer receber um e-mail quando o gasto PREVISTO do mês ultrapassar um valor. O que configurar?',
    'Um orçamento no AWS Budgets com alerta de valor previsto',
    [
      'Um painel no AWS Cost Explorer, atualizado todo mês',
      'Uma regra do AWS Config para os recursos da conta',
      'Uma verificação do AWS Trusted Advisor sobre custos',
    ],
    'O **Budgets** alerta sobre o gasto real ou previsto. O Cost Explorer só mostra a análise.',
  );
  Q(
    4,
    'Suporte',
    'Quais planos de suporte incluem atendimento 24 horas por telefone e chat para problemas em produção? (Selecione DUAS.)',
    ['Business', 'Enterprise'],
    ['Basic', 'Developer', 'Plano gratuito do Free Tier'],
    'Os planos **Business** e superiores incluem suporte 24x7. O Developer é por e-mail em horário comercial. Confirme os planos na página oficial, pois eles mudam. Em dez/2025 a AWS lançou os planos Business Support+, Enterprise Support e Unified Operations. Os nomes clássicos seguem no material do curso, então confirme na página oficial.',
  );
  Q(
    4,
    'Faturamento',
    'Uma empresa quer dividir o custo de uma mesma conta por departamento. O que ela deve fazer?',
    'Aplicar tags de alocação de custos aos recursos e ativá-las no Billing',
    [
      'Criar um bucket do S3 por departamento e comparar o tamanho',
      'Criar uma VPC separada para cada departamento',
      'Habilitar o AWS CloudTrail em todas as Regiões',
    ],
    'As **tags de alocação** aparecem nos relatórios e permitem dividir o gasto por departamento.',
  );
}
