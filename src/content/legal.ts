export type LegalSlug = 'termos' | 'privacidade' | 'cookies' | 'aviso';

export interface LegalDocument {
  readonly slug: LegalSlug;
  readonly title: string;
  readonly description: string;
  readonly sections: readonly (readonly [titulo: string, texto: string])[];
}

export const LEGAL_UPDATED = '25/12/2026';

export const LEGAL_DOCS: Readonly<Record<LegalSlug, LegalDocument>> = {
  termos: {
    slug: 'termos',
    title: 'Termos de uso',
    description: 'Condições de uso do Nuvem Quest CLF-C02.',
    sections: [
      [
        '1. Aceite',
        'Ao usar o Nuvem Quest você concorda com estes termos. Se não concordar, não use o site.',
      ],
      [
        '2. O que é o site',
        'O Nuvem Quest é uma ferramenta gratuita de estudo, em formato de jogo, para quem se prepara para o exame AWS Certified Cloud Practitioner (CLF-C02). Reúne lições, fluxos animados, cartões, laboratórios simulados e simulados.',
      ],
      [
        '3. Sem afiliação com a AWS',
        'Este é um projeto independente. Não é afiliado, patrocinado, aprovado nem endossado pela Amazon Web Services nem pela Amazon.com, Inc. "AWS", "Amazon Web Services", os nomes dos serviços e "AWS Certified Cloud Practitioner" são marcas de seus respectivos titulares e aparecem aqui apenas para identificar o conteúdo estudado.',
      ],
      [
        '4. Sem garantia de aprovação',
        'O conteúdo é educacional e foi preparado com base em material de estudo do curso e no guia do exame, mas pode conter erros ou ficar desatualizado, pois preços, planos de suporte e serviços da AWS mudam. As notas dos simulados são estimativas. Não garantimos aprovação no exame. Confira sempre a documentação e o guia oficial da AWS antes de agendar a prova.',
      ],
      [
        '5. Uso permitido',
        'O uso é pessoal e não comercial. Você pode estudar, exportar e importar o seu próprio progresso e compartilhar o link do site. Não é permitido copiar, revender, redistribuir ou publicar o conteúdo, o código ou o design do site sem autorização, nem tentar prejudicar o funcionamento do serviço.',
      ],
      [
        '6. Direitos autorais',
        'Os textos de apoio, o código, o design e a organização do site são protegidos por direitos autorais, e todos os direitos são reservados. O conteúdo e as marcas da AWS pertencem à Amazon e a suas afiliadas, e as questões oficiais do curso pertencem aos seus titulares.',
      ],
      [
        '7. Limitação de responsabilidade',
        'O site é oferecido "como está", sem garantias de disponibilidade contínua ou de ausência de erros. Na extensão permitida pela lei, não nos responsabilizamos por decisões tomadas com base no conteúdo, por perda de progresso salvo no navegador (faça backup pela página Plano de estudo) nem por danos indiretos.',
      ],
      [
        '8. Alterações',
        'Podemos atualizar estes termos e o conteúdo do site a qualquer momento. A data da última atualização aparece no fim da página.',
      ],
      ['9. Lei aplicável', 'Estes termos seguem a legislação brasileira.'],
    ],
  },
  privacidade: {
    slug: 'privacidade',
    title: 'Política de privacidade',
    description: 'Como o Nuvem Quest trata seus dados e o armazenamento local no navegador.',
    sections: [
      [
        '1. Resumo',
        'O Nuvem Quest não exige cadastro nem login e não coleta seus dados pessoais em um servidor próprio. Seu progresso fica salvo apenas no seu navegador.',
      ],
      [
        '2. Que dados ficam no seu navegador',
        'XP, lições concluídas, respostas e histórico de questões, cartões, laboratórios, simulados, preferência de tema e sequência de estudo. Esses dados ficam no armazenamento local do navegador (localStorage), no seu dispositivo, e não são enviados a nós.',
      ],
      [
        '3. Dados técnicos de acesso e hospedagem',
        'O site é hospedado na Vercel. Para entregar as páginas, a plataforma de hospedagem e a rede que a disponibilizam podem registrar dados técnicos padrão de acesso, como endereço IP, tipo de navegador e horário. Esse tratamento é feito pela Vercel, conforme a política de privacidade da plataforma.',
      ],
      [
        '4. Fontes e serviços de terceiros',
        'As fontes de texto (Sora, Inter e JetBrains Mono) são hospedadas no próprio site e servidas pelo mesmo domínio, sem enviar requisições ao Google Fonts. O site não usa anúncios, ferramentas de análise de audiência nem pixels de rastreamento.',
      ],
      [
        '5. Backup do progresso',
        'O código de backup da página Plano de estudo é gerado no seu navegador e fica sob seu controle. Quem tiver esse código consegue importar seu progresso, então guarde-o com cuidado.',
      ],
      [
        '6. Seus direitos (LGPD)',
        'Como o site não mantém seus dados em servidor próprio, você controla tudo pelo navegador: para apagar o progresso, limpe os dados do site nas configurações do navegador. Para dúvidas sobre privacidade, use o mesmo canal pelo qual você recebeu o link do site.',
      ],
      [
        '7. Crianças e adolescentes',
        'O site não é direcionado a menores de 13 anos e não coleta dados pessoais de ninguém.',
      ],
      [
        '8. Alterações',
        'Esta política pode ser atualizada. A data da última atualização aparece no fim da página.',
      ],
    ],
  },
  cookies: {
    slug: 'cookies',
    title: 'Política de cookies',
    description: 'Uso de armazenamento local e ausência de cookies de rastreamento no Nuvem Quest.',
    sections: [
      [
        '1. Não usamos cookies de rastreamento',
        'O Nuvem Quest não usa cookies de publicidade, de análise de audiência nem de perfil de usuário, e não define cookies próprios.',
      ],
      [
        '2. Armazenamento local (essencial)',
        'Para funcionar, o site usa o armazenamento local do navegador (localStorage) com a chave nuvem-quest-clf-c02-v1. Ele guarda seu progresso, suas respostas e a escolha de tema claro ou escuro. É necessário para o funcionamento e fica só no seu dispositivo.',
      ],
      [
        '3. Hospedagem e fontes',
        'As fontes de texto são hospedadas no próprio site, sem requisições externas ao Google Fonts. A hospedagem é feita pela Vercel, que pode tratar dados técnicos de rede estritamente necessários para a entrega das páginas.',
      ],
      [
        '4. Como gerenciar',
        'Você pode apagar o armazenamento local e os cookies a qualquer momento nas configurações do navegador (privacidade ou dados do site). Ao fazer isso, o progresso salvo neste navegador é perdido. Faça um backup antes, na página Plano de estudo.',
      ],
    ],
  },
  aviso: {
    slug: 'aviso',
    title: 'Aviso legal',
    description: 'Projeto independente de estudo para CLF-C02, marcas e direitos autorais.',
    sections: [
      [
        'Projeto independente',
        'O Nuvem Quest é um material de estudo independente e não tem relação oficial com a Amazon Web Services, a Amazon.com, Inc. ou suas afiliadas.',
      ],
      [
        'Marcas',
        'AWS, Amazon Web Services, AWS Certified Cloud Practitioner, CLF-C02 e os nomes dos serviços citados são marcas ou nomes comerciais de seus respectivos titulares, usados aqui só para identificar o assunto de estudo.',
      ],
      [
        'Conteúdo educacional',
        'O conteúdo se baseia no material do curso AWS Cloud Practitioner Essentials e no guia oficial do exame CLF-C02, e foi revisado em 24/12/2026. Preços, regras do nível gratuito, planos de suporte e serviços mudam. Confira sempre a documentação oficial da AWS e o guia do exame antes de decidir qualquer coisa ou agendar a prova.',
      ],
      [
        'Direitos autorais',
        '© 2026 Nuvem Quest. Todos os direitos reservados. É proibida a reprodução, a distribuição ou o uso comercial do conteúdo, do código ou do design sem autorização prévia.',
      ],
    ],
  },
};

export const LEGAL_SLUGS: readonly LegalSlug[] = ['termos', 'privacidade', 'cookies', 'aviso'];
