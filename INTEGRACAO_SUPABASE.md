# Integração com Supabase - Comunidade Finance

## 📋 Estrutura do Banco de Dados

### Tabelas Necessárias

#### 1. `profiles` (perfis de usuários)
```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  name TEXT NOT NULL,
  avatar TEXT,
  role TEXT DEFAULT 'Membro',
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 2. `posts` (posts da comunidade)
```sql
CREATE TABLE posts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  category TEXT CHECK (category IN ('Dúvidas', 'Dinâmicas', 'Novidades')),
  likes INTEGER DEFAULT 0,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_posts_author ON posts(author_id);
CREATE INDEX idx_posts_category ON posts(category);
CREATE INDEX idx_posts_created ON posts(created_at DESC);
```

#### 3. `comments` (comentários nos posts)
```sql
CREATE TABLE comments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_comments_post ON comments(post_id);
CREATE INDEX idx_comments_user ON comments(user_id);
```

### Políticas RLS (Row Level Security)

```sql
-- Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Profiles: Todos podem ler, autenticados podem atualizar seu próprio perfil
CREATE POLICY "Perfis são públicos para leitura"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Usuários podem atualizar seu próprio perfil"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Posts: Todos podem ler e criar, autenticados podem atualizar seus próprios posts
CREATE POLICY "Posts são públicos para leitura"
  ON posts FOR SELECT
  USING (true);

CREATE POLICY "Autenticados podem criar posts"
  ON posts FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Autores podem atualizar seus posts"
  ON posts FOR UPDATE
  USING (auth.uid() = author_id);

-- Comments: Todos podem ler, autenticados podem criar
CREATE POLICY "Comentários são públicos para leitura"
  ON comments FOR SELECT
  USING (true);

CREATE POLICY "Autenticados podem criar comentários"
  ON comments FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');
```

### Trigger para criar perfil automaticamente

```sql
-- Função para criar perfil quando usuário se registra
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, avatar)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Usuário'),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

## 🔧 Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

### 2. Configurar OAuth com Google no Supabase

1. Acesse o painel do Supabase
2. Vá em Authentication > Providers
3. Habilite o Google OAuth
4. Configure as credenciais (Client ID e Client Secret)
5. Adicione a URL de callback: `https://seu-projeto.supabase.co/auth/v1/callback`

### 3. Executar SQL no Supabase

1. Acesse o SQL Editor no painel do Supabase
2. Execute os scripts SQL acima na ordem:
   - Criação das tabelas
   - Criação dos índices
   - Criação das políticas RLS
   - Criação da função e trigger

## 🚀 Funcionalidades Implementadas

### ✅ Lista de Features

- [x] Feed de posts real vindo do Supabase
- [x] Hook `usePosts` para buscar e criar posts
- [x] Hook `useComments` para comentários
- [x] Hook `useAuth` para autenticação
- [x] Login com Google no Header
- [x] Exibição de perfil do usuário logado
- [x] Página dinâmica `/post/[id]` com comentários
- [x] Contador de likes funcionando
- [x] Botão de compartilhar (copia link)
- [x] Layout responsivo mantido

### 📁 Estrutura de Arquivos Criados

```
src/
 ├─ hooks/
 │   ├─ useAuth.ts          → Autenticação com Supabase
 │   ├─ usePosts.ts         → CRUD de posts
 │   └─ useComments.ts      → CRUD de comentários
 ├─ types/
 │   └─ post.ts             → Interfaces TypeScript
 ├─ app/
 │   └─ post/
 │      └─ [id]/
 │         └─ page.tsx      → Página de detalhes do post
 └─ components/
     ├─ Header.tsx          → Atualizado com login/logout
     └─ PostCard.tsx        → Atualizado para usar dados reais
```

## 🎯 Como Usar

1. Faça login clicando em "Entrar com Google" no header
2. Navegue pelo feed de posts
3. Clique em um post para ver detalhes e comentários
4. Faça comentários nos posts
5. Use o botão de compartilhar para copiar o link do post

## 🐛 Troubleshooting

### Problema: Dados de autor não aparecem
**Solução**: Verifique se as foreign keys estão configuradas corretamente e se os relacionamentos estão usando `!inner` nas queries.

### Problema: Erro de autenticação
**Solução**: Verifique se as variáveis de ambiente estão configuradas corretamente no `.env.local`.

### Problema: Comentários não aparecem
**Solução**: Verifique se a política RLS está permitindo SELECT na tabela comments.

## 📝 Notas

- O layout original foi mantido e apenas adaptado para dados reais
- Todos os componentes continuam responsivos
- A estrutura de tipos foi criada para facilitar manutenção
- Os hooks são reutilizáveis e podem ser facilmente estendidos





