'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Heart, Share2, Send } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { useComments } from '@/hooks/useComments'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabaseClient'
import { Post } from '@/types/post'
import { motion } from 'framer-motion'

export default function PostPage() {
  const params = useParams()
  const router = useRouter()
  const postId = params.id as string
  const { comments, loading: commentsLoading, addComment } = useComments(postId)
  const { user } = useAuth()
  
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [newComment, setNewComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchPost()
  }, [postId])

  const fetchPost = async () => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          author:profiles!inner (
            id,
            name,
            avatar,
            role
          )
        `)
        .eq('id', postId)
        .single()

      if (error) throw error

      setPost({
        ...data,
        author: data.author[0] || data.author
      })
    } catch (err) {
      console.error('Erro ao buscar post:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !user) return

    setSubmitting(true)
    try {
      await addComment(newComment, user.id)
      setNewComment('')
    } catch (err) {
      console.error('Erro ao adicionar comentário:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleShare = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Carregando...</div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Post não encontrado</h2>
          <Button onClick={() => router.push('/')}>Voltar ao Feed</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="mb-4"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Voltar
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={post.author?.avatar || ''} />
                  <AvatarFallback>{post.author?.name?.[0] || 'U'}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold">{post.author?.name || 'Usuário'}</h4>
                    <Badge variant="outline">{post.author?.role || 'Membro'}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{formatDate(post.created_at)}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 mb-4">
              <Badge className="bg-blue-100 text-blue-800">{post.category}</Badge>
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline">#{tag}</Badge>
              ))}
            </div>

            <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
          </CardHeader>

          <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap mb-6">
              {post.content}
            </p>

            <div className="flex items-center space-x-4 pt-4 border-t">
              <Button variant="ghost" size="sm">
                <Heart className="h-4 w-4 mr-2" />
                {post.likes} curtidas
              </Button>
              <Button variant="ghost" size="sm" onClick={handleShare}>
                <Share2 className="h-4 w-4 mr-2" />
                Compartilhar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Comentários */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Comentários ({comments.length})</h2>

          {/* Formulário de comentário */}
          {user && (
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmitComment} className="flex space-x-2">
                  <Input
                    placeholder="Escreva um comentário..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    disabled={submitting}
                  />
                  <Button type="submit" disabled={submitting || !newComment.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Lista de comentários */}
          {commentsLoading ? (
            <div className="text-center py-8">Carregando comentários...</div>
          ) : comments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Nenhum comentário ainda. Seja o primeiro a comentar!
            </div>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => (
                <Card key={comment.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={comment.author?.avatar || ''} />
                        <AvatarFallback>{comment.author?.name?.[0] || 'U'}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-semibold text-sm">{comment.author?.name || 'Usuário'}</h4>
                          <Badge variant="outline" className="text-xs">
                            {comment.author?.role || 'Membro'}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(comment.created_at)}
                          </span>
                        </div>
                        <p className="text-sm">{comment.content}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}





