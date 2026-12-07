export interface NavItemV2 {
  id: string;
  label: string;
}

export interface ExpertisePillarV2 {
  id: 'sites' | 'cloud' | 'automation';
  index: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string }[];
  capabilities: string[];
}

export interface DifferentialCategoryV2 {
  id: 'design' | 'performance' | 'integrations';
  label: string;
  description: string;
  items: {
    name: string;
    benefit: string;
  }[];
}

export interface ContactChannelV2 {
  id: 'whatsapp' | 'linkedin' | 'phone' | 'github';
  label: string;
  handle: string;
  href: string;
}

const WHATSAPP_NUMBER = '5554984480509';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá Érick! Vi seu portfólio e gostaria de solicitar uma proposta para um site de alto padrão.',
);

export const PROFILE_V2 = {
  name: 'Érick Vinicius',
  navbarRole: 'Design Digital & Sites Sob Medida',
  eyebrow: 'Design Digital, Sites de Alta Conversão & Automação',
  headlineLines: [
    'Presença digital de alto padrão',
    'que transforma visitantes',
    'em clientes todos os dias.',
  ] as const,
  summary:
    'Desenvolvo sites institucionais, páginas de conversão e sistemas sob medida para clínicas, escritórios e empresas que precisam transmitir confiança imediata — no computador e no celular — e multiplicar agendamentos no WhatsApp.',
  status: 'Agenda aberta para novos projetos',
  location: 'Caxias do Sul · Atendimento Nacional',
  photoSubtitle: 'Caxias do Sul · Atendimento Nacional',
  phoneRaw: WHATSAPP_NUMBER,
  phoneDisplay: '+55 (54) 98448-0509',
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
  avatarUrl: '/profile.jpeg',
  highlights: [
    { value: 'Design Sob Medida', label: 'Identidade exclusiva & autoridade' },
    { value: 'Desktop & Mobile', label: 'Perfeito em computador, tablet e celular' },
    { value: 'Velocidade Máxima', label: 'Carregamento instantâneo' },
    { value: 'Foco em Conversão', label: 'Jornada direta para o WhatsApp' },
  ],
} as const;

export const KINETIC_TOKENS_V2 = [
  'SITES INSTITUCIONAIS PREMIUM',
  'LANDING PAGES DE ALTA CONVERSÃO',
  'EXPERIÊNCIA DESKTOP & MOBILE',
  'OTIMIZAÇÃO GOOGLE & SEO LOCAL',
  'INTEGRAÇÃO DIRETA COM WHATSAPP',
  'AUTOMAÇÃO DE ATENDIMENTO COM IA',
  'SISTEMAS DE GESTÃO SOB MEDIDA',
  'PERFORMANCE & SEGURANÇA',
] as const;

export const NAV_ITEMS_V2: NavItemV2[] = [
  { id: 'hero', label: 'Início' },
  { id: 'expertise', label: 'Serviços' },
  { id: 'projects', label: 'Projetos' },
  { id: 'lab', label: 'Experiência' },
  { id: 'stack', label: 'Diferenciais' },
];

export const EXPERTISE_PILLARS_V2: ExpertisePillarV2[] = [
  {
    id: 'sites',
    index: '01',
    title: 'Sites Institucionais & Landing Pages',
    subtitle: 'Sites & Identidade Digital',
    description:
      'Criação de sites exclusivos para clínicas, escritórios e empresas que precisam passar credibilidade imediata e facilitar o contato do cliente no computador e no celular.',
    metrics: [
      { label: 'Nota de Velocidade', value: '98+' },
      { label: 'Desktop & Mobile', value: '100%' },
    ],
    capabilities: [
      'Design Editorial Sob Medida',
      'Foco em Agendamentos',
      'Carregamento Instantâneo',
      'SEO para Google',
    ],
  },
  {
    id: 'cloud',
    index: '02',
    title: 'Hospedagem Cloud, Segurança & Domínio',
    subtitle: 'Infraestrutura & Confiabilidade',
    description:
      'Configuração completa de domínio próprio, certificado de segurança (SSL), e-mails corporativos e servidores de alta disponibilidade para seu site nunca sair do ar.',
    metrics: [
      { label: 'Disponibilidade', value: '99.9%' },
      { label: 'Dor de Cabeça Técnica', value: 'Zero' },
    ],
    capabilities: [
      'Domínio & SSL Gratuito',
      'Servidores AWS Globais',
      'Monitoramento 24/7',
      'Backup & Proteção',
    ],
  },
  {
    id: 'automation',
    index: '03',
    title: 'Automação de Atendimento & Processos',
    subtitle: 'IA & Automação Comercial',
    description:
      'Integração inteligente entre seu site, WhatsApp e planilhas/CRM para responder leads na hora, qualificar clientes e eliminar tarefas manuais repetitivas.',
    metrics: [
      { label: 'Tempo Operacional', value: '-70%' },
      { label: 'Atendimento Ágil', value: '24/7' },
    ],
    capabilities: [
      'Triagem Inteligente no WhatsApp',
      'Integração com CRM & Agenda',
      'Respostas Automáticas com IA',
      'Fluxos Sob Medida',
    ],
  },
];

