export interface NavItem {
  id: string;
  label: string;
}

export interface ExpertisePillar {
  id: 'fullstack' | 'cloud' | 'ai';
  index: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string }[];
  capabilities: string[];
}

export interface TechCategory {
  id: 'frontend' | 'cloud' | 'ai';
  label: string;
  description: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface SocialLink {
  id: 'whatsapp' | 'github' | 'linkedin' | 'email';
  label: string;
  handle: string;
  href: string;
}

const WHATSAPP_NUMBER = '5554984480509';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá Érick! Vi seu portfólio e gostaria de conversar sobre um projeto.',
);

export const PROFILE = {
  name: 'Érick Vinicius',
  role: 'Software Engineer II',
  specialty: 'Full-Stack, Cloud & AI Automation',
  headline: 'Engenharia de software com precisão de interface e escala em nuvem.',
  summary:
    'Engenheiro de Software focado em arquitetura escalável, interfaces de alto refinamento (UI/UX), infraestrutura em nuvem (AWS) e automação inteligente de processos com IA. Construo sistemas robustos de ponta a ponta e produtos digitais com obsessão por performance e experiência do usuário.',
  status: 'Disponível para projetos & consultoria',
  location: 'Brasil · Remoto Global',
  phoneRaw: WHATSAPP_NUMBER,
  phoneDisplay: '+55 (54) 98448-0509',
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
  // Substitua pelo seu e-mail pessoal ou domínio próprio quando configurar
  email: 'contato@erickvinicius.dev',
  avatarUrl: '/profile.jpeg',
  highlights: [
    { value: 'Full-Stack', label: 'Arquitetura End-to-End' },
    { value: 'AWS', label: 'Cloud & Observabilidade' },
    { value: 'AI Agents', label: 'Automação Operacional' },
    { value: '60fps', label: 'Refinamento UI/UX' },
  ],
} as const;

export const KINETIC_TOKENS = [
  'REACT 19',
  'TYPESCRIPT STRICT',
  'UI/UX DESIGN SYSTEMS',
  'AWS CLOUD ARCHITECTURE',
  'AI AGENTS & LLMS',
  '60FPS SPRING PHYSICS',
  'MOBILE-FIRST ENGINEERING',
  'ZERO-DOWNTIME CI/CD',
] as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Início' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projetos' },
  { id: 'lab', label: 'Lab' },
  { id: 'stack', label: 'Stack' },
];

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'fullstack',
    index: '01',
    title: 'Engenharia Full-Stack & UI/UX',
    subtitle: 'Design Systems & Sistemas Web',
    description:
      'Criação de interfaces responsivas, sistemas web completos e design systems focados em conversão, acessibilidade e usabilidade sem fricção.',
    metrics: [
      { label: 'Core Web Vitals', value: '98+' },
      { label: 'Design Precision', value: '1px' },
    ],
    capabilities: [
      'React & TypeScript Estrito',
      'Micro-interações 60fps',
      'Design Systems Escaláveis',
      'APIs REST & GraphQL',
    ],
  },
  {
    id: 'cloud',
    index: '02',
    title: 'Cloud & Infraestrutura (AWS)',
    subtitle: 'Produção, CI/CD & Escala',
    description:
      'Arquitetura resiliente, pipelines automatizados de deploy, alta disponibilidade e observabilidade completa em ambientes críticos de produção.',
    metrics: [
      { label: 'Uptime Target', value: '99.95%' },
      { label: 'Deploy Flow', value: 'Zero-Downtime' },
    ],
    capabilities: [
      'ECS, Lambda & S3/CloudFront',
      'CI/CD & IaC (Terraform/CDK)',
      'Logs, Métricas & Tracing',
      'Segurança & IAM Least-Privilege',
    ],
  },
  {
    id: 'ai',
    index: '03',
    title: 'Automação de Processos & IA',
    subtitle: 'LLMs, Agentes & Workflows',
    description:
      'Fluxos automatizados, integração de LLMs e agentes autônomos desenhados para eliminar gargalos operacionais e multiplicar a velocidade de entrega.',
    metrics: [
      { label: 'Gargalo Manual', value: '-70%' },
      { label: 'Orquestração', value: 'Event-Driven' },
    ],
    capabilities: [
      'Agentes & Tool Calling',
      'Pipelines RAG & Extração',
      'Webhooks & Orquestração',
      'Avaliação & Guardrails',
    ],
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    description: 'Interfaces rápidas, tipadas e orientadas a micro-interações precisas.',
    items: [
      { name: 'React 19', role: 'UI Architecture' },
      { name: 'TypeScript', role: 'Strict Type Safety' },
      { name: 'Next.js / Vite', role: 'SSR & Build Tooling' },
      { name: 'Tailwind CSS', role: 'Design Tokens & Layout' },
      { name: 'Framer Motion', role: 'Spring Physics & Scroll' },
      { name: 'Radix / Accessibility', role: 'WAI-ARIA Primitives' },
    ],
  },
  {
    id: 'cloud',
    label: 'Backend & AWS',
    description: 'Serviços distribuídos, persistência confiável e infraestrutura observável.',
    items: [
      { name: 'Node.js / TypeScript', role: 'API & Workers' },
      { name: 'PostgreSQL / Prisma', role: 'Relational Modeling' },
      { name: 'AWS (EC2, ECS, Lambda)', role: 'Compute & Serverless' },
      { name: 'AWS S3 & CloudFront', role: 'Edge Delivery & Storage' },
      { name: 'Docker & GitHub Actions', role: 'Containers & CI/CD' },
      { name: 'Redis & Queues (SQS)', role: 'Caching & Async Jobs' },
    ],
  },
  {
    id: 'ai',
    label: 'IA & Automação',
    description: 'Integração prática de modelos de linguagem em fluxos reais de negócio.',
    items: [
      { name: 'OpenAI / Anthropic / Gemini', role: 'LLM Orchestration' },
      { name: 'AI Agents & Function Calling', role: 'Autonomous Workflows' },
      { name: 'RAG & Embeddings', role: 'Semantic Retrieval' },
      { name: 'Python / FastAPI', role: 'AI Microservices' },
      { name: 'n8n & Event Webhooks', role: 'Process Automation' },
      { name: 'Prompt Eval & Telemetry', role: 'Reliability & Latency' },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: PROFILE.phoneDisplay,
    href: PROFILE.whatsappUrl,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@thGhost19',
    href: 'https://github.com/thGhost19',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/erickvsalmeida',
    href: 'https://www.linkedin.com/in/erickvsalmeida',
  },
  {
    id: 'email',
    label: 'Telefone / Copiar',
    handle: PROFILE.phoneDisplay,
    href: `tel:+${WHATSAPP_NUMBER}`,
  },
];
