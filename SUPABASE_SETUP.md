# Configuração do Supabase para Comunidade Peruffo de Finanças

## 📋 Tabelas Necessárias

### 1. Tabela `posts`
```sql
CREATE TABLE posts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0
);
```

### 2. Tabela `profiles`
```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🔒 Políticas RLS (Row Level Security)

### Para a tabela `posts`:
```sql
-- Habilitar RLS
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Permitir leitura pública
CREATE POLICY "Allow read access to posts" ON posts
FOR SELECT USING (true);

-- Permitir criação para usuários autenticados
CREATE POLICY "Allow insert for authenticated users" ON posts
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Permitir atualização para o próprio usuário
CREATE POLICY "Allow update for post owner" ON posts
FOR UPDATE USING (auth.uid() = user_id);
```

### Para a tabela `profiles`:
```sql
-- Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Permitir leitura pública
CREATE POLICY "Allow read access to profiles" ON profiles
FOR SELECT USING (true);

-- Permitir inserção para usuários autenticados
CREATE POLICY "Allow insert for authenticated users" ON profiles
FOR INSERT WITH CHECK (auth.uid() = id);

-- Permitir atualização para o próprio usuário
CREATE POLICY "Allow update for profile owner" ON profiles
FOR UPDATE USING (auth.uid() = id);
```

## 🔧 Função para criar perfil automaticamente

```sql
-- Função para criar perfil automaticamente quando usuário se registra
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para executar a função quando um novo usuário é criado
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
```

## 🚀 Configuração de Autenticação

1. **Habilitar Google OAuth**:
   - Vá para Authentication > Providers
   - Habilite Google
   - Configure Client ID e Client Secret do Google

2. **Configurar URLs de redirecionamento**:
   - Site URL: `http://localhost:3000` (desenvolvimento)
   - Redirect URLs: `http://localhost:3000/**`

## 📝 Variáveis de Ambiente

Adicione ao seu arquivo `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
```

## ✅ Verificação

Após configurar tudo:

1. Execute as queries SQL acima no SQL Editor do Supabase
2. Configure as variáveis de ambiente
3. Teste a autenticação com Google
4. Verifique se os posts são criados corretamente
5. Teste o feed em tempo real

## 🔍 Troubleshooting

- **Erro de RLS**: Verifique se as políticas estão ativas
- **Erro de relacionamento**: Confirme se as foreign keys estão corretas
- **Erro de autenticação**: Verifique as configurações do Google OAuth
- **Erro de realtime**: Confirme se o realtime está habilitado para as tabelas




