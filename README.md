# 🏦 Comunidade Peruffo de Finanças

Uma plataforma moderna de comunidade financeira construída com Next.js 14, TypeScript, TailwindCSS e Supabase.

## ✨ Funcionalidades

- 🔐 **Autenticação com Google** - Login seguro via OAuth
- 📝 **Criação de Posts** - Usuários podem compartilhar conteúdo
- ❤️ **Sistema de Likes** - Interação com posts da comunidade
- 💬 **Contador de Comentários** - Visualização de engajamento
- ⚡ **Feed em Tempo Real** - Atualizações instantâneas via Supabase Realtime
- 📱 **Design Responsivo** - Interface moderna e mobile-first
- 🎨 **UI Components** - Interface limpa com shadcn/ui

## 🚀 Tecnologias

- **Frontend**: Next.js 14, TypeScript, TailwindCSS
- **UI Components**: shadcn/ui, Radix UI
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **Autenticação**: Google OAuth via Supabase Auth
- **Animações**: Framer Motion

## 📋 Pré-requisitos

- Node.js 18+ 
- Conta no Supabase
- Projeto Google Cloud configurado para OAuth

## 🛠️ Instalação

1. **Clone o repositório**
```bash
git clone <seu-repositorio>
cd finance-community
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure o Supabase**
   - Crie um projeto no [Supabase](https://supabase.com)
   - Execute as queries SQL do arquivo `SUPABASE_SETUP.md`
   - Configure a autenticação Google OAuth

4. **Configure as variáveis de ambiente**
```bash
cp .env.example .env.local
```

Adicione suas credenciais:
```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
```

5. **Execute o projeto**
```bash
npm run dev
```

Acesse `http://localhost:3000`

## 🏗️ Estrutura do Projeto

```
src/
├── app/                 # App Router do Next.js
│   ├── page.tsx        # Página principal
│   └── layout.tsx      # Layout global
├── components/         # Componentes React
│   ├── ui/            # Componentes base (shadcn/ui)
│   ├── NewPost.tsx    # Criação de posts
│   ├── Feed.tsx       # Feed de posts
│   └── ...
├── hooks/             # Custom hooks
│   ├── useAuth.ts     # Autenticação
│   └── usePosts.ts    # Gerenciamento de posts
├── lib/               # Utilitários
│   ├── supabaseClient.ts
│   └── utils.ts
└── types/             # Definições TypeScript
    └── post.ts
```

## 🗄️ Estrutura do Banco de Dados

### Tabela `posts`
- `id` (UUID) - Chave primária
- `user_id` (UUID) - Referência ao usuário
- `content` (TEXT) - Conteúdo do post
- `created_at` (TIMESTAMP) - Data de criação
- `likes` (INTEGER) - Número de curtidas
- `comments` (INTEGER) - Número de comentários

### Tabela `profiles`
- `id` (UUID) - Chave primária (FK para auth.users)
- `username` (TEXT) - Nome de usuário único
- `avatar_url` (TEXT) - URL do avatar
- `created_at` (TIMESTAMP) - Data de criação

## 🔒 Segurança

- **Row Level Security (RLS)** habilitado em todas as tabelas
- **Políticas de acesso** configuradas para proteger dados
- **Autenticação obrigatória** para criar posts
- **Validação de dados** no frontend e backend

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático

### Outras plataformas
- Configure as variáveis de ambiente
- Build: `npm run build`
- Start: `npm start`

## 🔧 Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento
npm run build    # Build de produção
npm run start    # Servidor de produção
npm run lint     # Verificação de código
```

## 📈 Próximas Funcionalidades

- [ ] Sistema de comentários completo
- [ ] Página de perfil individual
- [ ] Sistema de ranking de membros
- [ ] Categorização de posts
- [ ] Notificações em tempo real
- [ ] Moderação de conteúdo

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou suporte, abra uma issue no repositório ou entre em contato através dos canais da comunidade.

---

**Desenvolvido com ❤️ para a Comunidade Peruffo de Finanças**# Comunidade
