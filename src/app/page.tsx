'use client'

import { useEffect, useState } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import Sidebar from '@/components/Sidebar'
import ProfileCard from '@/components/ProfileCard'
import MembersList from '@/components/MembersList'
import NewPost from '@/components/NewPost'
import Feed from '@/components/Feed'
import { motion } from 'framer-motion'
import { useAuth } from '@/hooks/useAuth'

export default function Home() {
  const supabase = createClientComponentClient()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const { user: authUser } = useAuth()
  const [refetchSignal, setRefetchSignal] = useState(0);

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        setUser(user)
      } catch (error) {
        console.error('Erro ao buscar usuário:', error)
      } finally {
        setLoading(false)
      }
    }

    getUser()
  }, [supabase.auth])

  // Se não há usuário logado, mostrar mensagem
  if (!loading && !user) {
    return (
      <div className="flex min-h-screen">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-gray-900">
              Bem-vindo à Comunidade Peruffo de Finanças
            </h1>
            <p className="text-gray-600 max-w-md">
              Faça login para participar da comunidade, criar posts, curtir e comentar.
            </p>
            <div className="mt-6">
              <button
                onClick={async () => {
                  const supabase = createClientComponentClient()
                  await supabase.auth.signInWithOAuth({
                    provider: 'google',
                    options: { redirectTo: `${window.location.origin}/auth/callback` }
                  })
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Fazer Login
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Se está carregando
  if (loading) {
    return (
      <div className="flex min-h-screen">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando...</p>
          </div>
        </div>
      </div>
    )
  }

  const currentUser = {
    id: authUser?.id || user?.id,
    name: authUser?.name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Usuário',
    avatar: authUser?.avatar || user?.user_metadata?.avatar_url || '/default-avatar.png',
    role: authUser?.role || 'Membro',
    points: authUser?.points ?? 0,
    rank: authUser?.rank ?? 0,
    postsCount: authUser?.postsCount ?? 0,
    commentsCount: authUser?.commentsCount ?? 0,
  }

  const topMembers: any[] = []

  return (
    <div className="flex min-h-screen">
      {/* Sidebar - Hidden on mobile, visible on desktop */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Feed Section */}
        <div className="flex-1 p-4 lg:p-6 space-y-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-xl lg:text-2xl font-bold">Feed da Comunidade</h1>
            </div>

            {/* Componente para criar novos posts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <NewPost user={currentUser} onPostCreated={() => setRefetchSignal((v) => v + 1)} />
            </motion.div>

            {/* Feed de posts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Feed refetchSignal={refetchSignal} />
            </motion.div>
          </div>
        </div>

        {/* Right Sidebar - Profile and Members */}
        <div className="lg:w-80 p-4 lg:p-6 space-y-6 bg-muted/30">
          <ProfileCard user={currentUser} />
          <MembersList members={topMembers} />
        </div>
      </div>
    </div>
  )
}
