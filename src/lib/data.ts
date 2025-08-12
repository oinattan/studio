import type { LucideIcon } from 'lucide-react';
import { Cpu, Code, Database, Network, PenTool } from 'lucide-react';

export interface Project {
  id: string;
  name: string;
  description: string;
  accessLink: string;
  previewImage: string;
  aiHint: string;
  disciplineId: string;
}

export interface Discipline {
  id: string;
  name: string;
  description: string;
  Icon: LucideIcon;
}

export const disciplines: Discipline[] = [
  {
    id: 'backend',
    name: 'Desenvolvimento Backend',
    description: 'Foco em APIs, bancos de dados e lógica de servidor para construir a espinha dorsal de aplicações robustas.',
    Icon: Database,
  },
  {
    id: 'frontend',
    name: 'Desenvolvimento Frontend',
    description: 'Criação de interfaces de usuário interativas e responsivas com as tecnologias mais modernas da web.',
    Icon: Code,
  },
  {
    id: 'devops',
    name: 'Infraestrutura e DevOps',
    description: 'Automação de processos, CI/CD, e gerenciamento de infraestrutura na nuvem para garantir a escalabilidade e confiabilidade.',
    Icon: Network,
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    description: 'Design de interfaces centradas no usuário, prototipagem e criação de experiências digitais intuitivas e agradáveis.',
    Icon: PenTool,
  },
  {
    id: 'ai-ml',
    name: 'Inteligência Artificial',
    description: 'Exploração de modelos de machine learning e inteligência artificial para criar soluções inovadoras e inteligentes.',
    Icon: Cpu,
  },
];

export const projects: Project[] = [
  {
    id: 'proj-1',
    name: 'API de E-commerce',
    description: 'Uma API RESTful completa para uma plataforma de e-commerce, com autenticação, catálogo de produtos e processamento de pedidos.',
    accessLink: '#',
    previewImage: 'https://placehold.co/600x400.png',
    aiHint: 'api ecommerce',
    disciplineId: 'backend',
  },
  {
    id: 'proj-2',
    name: 'Sistema de Gerenciamento de Conteúdo',
    description: 'Backend para um CMS headless permitindo a criação e gestão de conteúdo de forma flexível.',
    accessLink: '#',
    previewImage: 'https://placehold.co/600x400.png',
    aiHint: 'cms content',
    disciplineId: 'backend',
  },
  {
    id: 'proj-3',
    name: 'Dashboard de Análise de Dados',
    description: 'Aplicação web interativa com React e D3.js para visualização de dados em tempo real.',
    accessLink: '#',
    previewImage: 'https://placehold.co/600x400.png',
    aiHint: 'dashboard analytics',
    disciplineId: 'frontend',
  },
  {
    id: 'proj-4',
    name: 'Landing Page Responsiva',
    description: 'Uma landing page moderna e otimizada para conversão, construída com Next.js e Tailwind CSS.',
    accessLink: '#',
    previewImage: 'https://placehold.co/600x400.png',
    aiHint: 'website landing',
    disciplineId: 'frontend',
  },
  {
    id: 'proj-5',
    name: 'Pipeline de CI/CD para App Node.js',
    description: 'Configuração de um pipeline automatizado com GitHub Actions para build, teste e deploy de uma aplicação Node.js na AWS.',
    accessLink: '#',
    previewImage: 'https://placehold.co/600x400.png',
    aiHint: 'cloud infrastructure',
    disciplineId: 'devops',
  },
    {
    id: 'proj-6',
    name: 'Protótipo de App de Finanças',
    description: 'Protótipo de alta fidelidade no Figma para um aplicativo de gerenciamento financeiro pessoal.',
    accessLink: '#',
    previewImage: 'https://placehold.co/600x400.png',
    aiHint: 'app prototype',
    disciplineId: 'ui-ux',
  },
  {
    id: 'proj-7',
    name: 'Sistema de Design System',
    description: 'Criação de um Design System com Storybook para garantir consistência visual e reuso de componentes.',
    accessLink: '#',
    previewImage: 'https://placehold.co/600x400.png',
    aiHint: 'design system',
    disciplineId: 'ui-ux',
  },
  {
    id: 'proj-8',
    name: 'Modelo de Classificação de Imagens',
    description: 'Treinamento e deploy de um modelo de machine learning para classificar imagens com TensorFlow e Flask.',
    accessLink: '#',
    previewImage: 'https://placehold.co/600x400.png',
    aiHint: 'machine learning',
    disciplineId: 'ai-ml',
  }
];
