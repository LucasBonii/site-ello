export interface LineGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export interface UniformLine {
  slug: string;
  index: string;
  category: string;
  title: string;
  shortTitle: string;
  featured: boolean;
  subtitle: string;
  summary: string;
  editorialIntro: string;
  image: string;
  imageAlt: string;
  gallery: LineGalleryItem[];
  applications: string[];
  details: {
    label: string;
    value: string;
  }[];
  pieces: string[];
  whatsappTopic: string;
}

export interface AnatomyCallout {
  id: string;
  index: string;
  title: string;
  description: string;
  align: 'left' | 'right';
}

export interface MacroDetail {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Dados institucionais verificados diretamente em @ello.uniformes, assets/logo.png
 * e no link oficial do Google Maps fornecido pelo cliente.
 * Nenhuma informação de horário exato, preço ou métrica foi inventada.
 */
export const BRAND = {
  name: 'Ello Uniformes',
  wordmark: 'ELLO',
  tagline: 'Há 23 anos com qualidade incomparável.',
  years: 23,
  city: 'Chopinzinho',
  state: 'PR',
  locationLabel: 'Chopinzinho · PR',
  streetAddress: 'Rua Padre Diogo Antônio Feijó, 4113',
  neighborhood: 'Centro',
  postalCode: '85560-000',
  fullAddress: 'Rua Padre Diogo Antônio Feijó, 4113 — Centro, Chopinzinho/PR',
  coordinates: { lat: -25.8551486, lng: -52.5289514 },
  coordinatesDisplay: '25°51\'18.5"S · 52°31\'44.2"W',
  googleMapsUrl: 'https://maps.app.goo.gl/3nGNiYBFCwJ8RCm99',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Ello+Uniformes,+Rua+Diogo+Ant%C3%B4nio+Feij%C3%B3,+4113,+Chopinzinho+-+PR&ll=-25.8551486,-52.5289514&z=16&hl=pt-BR&output=embed',
  instagramHandle: '@ello.uniformes',
  instagramUrl: 'https://www.instagram.com/ello.uniformes/',
  whatsappDisplay: '(46) 99106-3234',
  whatsappNumber: '5546991063234',
  whatsappBioShortlink: 'https://bit.ly/3AisbRb',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá, Ello Uniformes! Vim pelo site e gostaria de conversar sobre um orçamento de uniformes.';
  const text = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}

export const UNIFORM_LINES: UniformLine[] = [
  {
    slug: 'empresarial',
    index: '01',
    category: 'Corporativo',
    title: 'Uniformes Empresariais',
    shortTitle: 'Empresarial',
    featured: true,
    subtitle: 'Identidade alinhada para equipes que representam a sua marca todos os dias.',
    summary:
      'Camisas polo personalizadas, camisetas e peças corporativas desenvolvidas sob encomenda com acabamento e bordado de qualidade.',
    editorialIntro:
      'Um bom uniforme empresarial comunica cuidado antes mesmo da primeira conversa. Na Ello, trabalhamos do corte à entrega para que a sua equipe vista uma peça confortável, durável e coerente com a identidade visual da empresa.',
    image: './images/line-empresarial.jpg',
    imageAlt: 'Dois profissionais vestindo camisas polo grafite com friso vermelho sutil na gola e nos punhos',
    gallery: [
      {
        id: 'emp-1',
        src: './images/anatomy-polo-dark.jpg',
        alt: 'Camisa polo grafite estruturada com friso vermelho fino na gola e nos punhos',
        caption: 'Camisa polo piquet com friso contrastante na gola',
        tag: 'Polo',
      },
      {
        id: 'emp-2',
        src: './images/jacket-with-logo.jpg',
        alt: 'Jaqueta corporativa grafite personalizada com bordado no peito',
        caption: 'Jaqueta corporativa personalizada com bordado',
        tag: 'Jaqueta',
      },
      {
        id: 'emp-3',
        src: './images/gallery-empresarial-team.jpg',
        alt: 'Dois profissionais em escritório moderno vestindo polos corporativas grafite e azul-marinho',
        caption: 'Composição alinhada para equipes administrativas e atendimento',
        tag: 'Equipe',
      },
      {
        id: 'emp-4',
        src: './images/macro-embroidery.jpg',
        alt: 'Macro de bordado industrial em linhas branca e vermelha sobre tecido escuro',
        caption: 'Bordado de alta densidade com definição nítida da marca',
        tag: 'Acabamento',
      },
    ],
    applications: ['Escritórios e equipes administrativas', 'Comércio e atendimento ao público', 'Ações sazonais e eventos corporativos', 'Equipes externas e operacionais'],
    details: [
      { label: 'Modelos', value: 'Camisas polo personalizadas, camisetas de algodão e peças sob encomenda' },
      { label: 'Personalização', value: 'Bordado de alta densidade e aplicação fiel da marca da empresa' },
      { label: 'Acabamento', value: 'Gola e punhos estruturados, costura reforçada e frisos contrastantes' },
      { label: 'Atendimento', value: 'Consultoria direta pelo WhatsApp para definir grade e pedido' },
    ],
    pieces: ['Camisas polo personalizadas', 'Camisetas gola careca e básica', 'Peças para ações de fim de ano', 'Composição com bonés personalizados'],
    whatsappTopic: 'uniformes empresariais / corporativos',
  },
  {
    slug: 'escolar',
    index: '02',
    category: 'Educação',
    title: 'Uniformes Escolares',
    shortTitle: 'Escolar',
    featured: true,
    subtitle: 'Praticidade para a rotina dos alunos e tranquilidade para as famílias.',
    summary:
      'Amplo estoque de uniformes escolares em diferentes modelos e tamanhos, disponíveis à pronta entrega em Chopinzinho/PR.',
    editorialIntro:
      'A rotina escolar exige resistência às lavagens, conforto térmico e mobilidade. Mantemos estoque organizado para atender famílias e estudantes de diferentes escolas ao longo de todo o ano letivo.',
    image: './images/line-escolar.jpg',
    imageAlt: 'Uniformes escolares dobrados com cuidado em prateleira de ateliê em tons de branco, verde escuro com detalhe vermelho e azul-marinho',
    gallery: [
      {
        id: 'esc-1',
        src: './images/gallery-escolar-camiseta.jpg',
        alt: 'Estudantes em pátio escolar vestindo camisetas de uniforme branco e azul-marinho com ribana estruturada',
        caption: 'Camisetas escolares leves e resistentes à rotina diária',
        tag: 'Rotina',
      },
      {
        id: 'esc-2',
        src: './images/gallery-escolar-conjunto.jpg',
        alt: 'Conjunto de uniformes escolares dobrados em bancada neutra com camiseta branca e jaqueta azul-marinho',
        caption: 'Conjuntos organizados com pronta entrega em Chopinzinho',
        tag: 'Conjunto',
      },
      {
        id: 'esc-3',
        src: './images/macro-piquet.jpg',
        alt: 'Macro de malha piquet mostrando trama fechada e resistente',
        caption: 'Malha estável que mantém o caimento após lavagens',
        tag: 'Tecido',
      },
      {
        id: 'esc-4',
        src: './images/macro-coverstitch.jpg',
        alt: 'Macro de costura galoneira dupla reforçada sobre tecido escuro',
        caption: 'Costura dupla reforçada para acompanhar o movimento',
        tag: 'Costura',
      },
    ],
    applications: ['Uso diário escolar', 'Educação infantil ao ensino médio', 'Reposição rápida durante o ano letivo', 'Antecipação de volta às aulas'],
    details: [
      { label: 'Disponibilidade', value: 'Amplo estoque à pronta entrega em diferentes tamanhos' },
      { label: 'Modelagem', value: 'Pensada para conforto e liberdade de movimento no dia a dia' },
      { label: 'Variedade', value: 'Diferentes modelos de camisetas, golas e peças escolares' },
      { label: 'Como consultar', value: 'Envie o nome da escola e o tamanho pelo WhatsApp para confirmar estoque' },
    ],
    pieces: ['Camisetas escolares manga curta', 'Modelos com gola e punho em ribana contrastante', 'Peças de reposição e conjuntos escolares', 'Atendimento por encomenda e pronta entrega'],
    whatsappTopic: 'uniformes escolares',
  },
  {
    slug: 'saude',
    index: '03',
    category: 'Linha Branca',
    title: 'Linha Branca & Saúde',
    shortTitle: 'Linha Branca',
    featured: false,
    subtitle: 'Leveza, higiene visual e conforto para quem cuida de pessoas.',
    summary:
      'Pijamas cirúrgicos (scrubs) com caimento funcional e bolsos práticos para consultórios, clínicas, hospitais e laboratórios.',
    editorialIntro:
      'Longos turnos pedem peças leves, fáceis de vestir e que preservem uma apresentação impecável. Nossa linha voltada à área da saúde equilibra funcionalidade de bolsos e conforto ao movimento.',
    image: './images/line-saude.jpg',
    imageAlt: 'Profissional da saúde vestindo pijama cirúrgico azul-marinho de caimento estruturado em corredor de clínica iluminado',
    gallery: [
      {
        id: 'sau-1',
        src: './images/gallery-saude-equipe.jpg',
        alt: 'Médica de jaleco branco e profissional de enfermagem de scrub azul em corredor de clínica',
        caption: 'Visual padronizado para equipes de clínicas e hospitais',
        tag: 'Equipe',
      },
      {
        id: 'sau-2',
        src: './images/gallery-saude-jaleco.jpg',
        alt: 'Detalhe de jaleco branco estruturado com lapela e bolso com costura reforçada',
        caption: 'Jalecos com lapela estruturada e acabamento preciso',
        tag: 'Jaleco',
      },
      {
        id: 'sau-3',
        src: './images/macro-piquet.jpg',
        alt: 'Close da textura de tecido selecionado com boa respirabilidade',
        caption: 'Tecidos selecionados para conforto térmico em longos turnos',
        tag: 'Tecido',
      },
      {
        id: 'sau-4',
        src: './images/macro-coverstitch.jpg',
        alt: 'Close da costura dupla reforçada garantindo durabilidade em lavagens',
        caption: 'Costura firme preparada para higienização frequente',
        tag: 'Acabamento',
      },
    ],
    applications: ['Consultórios médicos e odontológicos', 'Clínicas especializadas', 'Hospitais e enfermarias', 'Laboratórios e atendimento em saúde'],
    details: [
      { label: 'Peça destaque', value: 'Pijamas cirúrgicos (scrubs) gola V com bolsos' },
      { label: 'Sensação ao vestir', value: 'Leveza e conforto para jornadas extensas' },
      { label: 'Apresentação', value: 'Visual alinhado e padronizado para equipes de saúde' },
      { label: 'Personalização', value: 'Possibilidade de bordado institucional sob consulta' },
    ],
    pieces: ['Pijamas cirúrgicos (scrubs)', 'Blusas gola V com bolsos frontais', 'Calças operacionais confortáveis', 'Encomendas personalizadas para clínicas'],
    whatsappTopic: 'linha branca e pijamas cirúrgicos',
  },
  {
    slug: 'agro-brim',
    index: '04',
    category: 'Campo & Proteção',
    title: 'Agro UV & Linha Brim',
    shortTitle: 'Agro & Brim',
    featured: false,
    subtitle: 'Proteção e resistência para rotinas exigentes no campo e na indústria.',
    summary:
      'Camisetas manga longa com proteção UV e vestuário em linha brim reforçada para equipes que trabalham sob sol e esforço contínuo.',
    editorialIntro:
      'Quando o uniforme faz parte da proteção diária da equipe, a construção da peça faz toda a diferença. Oferecemos soluções voltadas à exposição solar e ao uso operacional pesado.',
    image: './images/line-agro-brim.jpg',
    imageAlt: 'Trabalhador rural vestindo camiseta manga longa azul-marinho de proteção UV em lavoura de soja no Paraná',
    gallery: [
      {
        id: 'agr-1',
        src: './images/gallery-agro-uv.jpg',
        alt: 'Dois profissionais do agronegócio em lavoura de soja vestindo camisetas manga longa com proteção UV',
        caption: 'Camisetas manga longa UV para exposição solar no campo',
        tag: 'Agro UV',
      },
      {
        id: 'agr-2',
        src: './images/gallery-agro-brim.jpg',
        alt: 'Profissional em oficina vestindo camisa de brim pesada com bolsos utilitários reforçados',
        caption: 'Linha brim com bolsos utilitários e alta resistência',
        tag: 'Brim',
      },
      {
        id: 'agr-3',
        src: './images/macro-jacket-fabric.jpg',
        alt: 'Close de costura estruturada de ombro e tecido técnico resistente',
        caption: 'Tecido técnico estruturado para rotinas exigentes',
        tag: 'Tecido',
      },
      {
        id: 'agr-4',
        src: './images/macro-coverstitch.jpg',
        alt: 'Macro de pesponto duplo em costura reforçada',
        caption: 'Pesponto duplo nas áreas de maior tração',
        tag: 'Costura',
      },
    ],
    applications: ['Equipes rurais e agronegócio', 'Trabalho externo com exposição solar', 'Oficinas, logística e construção', 'Operações industriais e serviços pesados'],
    details: [
      { label: 'Linha Campo', value: 'Camisetas manga longa com proteção UV' },
      { label: 'Linha Operacional', value: 'Peças em brim resistente com costura reforçada' },
      { label: 'Complemento', value: 'Atendimento associado a itens de EPI como botas sob consulta' },
      { label: 'Durabilidade', value: 'Modelagem estruturada preparada para rotina intensa' },
    ],
    pieces: ['Camisetas manga longa com proteção UV', 'Camisas e conjuntos em linha brim', 'Peças com bolsos utilitários reforçados', 'Consulta para composição com EPI'],
    whatsappTopic: 'linha agro UV e linha brim',
  },
];

export const ANATOMY_CALLOUTS: AnatomyCallout[] = [
  {
    id: 'tecido',
    index: '01',
    title: 'Malha Selecionada',
    description: 'Toque agradável, respirabilidade e estrutura que preserva o caimento após lavagens frequentes.',
    align: 'left',
  },
  {
    id: 'friso',
    index: '02',
    title: 'Frisos & Gola Estruturada',
    description: 'Acabamento contrastante na gola e nos punhos para reforçar a assinatura visual de cada empresa ou escola.',
    align: 'left',
  },
  {
    id: 'bordado',
    index: '03',
    title: 'Bordado de Alta Definição',
    description: 'Aplicação precisa em relevo para que a marca da sua equipe permaneça nítida e em destaque no dia a dia.',
    align: 'right',
  },
  {
    id: 'costura',
    index: '04',
    title: 'Costura Reforçada',
    description: 'Pesponto duplo e acabamento tipo galoneira nas áreas de maior tração, pensado para uso contínuo.',
    align: 'right',
  },
];

export const MACRO_DETAILS: MacroDetail[] = [
  {
    id: 'macro-trama',
    index: '01',
    title: 'Trama & Caimento',
    description: 'Superfície encorpada e estável, escolhida para oferecer conforto térmico sem perder a forma.',
    image: './images/macro-piquet.jpg',
    imageAlt: 'Macro detalhado de malha piquet grafite mostrando a textura fechada do tecido sob luz lateral',
  },
  {
    id: 'macro-bordado',
    index: '02',
    title: 'Relevo do Bordado',
    description: 'Pontos fechados e direção de fio controlada para nitidez mesmo em detalhes pequenos.',
    image: './images/macro-embroidery.jpg',
    imageAlt: 'Macro extremo de bordado industrial em linhas branca e vermelha sobre tecido escuro',
  },
  {
    id: 'macro-galoneira',
    index: '03',
    title: 'Pesponto Galoneira',
    description: 'Costura dupla paralela com trama entrelaçada interna que acompanha o movimento sem abrir.',
    image: './images/macro-coverstitch.jpg',
    imageAlt: 'Macro de costura galoneira dupla em linha vermelha e trama cinza sobre tecido escuro',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Conversa e Briefing',
    description:
      'Entendemos o perfil da sua empresa, escola ou clínica pelo WhatsApp: modelos desejados, cores, personalização e prazo.',
    note: 'Atendimento direto',
  },
  {
    index: '02',
    title: 'Definição de Peça e Grade',
    description:
      'Alinhamos os tecidos, acabamentos e tamanhos adequados para cada equipe ou estudante, sem complicação.',
    note: 'Sob medida ou pronta entrega',
  },
  {
    index: '03',
    title: 'Produção no Ateliê',
    description:
      'Corte, costura reforçada e bordado de qualidade conduzidos com rigor em todas as etapas de confecção.',
    note: '23 anos de experiência',
  },
  {
    index: '04',
    title: 'Revisão e Entrega',
    description:
      'Cada lote passa por conferência final antes de chegar às mãos de quem vai vestir a marca no dia a dia.',
    note: 'Da produção à entrega',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-precos',
    question: 'Por que o site não exibe preços nem carrinho de compras?',
    answer:
      'Cada projeto de uniforme varia conforme modelo, tecido, personalização, grade de tamanhos e volume do pedido. Por isso trabalhamos com atendimento consultivo direto pelo WhatsApp, garantindo uma proposta precisa para a necessidade real da sua empresa, escola ou família.',
  },
  {
    id: 'faq-escolar',
    question: 'Vocês têm uniformes escolares à pronta entrega?',
    answer:
      'Sim. Mantemos estoque organizado de uniformes escolares em diferentes modelos e tamanhos em Chopinzinho/PR. Basta chamar no WhatsApp informando a escola e o tamanho desejado para confirmarmos a disponibilidade.',
  },
  {
    id: 'faq-bordado',
    question: 'Os uniformes empresariais podem ser personalizados com a logo da empresa?',
    answer:
      'Sim. Trabalhamos com camisas polo, camisetas e linhas profissionais personalizadas com bordado de qualidade, respeitando as cores e a proporção da sua marca.',
  },
  {
    id: 'faq-linhas',
    question: 'Além de uniformes empresariais e escolares, quais outras linhas vocês confeccionam?',
    answer:
      'Também atendemos com a Linha Branca (pijamas cirúrgicos / scrubs para consultórios, clínicas, hospitais e laboratórios) e soluções para trabalho externo e operacional (camisetas com proteção UV e linha brim).',
  },
  {
    id: 'faq-pedido',
    question: 'Como faço para solicitar um orçamento ou consultar prazos?',
    answer:
      'Você pode usar o montador de mensagem na seção de contato ou clicar diretamente no botão de WhatsApp (46) 99106-3234. Nossa equipe responde diretamente por lá com orientações sobre modelos, prazos e disponibilidade.',
  },
];
