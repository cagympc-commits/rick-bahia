export type FocusArea = 'dinheiro' | 'amor' | 'saude' | 'todas';

export interface FocusAreaDetail {
  id: FocusArea;
  label: string;
  shortLabel: string;
  sublabel: string;
  summary: string;
  highlight: string;
}

export interface BookChapterItem {
  code: string;
  title: string;
  description: string;
}

export interface BookSpecItem {
  label: string;
  value: string;
}

export interface ProofImageItem {
  src: string;
  alt: string;
  caption: string;
}

export interface RoutinePoint {
  code: string;
  title: string;
  description: string;
}

export interface ReadingOption {
  id: string;
  title: string;
  description: string;
}

export const CHECKOUT_URL = 'https://ggcheckout.app/checkout/v2/iK3ZMboxvHX69tu6QtwibN';
export const INITIAL_COUNTDOWN_SECONDS = 15 * 60;

export const MEDIA_ASSETS = {
  capaPretaCover: '/media/etapa5-capa-preta.jpg',
  capaPretaCoverAlt: 'Capa do livro São Cipriano, O Bruxo, Capa Preta',
  openGrimoire: '/media/capa-preta-open.jpg',
  openGrimoireAlt: 'Livro antigo aberto representando a tradição clássica de São Cipriano',
  leatherBook: '/src/assets/images/livro_capa_preta_cipriano_3d_1798300004008.jpg',
  leatherBookAlt: 'Livro da Capa Preta de São Cipriano, O Bruxo, encadernado em couro preto com detalhes dourados',
  offerMockup: '/media/oferta-acesso-liberado.jpg',
  offerMockupAlt: 'Livro da Capa Preta de São Cipriano no celular, tablet e computador',
  videoUrl: '/media/etapa6-video.mp4',
  videoPoster: '/media/etapa6-poster.jpg',
} as const;

export const FOCUS_AREA_DETAILS: FocusAreaDetail[] = [
  {
    id: 'todas',
    label: 'Todas as áreas',
    shortLabel: 'Todas',
    sublabel: 'Dinheiro, amor, saúde e proteção',
    summary:
      'Traz o Livro da Capa Preta completo, reunindo dinheiro, amor, saúde e proteção em um só exemplar.',
    highlight: 'Edição integral sem cortes para consulta permanente em qualquer momento.',
  },
  {
    id: 'dinheiro',
    label: 'Dinheiro',
    shortLabel: 'Dinheiro',
    sublabel: 'Abertura de caminhos, trabalho e estabilidade financeira',
    summary:
      'Inclui os capítulos clássicos voltados à abertura de caminhos, trabalho e estabilidade financeira.',
    highlight: 'Leituras tradicionais para destravar projetos, negócios e novas oportunidades.',
  },
  {
    id: 'amor',
    label: 'Amor',
    shortLabel: 'Amor',
    sublabel: 'Relacionamentos, firmeza afetiva e reconstrução de laços',
    summary:
      'Inclui os ensinamentos e preces tradicionais sobre relacionamentos, firmeza afetiva e união.',
    highlight: 'Textos preservados sobre harmonia pessoal, vínculos e postura reservada.',
  },
  {
    id: 'saude',
    label: 'Saúde e Proteção',
    shortLabel: 'Saúde',
    sublabel: 'Proteção, fortalecimento e afastamento de energias pesadas',
    summary:
      'Reúne as orações históricas de proteção, fortalecimento espiritual e afastamento de energias pesadas.',
    highlight: 'Preces clássicas para blindar a mente, a casa e a família contra inveja.',
  },
];

export const ROUTINE_POINTS: RoutinePoint[] = [
  {
    code: '01',
    title: 'Caminhos travados e falta de avanço',
    description: 'Você se esforça, mas parece que tudo demora a andar.',
  },
  {
    code: '02',
    title: 'Ambiente pesado ou inveja por perto',
    description: 'Cansaço inexplicável, intrigas e gente torcendo contra.',
  },
  {
    code: '03',
    title: 'Fase de decisões difíceis e incertezas',
    description: 'Necessidade de clareza, firmeza e resguardo antes de agir.',
  },
  {
    code: '04',
    title: 'Vontade de conhecer a obra completa',
    description: 'Curiosidade em ler o verdadeiro Capa Preta sem cortes.',
  },
];

