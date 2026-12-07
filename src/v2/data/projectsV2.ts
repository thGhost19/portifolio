export type ProjectCategoryV2 =
  | 'all'
  | 'clinics'
  | 'institutional'
  | 'systems';

export interface ProjectMetricV2 {
  label: string;
  value: string;
}

export interface ProjectItemV2 {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: string;
  categories: Exclude<ProjectCategoryV2, 'all'>[];
  featured?: boolean;
  badgeLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  tags: string[];
  liveUrl?: string;
  metrics: ProjectMetricV2[];
}

export const PROJECTS_V2: ProjectItemV2[] = [
  {
    id: 'aura-odontologia',
    slug: 'aura-odontologia',
    title: 'Aura Odontologia',
    client: 'Clínica Boutique de Odontologia Estética',
    year: '2026',
    categories: ['clinics', 'institutional'],
    featured: true,
    badgeLabel: 'Projeto em Destaque',
    summary:
      'Presença digital editorial e página de conversão desenvolvidas para posicionar a clínica no segmento premium e transformar visitas no computador e no celular em avaliações agendadas.',
    challenge:
      'Transmitir sofisticação clínica, confiança e autoridade estética já nos primeiros segundos, tornando o agendamento simples, rápido e sem barreiras em qualquer tela.',
    solution:
      'Design editorial exclusivo com hierarquia visual clara, leitura confortável em monitores e celulares, transições suaves e chamadas estratégicas conectadas diretamente ao WhatsApp da clínica.',
    tags: ['Clínica Premium', 'Alta Conversão', 'Desktop & Mobile', 'Agendamento Rápido'],
    liveUrl: 'https://aura-odontologia-chi.vercel.app',
    metrics: [
      { label: 'Posicionamento', value: 'Editorial' },
      { label: 'Fluidez Visual', value: 'Instantânea' },
      { label: 'Responsivo', value: 'Desktop & Mobile' },
    ],
  },
  {
    id: 'agendamento-clinicas',
    slug: 'agendamento-clinicas-whatsapp-ia',
    title: 'Agendamento Inteligente para Clínicas',
    client: 'Concierge WhatsApp com IA & Agenda da Recepção',
    year: '2026',
    categories: ['clinics', 'systems'],
    featured: true,
    badgeLabel: 'Automação & IA ao Vivo',
    summary:
      'Experiência interativa de atendimento automatizado com IA no WhatsApp integrado em tempo real à agenda da recepção — qualifica pacientes, sugere horários livres e confirma consultas 24h por dia.',
    challenge:
      'Clínicas perdem pacientes quando o WhatsApp demora para responder fora do horário comercial ou quando a recepção fica sobrecarregada confirmando horários manualmente.',
    solution:
      'Assistente inteligente treinado para conversar de forma natural, consultar disponibilidade em tempo real e registrar agendamentos direto no painel da recepção sem fricção.',
    tags: ['Automação WhatsApp', 'Atendimento com IA', 'Agenda em Tempo Real', 'Clínicas'],
    liveUrl: 'https://agendamentoclinicas.vercel.app/',
    metrics: [
      { label: 'Atendimento', value: '24/7 com IA' },
      { label: 'Sincronização', value: 'Tempo Real' },
      { label: 'Experiência', value: 'Desktop & Mobile' },
    ],
  },
  {
    id: 'bem-viver',
    slug: 'bem-viver-lar-de-idosos',
    title: 'Bem Viver — Lar de Idosos',
    client: 'Instituição Bem Viver',
    year: '2026',
    categories: ['clinics', 'institutional'],
    featured: true,
    badgeLabel: 'Projeto em Destaque',
    summary:
      'Criação completa da presença digital da instituição, priorizando acolhimento, confiança imediata para familiares, facilidade de leitura e agendamento rápido de visitas.',
    challenge:
      'Familiares que buscam acolhimento para idosos precisam encontrar informações sobre estrutura, cuidados e canais de visitação com rapidez, clareza e total segurança em qualquer dispositivo.',
    solution:
      'Interface acolhedora e objetiva com alto contraste de leitura, navegação intuitiva em computador e celular, carregamento ultrarrápido e contato direto via WhatsApp para agendar visitas.',
    tags: ['Institucional', 'Confiança & Clareza', 'Acessibilidade', 'Desktop & Mobile'],
    liveUrl: 'https://bemviver-livid.vercel.app/',
    metrics: [
      { label: 'Responsivo', value: 'Desktop & Mobile' },
      { label: 'Acessibilidade', value: 'Alto Contraste' },
      { label: 'Abertura', value: '< 1.2s' },
    ],
  },
  {
    id: 'os-management',
    slug: 'sistema-gestao-os',
    title: 'Sistema de Gestão de Ordens de Serviço',
    client: 'Operação Técnica & Atendimento em Campo',
    year: '2026',
    categories: ['systems'],
    badgeLabel: 'Solução Corporativa',
    summary:
      'Plataforma sob medida para centralizar ordens de serviço, prazos de atendimento, alocação de equipes, histórico de clientes e faturamento sem depender de planilhas.',
    challenge:
      'Planilhas dispersas e controles manuais geravam atrasos em chamados, retrabalho da equipe e falta de visibilidade sobre o andamento de cada atendimento.',
    solution:
      'Painel organizado em tempo real com status claros, alertas automáticos para a operação e relatórios gerenciais que profissionalizam o atendimento ao cliente.',
    tags: ['Gestão Operacional', 'Controle de Prazos', 'Automação', 'Painel Web'],
    metrics: [
      { label: 'Visibilidade', value: 'Tempo Real' },
      { label: 'Falhas Manuais', value: 'Redução Real' },
    ],
  },
  {
    id: 'saas-lims',
    slug: 'plataforma-gestao-laboratorial',
    title: 'Plataforma de Gestão Laboratorial (LIMS)',
    client: 'Operação Multi-Unidades & Controle de Qualidade',
    year: '2026',
    categories: ['clinics', 'systems'],
    badgeLabel: 'Solução Corporativa',
    summary:
      'Sistema completo para rastreamento de amostras, emissão organizada de laudos, controle de qualidade e automação de rotinas administrativas em clínicas e laboratórios.',
    challenge:
      'Garantir rastreabilidade segura de informações sensíveis e dar agilidade para equipes que lidam com alto volume de atendimentos e exames diariamente.',
    solution:
      'Fluxo de trabalho limpo, histórico auditável de cada etapa e automações inteligentes que reduzem tarefas repetitivas e elevam o padrão de entrega da operação.',
    tags: ['Saúde & Laboratórios', 'Segurança de Dados', 'Automação IA', 'Multi-Unidades'],
    metrics: [
      { label: 'Rastreabilidade', value: '100% Auditável' },
      { label: 'Produtividade', value: 'Rotina Ágil' },
    ],
  },
];

export const PROJECT_CATEGORIES_V2: { id: ProjectCategoryV2; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'clinics', label: 'Clínicas & Saúde' },
  { id: 'institutional', label: 'Institucional' },
  { id: 'systems', label: 'Sistemas & Gestão' },
];
