export interface Post {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    role: string;
  };
  category: 'Dúvidas' | 'Dinâmicas' | 'Novidades';
  createdAt: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  tags: string[];
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: string;
  points: number;
  rank: number;
  postsCount: number;
  commentsCount: number;
}

export const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Como começar a investir com pouco dinheiro?',
    content: 'Estou começando minha jornada nos investimentos e gostaria de dicas de como começar com R$ 100 por mês. Quais são as melhores opções para iniciantes?',
    author: {
      id: '1',
      name: 'Ana Silva',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      role: 'Membro Sênior'
    },
    category: 'Dúvidas',
    createdAt: '2024-01-15T10:30:00Z',
    likes: 24,
    comments: 8,
    isLiked: false,
    tags: ['investimentos', 'iniciante', 'renda-fixa']
  },
  {
    id: '2',
    title: 'Workshop: Análise Fundamentalista',
    content: 'Pessoal, organizei um workshop gratuito sobre análise fundamentalista para o próximo sábado. Vamos analisar algumas empresas juntos e aprender na prática!',
    author: {
      id: '2',
      name: 'Carlos Mendes',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      role: 'Analista Financeiro'
    },
    category: 'Dinâmicas',
    createdAt: '2024-01-14T15:45:00Z',
    likes: 42,
    comments: 15,
    isLiked: true,
    tags: ['workshop', 'análise', 'fundamentalista']
  },
  {
    id: '3',
    title: 'Nova funcionalidade: Calculadora de Juros Compostos',
    content: 'Acabamos de lançar uma nova calculadora de juros compostos na plataforma! Agora vocês podem simular diferentes cenários de investimento de forma mais precisa.',
    author: {
      id: '3',
      name: 'Equipe Finance Community',
      avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
      role: 'Admin'
    },
    category: 'Novidades',
    createdAt: '2024-01-13T09:20:00Z',
    likes: 67,
    comments: 12,
    isLiked: false,
    tags: ['ferramenta', 'calculadora', 'juros-compostos']
  },
  {
    id: '4',
    title: 'Dúvida sobre diversificação de carteira',
    content: 'Tenho uma carteira com 70% em renda fixa e 30% em ações. Estou pensando em adicionar fundos imobiliários. O que vocês acham dessa estratégia?',
    author: {
      id: '4',
      name: 'Marina Costa',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      role: 'Investidora'
    },
    category: 'Dúvidas',
    createdAt: '2024-01-12T14:15:00Z',
    likes: 18,
    comments: 6,
    isLiked: false,
    tags: ['diversificação', 'carteira', 'fii']
  },
  {
    id: '5',
    title: 'Desafio: 30 dias de educação financeira',
    content: 'Vamos fazer um desafio de 30 dias focado em educação financeira! Cada dia teremos uma tarefa diferente. Quem topa participar?',
    author: {
      id: '5',
      name: 'Roberto Santos',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      role: 'Educador Financeiro'
    },
    category: 'Dinâmicas',
    createdAt: '2024-01-11T11:30:00Z',
    likes: 89,
    comments: 34,
    isLiked: true,
    tags: ['desafio', 'educação', '30-dias']
  },
  {
    id: '6',
    title: 'Atualização: Novos indicadores econômicos',
    content: 'Acompanhem os novos indicadores econômicos que adicionamos ao dashboard. Agora vocês podem acompanhar inflação, PIB e outros dados em tempo real.',
    author: {
      id: '3',
      name: 'Equipe Finance Community',
      avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
      role: 'Admin'
    },
    category: 'Novidades',
    createdAt: '2024-01-10T16:00:00Z',
    likes: 35,
    comments: 9,
    isLiked: false,
    tags: ['indicadores', 'economia', 'dashboard']
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Ana Silva',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    role: 'Membro Sênior',
    points: 2450,
    rank: 1,
    postsCount: 23,
    commentsCount: 156
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'Analista Financeiro',
    points: 2180,
    rank: 2,
    postsCount: 18,
    commentsCount: 203
  },
  {
    id: '3',
    name: 'Equipe Finance Community',
    avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
    role: 'Admin',
    points: 1950,
    rank: 3,
    postsCount: 45,
    commentsCount: 89
  },
  {
    id: '4',
    name: 'Marina Costa',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'Investidora',
    points: 1720,
    rank: 4,
    postsCount: 12,
    commentsCount: 98
  },
  {
    id: '5',
    name: 'Roberto Santos',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'Educador Financeiro',
    points: 1580,
    rank: 5,
    postsCount: 15,
    commentsCount: 134
  }
];