export const ABOUT_COPY = {
  title: 'Por que o Livro da Capa Preta atravessou gerações?',
  subtitle:
    'Entenda o que torna esta edição diferente de trechos soltos espalhados pela internet.',
  paragraphs: [
    'A maioria das pessoas só conhece frases picadas ou uma única oração perdida na internet. O verdadeiro Livro da Capa Preta de São Cipriano vai muito além disso: ele reúne séculos de tradição sobre proteção espiritual, quebra de inveja, abertura de caminhos, prosperidade e orações para momentos decisivos.',
    'Cada capítulo foi mantido com linguagem clara e leitura organizada para você consultar diretamente no celular, sem precisar ficar procurando pedaços incompletos ou versões confusas.',
  ],
  punchline: 'Sem cortes. Sem trechos soltos. O livro completo na palma da sua mão.',
  closingParagraph:
    'Ao ter a obra inteira em mãos, você consulta o capítulo certo sempre que precisa de firmeza, proteção ou direção para sua casa, seu trabalho e sua vida pessoal, com acesso vitalício e sigilo absoluto.',
  secrecyTitle: 'Leitura segura e tranquila',
  secrecyNotice:
    'Você pode ler o Livro da Capa Preta de São Cipriano sem medo. É uma obra clássica e tradicional, organizada de forma clara e respeitosa para consulta pessoal. Não há nada de perigoso na leitura: basta abrir no seu celular e estudar cada capítulo no seu ritmo, com total tranquilidade.',
  highlights: [
    'Edição digital completa em PDF',
    'Orações, proteção e abertura de caminhos',
    'Leitura privada no celular em qualquer lugar',
  ],
};

export const CHAPTERS: BookChapterItem[] = [
  {
    code: '01',
    title: 'Orações e Preces Clássicas de Proteção',
    description:
      'As preces tradicionais mais buscadas para blindar a mente, a casa e a família contra energias negativas.',
  },
  {
    code: '02',
    title: 'Abertura de Caminhos e Prosperidade',
    description:
      'Capítulos dedicados a destravar trabalho, negócios, finanças e novas oportunidades com firmeza.',
  },
  {
    code: '03',
    title: 'Afastamento de Inveja e Demandas',
    description:
      'Leituras diretas para cortar olho gordo, intrigas e influências que drenam sua paz.',
  },
  {
    code: '04',
    title: 'Tradição Antiga, Vínculos e Sabedoria',
    description:
      'Os textos históricos sobre harmonia pessoal, relações, simbologia clássica e postura reservada.',
  },
];

export const BOOK_SPECS: BookSpecItem[] = [
  {label: 'Formato', value: 'PDF Digital'},
  {label: 'Acesso', value: 'Vitalício'},
  {label: 'Entrega', value: 'Imediata'},
  {label: 'Garantia', value: '7 Dias'},
];

export const READING_OPTIONS: ReadingOption[] = [
  {
    id: 'celular',
    title: 'No celular, com leitura discreta',
    description: 'Abra direto pelo WhatsApp ou leitor de PDF do aparelho.',
  },
  {
    id: 'computador',
    title: 'No computador ou tablet',
    description: 'Tela maior para estudar cada capítulo com calma.',
  },
  {
    id: 'ambos',
    title: 'Salvar nos dois aparelhos',
    description: 'Ter o livro sempre guardado como consulta permanente.',
  },
  {
    id: 'imprimir',
    title: 'Imprimir os trechos principais',
    description: 'Arquivo pronto para consulta pessoal e privada.',
  },
];

export const PROOF_IMAGES: ProofImageItem[] = [
  {
    src: '/media/proof-1.jpg',
    alt: 'Relato de cliente no WhatsApp 1',
    caption: 'Relato 1 de 5',
  },
  {
    src: '/media/proof-2.jpg',
    alt: 'Relato de cliente no WhatsApp 2',
    caption: 'Relato 2 de 5',
  },
  {
    src: '/media/proof-3.jpg',
    alt: 'Relato de cliente no WhatsApp 3',
    caption: 'Relato 3 de 5',
  },
  {
    src: '/media/proof-4.jpg',
    alt: 'Relato de cliente no WhatsApp 4',
    caption: 'Relato 4 de 5',
  },
  {
    src: '/media/proof-5.jpg',
    alt: 'Relato de cliente no WhatsApp 5',
    caption: 'Relato 5 de 5',
  },
];

export const OFFER_BENEFITS: string[] = [
  'Edição completa do Livro da Capa Preta em PDF sem cortes',
  'Orações clássicas de proteção, firmeza espiritual e abertura de caminhos',
  'Capítulos de prosperidade, afastamento de inveja e leitura histórica',
  'Acesso vitalício para celular e computador + 7 dias de garantia',
];

export const NAV_LINKS = [
  {href: '#topo', label: 'Vídeo'},
  {href: '#conteudo', label: 'Conteúdo'},
  {href: '#sobre', label: 'A Obra'},
] as const;
