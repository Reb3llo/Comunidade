'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Post } from '@/types/post'

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Buscar posts com informações do perfil
  const fetchPosts = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          profiles(username, avatar_url)
        `)
        .order('created_at', { ascending: false })

      if (error) throw error

      setPosts(data || [])
    } catch (err: any) {
      setError(err.message)
      console.error('Erro ao buscar posts:', err)
    } finally {
      setLoading(false)
    }
  }

  // Criar novo post
  const createPost = async (content: string, userId: string) => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .insert([{
          user_id: userId,
          content: content.trim(),
          likes: 0,
          comments: 0
        }])
        .select()
        .single()

      if (error) throw error

      // Buscar o post criado com informações do perfil
      const { data: postWithProfile, error: profileError } = await supabase
        .from('posts')
        .select(`
          *,
          profiles(username, avatar_url)
        `)
        .eq('id', data.id)
        .single()

      if (profileError) throw profileError

      setPosts((prev) => [postWithProfile, ...prev])
      return { data: postWithProfile, error: null }
    } catch (err: any) {
      console.error('Erro ao criar post:', err)
      return { data: null, error: err.message }
    }
  }

  // Incrementar likes
  const incrementLikes = async (postId: string, currentLikes: number) => {
    try {
      const { error } = await supabase
        .from('posts')
        .update({ likes: currentLikes + 1 })
        .eq('id', postId)

      if (error) throw error

      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? { ...post, likes: post.likes + 1 } : post
        )
      )
    } catch (err: any) {
      console.error('Erro ao incrementar likes:', err)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  return {
    posts,
    loading,
    error,
    refetch: fetchPosts,
    createPost,
    incrementLikes
  }
}
