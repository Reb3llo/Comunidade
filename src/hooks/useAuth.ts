'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { User } from '@/types/post'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar usuário atual
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user.id)
      } else {
        setLoading(false)
      }
    })

    // Escutar mudanças na autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          await fetchUserProfile(session.user.id)
        } else {
          setUser(null)
          setLoading(false)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const fetchUserProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) {
        // Se não existe perfil, criar um básico
        const { data: authUser } = await supabase.auth.getUser()
        if (authUser.user) {
          const basicProfile = {
            id: authUser.user.id,
            name: authUser.user.user_metadata?.full_name || authUser.user.email?.split('@')[0] || 'Usuário',
            avatar: authUser.user.user_metadata?.avatar_url || '/default-avatar.png',
            role: 'Membro'
          }
          setUser(basicProfile)
        }
      } else {
        // Transformar dados do perfil para o formato esperado
        const userProfile = {
          id: data.id,
          name: data.username || 'Usuário',
          avatar: data.avatar_url || '/default-avatar.png',
          role: 'Membro'
        }
        setUser(userProfile)
      }
    } catch (err) {
      console.error('Erro ao buscar perfil:', err)
      // Fallback para dados básicos do auth
      const { data: authUser } = await supabase.auth.getUser()
      if (authUser.user) {
        const basicProfile = {
          id: authUser.user.id,
          name: authUser.user.user_metadata?.full_name || authUser.user.email?.split('@')[0] || 'Usuário',
          avatar: authUser.user.user_metadata?.avatar_url || '/default-avatar.png',
          role: 'Membro'
        }
        setUser(basicProfile)
      }
    } finally {
      setLoading(false)
    }
  }

  const signInWithGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      })
      if (error) throw error
    } catch (err: any) {
      console.error('Erro ao fazer login:', err)
      throw err
    }
  }

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      setUser(null)
      if (typeof window !== 'undefined') {
        window.location.href = '/'
      }
    } catch (err: any) {
      console.error('Erro ao fazer logout:', err)
      throw err
    }
  }

  return {
    user,
    loading,
    signInWithGoogle,
    signOut
  }
}

