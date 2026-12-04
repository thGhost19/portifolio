export type ProjectCategory = 'all' | 'web' | 'saas' | 'systems';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  status: 'live' | 'case-study' | 'slot';
  summary: string;
  challenge: string;
  solution: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  metrics: ProjectMetric[];
  accent: 'emerald' | 'sky' | 'amber';
}

/**
 * Estrutura centralizada de projetos.
 * Para adicionar ou atualizar um projeto, edite apenas este array.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'bem-viver',
    slug: 'bem-viver-lar-de-idosos',
    title: 'Bem Viver — Lar de Idosos',
    client: 'Instituição Bem Viver',
    year: '2025',
    category: 'web',
    featured: true,
    status: 'live',
    summary:
      'Desenvolvimento completo da presença digital e interface institucional da instituição, priorizando acessibilidade, confiança, clareza na navegação para familiares e performance mobile-first.',
    challenge:
      'Familiares que buscam acolhimento para idosos precisam encontrar informações sobre estrutura, cuidados médicos e canais de visitação com rapidez, legibilidade impecável e zero barreiras no celular.',
    solution:
      'Arquitetura front-end leve em React com hierarquia tipográfica de alto contraste, fluxo direto para agendamento de visitas, otimização de carregamento mobile-first e identidade visual acolhedora.',
    tags: ['React', 'UI/UX', 'Performance', 'Responsive Design'],
    liveUrl: 'https://bemviver-livid.vercel.app/',
    metrics: [
      { label: 'Mobile-First', value: '100%' },
      { label: 'Acessibilidade', value: 'WCAG AA' },
      { label: 'Carregamento', value: '< 1.2s' },
    ],
    accent: 'emerald',
  },
  {
    id: 'aura-odontologia',
    slug: 'aura-odontologia',
    title: 'Aura Odontologia',
    client: 'Clínica Boutique de Odontologia Estética',
    year: '2026',
    category: 'web',
    featured: true,
    status: 'live',
    summary:
      'Site institucional e de conversão para clínica boutique de odontologia estética, combinando design editorial sofisticado, animações fluidas e jornada direta para agendamento de avaliações.',
    challenge:
      'Transmitir sofisticação clínica, confiança e autoridade estética já nos primeiros segundos, mantendo leveza no carregamento e clareza nos canais de agendamento no celular.',
    solution:
      'Interface de alta precisão em React, TypeScript, Tailwind CSS e Framer Motion com hierarquia visual editorial, micro-interações 60fps e arquitetura mobile-first focada em conversão.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'UI/UX'],
    liveUrl: 'https://aura-odontologia-chi.vercel.app',
    repoUrl: 'https://github.com/thGhost19/aura-odontologia',
    metrics: [
      { label: 'Design', value: 'Editorial UI' },
      { label: 'Animações', value: '60fps' },
      { label: 'Mobile-First', value: '100%' },
    ],
    accent: 'sky',
  },
  {
    id: 'os-management-slot',
    slug: 'sistema-gestao-os',
    title: 'Sistema de Gestão de Ordens de Serviço (OS)',
    client: 'Operação Técnica & Field Service',
    year: '2025',
    category: 'systems',
    status: 'slot',
    summary:
      'Plataforma full-stack para controle ponta a ponta de ordens de serviço, SLA de atendimento, alocação de técnicos, histórico de manutenção e faturamento automatizado.',
    challenge:
      'Planilhas dispersas e aprovações manuais geravam atrasos em chamados técnicos e falta de rastreabilidade sobre peças e prazos.',
    solution:
      'Fluxo de estados auditável, dashboard em tempo real com filtros instantâneos, notificações automatizadas e relatórios operacionais exportáveis. (Slot pronto para conectar link ou case detalhado).',
    tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'AWS'],
    metrics: [
      { label: 'SLA Visibility', value: 'Real-time' },
      { label: 'Automação', value: 'Status & Alerts' },
    ],
    accent: 'sky',
  },
  {
    id: 'saas-lims-slot',
    slug: 'plataforma-saas-lims',
    title: 'Plataforma SaaS / LIMS Laboratorial',
    client: 'Arquitetura Multi-Tenant',
    year: '2025',
    category: 'saas',
    status: 'slot',
    summary:
      'Sistema de gestão laboratorial multi-tenant para rastreamento de amostras, validação de laudos, controle de qualidade e automação de rotinas analíticas assistida por IA.',
    challenge:
      'Garantir integridade de dados regulatórios, isolamento por tenant e alta produtividade para analistas que operam centenas de amostras por turno.',
    solution:
      'Interface orientada a atalhos de teclado, auditoria imutável de eventos, filas assíncronas na AWS e assistente de conferência inteligente. (Slot pronto para conectar link ou case detalhado).',
    tags: ['SaaS', 'Multi-Tenant', 'Cloud AWS', 'AI Workflows'],
    metrics: [
      { label: 'Isolamento', value: 'Multi-Tenant' },
      { label: 'Audit Trail', value: '100% Logs' },
    ],
    accent: 'amber',
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'web', label: 'Institucional & UI' },
  { id: 'systems', label: 'Gestão & OS' },
  { id: 'saas', label: 'SaaS / LIMS' },
];