export const DIFFERENTIALS_V2: DifferentialCategoryV2[] = [
  {
    id: 'design',
    label: 'Design & Experiência',
    description:
      'Estética editorial que posiciona sua marca no topo e gera confiança antes mesmo do primeiro contato.',
    items: [
      { name: 'Interfaces Exclusivas', benefit: 'Visual sob medida, zero template pronto' },
      { name: 'Desktop & Mobile', benefit: 'Layout impecável em monitores, tablets e celulares' },
      { name: 'Animações Fluidas', benefit: 'Sensação de sofisticação e cuidado' },
      { name: 'Acessibilidade', benefit: 'Leitura confortável para qualquer público' },
      { name: 'Identidade Visual', benefit: 'Tipografia e contraste de alto padrão' },
      { name: 'Copywriting Orientado a Ação', benefit: 'Textos claros que conduzem ao contato' },
    ],
  },
  {
    id: 'performance',
    label: 'Performance & Google',
    description:
      'Estrutura pensada para carregar em segundos e posicionar sua empresa nas buscas locais.',
    items: [
      { name: 'Velocidade Extrema', benefit: 'Abertura quase instantânea em qualquer dispositivo' },
      { name: 'SEO Técnico Local', benefit: 'Pronto para ser encontrado no Google' },
      { name: 'Hospedagem Cloud AWS', benefit: 'Estabilidade e escala sem quedas' },
      { name: 'Certificado SSL/HTTPS', benefit: 'Cadeado de segurança e credibilidade' },
      { name: 'Analytics & Métricas', benefit: 'Acompanhamento claro de acessos e cliques' },
      { name: 'Domínio Próprio', benefit: 'Configuração completa do endereço da marca' },
    ],
  },
  {
    id: 'integrations',
    label: 'Integrações & IA',
    description:
      'Seu site conectado diretamente ao comercial para não perder nenhum orçamento ou agendamento.',
    items: [
      { name: 'Botão WhatsApp Inteligente', benefit: 'Mensagem pré-preenchida para agilizar' },
      { name: 'Agendamento Online', benefit: 'Fluxo simples para marcar avaliações' },
      { name: 'Automação de Leads', benefit: 'Registro automático de cada contato' },
      { name: 'Integração com CRM', benefit: 'Dados organizados na rotina da equipe' },
      { name: 'Assistentes com IA', benefit: 'Triagem e respostas rápidas 24 horas' },
      { name: 'Formulários Seguros', benefit: 'Captação confiável e sem spam' },
    ],
  },
];

export const CONTACT_CHANNELS_V2: ContactChannelV2[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp Comercial',
    handle: PROFILE_V2.phoneDisplay,
    href: PROFILE_V2.whatsappUrl,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/erickvsalmeida',
    href: 'https://www.linkedin.com/in/erickvsalmeida',
  },
  {
    id: 'phone',
    label: 'Copiar Telefone',
    handle: PROFILE_V2.phoneDisplay,
    href: `tel:+${WHATSAPP_NUMBER}`,
  },
  {
    id: 'github',
    label: 'Portfólio Técnico',
    handle: '@thGhost19',
    href: 'https://github.com/thGhost19',
  },
];
