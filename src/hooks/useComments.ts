'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Comment } from '@/types/post'

export function useComments(postId: string) {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Buscar comentários com informações do autor
  const fetchComments = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('comments')
        .select(`
          *,
          author:profiles!inner (
            id,
            name,
            avatar,
            role
          )
        `)
        .eq('post_id', postId)
        .order('created_at', { ascending: true })

      if (error) throw error

      // Transformar dados para o formato esperado
      const formattedComments = data.map((comment: any) => {
        const author = Array.isArray(comment.author) 
          ? comment.author[0] 
          : comment.author
        
        return {
          ...comment,
          author
        }
      })

      setComments(formattedComments)
    } catch (err: any) {
      setError(err.message)
      console.error('Erro ao buscar comentários:', err)
    } finally {
      setLoading(false)
    }
  }

  // Adicionar comentário
  const addComment = async (content: string, userId: string) => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .insert([{
          post_id: postId,
          user_id: userId,
          content
        }])
        .select()
        .single()

      if (error) throw error

      // Buscar o comentário criado com informações do autor
      const { data: commentWithAuthor, error: authorError } = await supabase
        .from('comments')
        .select(`
          *,
          author:profiles!inner (
            id,
            name,
            avatar,
            role
          )
        `)
        .eq('id', data.id)
        .single()

      if (authorError) throw authorError

      const author = Array.isArray(commentWithAuthor.author) 
        ? commentWithAuthor.author[0] 
        : commentWithAuthor.author

      const formattedComment = {
        ...commentWithAuthor,
        author
      }

      setComments((prev) => [...prev, formattedComment])
      return { data: formattedComment, error: null }
    } catch (err: any) {
      console.error('Erro ao adicionar comentário:', err)
      return { data: null, error: err.message }
    }
  }

  useEffect(() => {
    if (postId) {
      fetchComments()
    }
  }, [postId])

  return {
    comments,
    loading,
    error,
    refetch: fetchComments,
    addComment
  }
}
