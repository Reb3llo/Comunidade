"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle } from "lucide-react";

interface Post {
  id: string;
  user_id: string;
  content: string;
  created_at: string;
  likes?: number;
  comments?: number;
  profiles?: {
    username: string;
    avatar_url: string;
  };
}

interface FeedProps {
  onLike?: (postId: string, currentLikes: number) => void;
}

export default function Feed({ onLike, refetchSignal }: FeedProps & { refetchSignal?: number }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const { data: posts, error } = await supabase
        .from("posts")
        .select(`id, user_id, content, created_at, profiles(username, avatar_url)`) // join no profile
        .order("created_at", { ascending: false });
      if (error) {
        console.error("Erro ao buscar posts:", error);
        return;
      }
      setPosts(posts || []);
    } catch (err) {
      console.error("Erro inesperado:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId: string, currentLikes: number) => {
    try {
      const client = createClientComponentClient()
      const { data: { user } } = await client.auth.getUser()
      if (!user) return;

      // Evitar curtida duplicada
      const { data: existing } = await supabase
        .from('likes')
        .select('id')
        .eq('post_id', postId)
        .eq('user_id', user.id)
        .maybeSingle()

      if (existing) return;

      const { error: likeError } = await supabase
        .from('likes')
        .insert([{ post_id: postId, user_id: user.id }])

      if (likeError) {
        console.error('Erro ao registrar like:', likeError)
        return
      }

      // Atualizar contador localmente
      setPosts((prev) => prev.map((post) => post.id === postId ? { ...post, likes: (post.likes || 0) + 1 } : post))

      if (onLike) onLike(postId, currentLikes)
    } catch (err) {
      console.error("Erro inesperado:", err);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) {
      return "Agora mesmo";
    } else if (diffInHours < 24) {
      return `${diffInHours}h atrás`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d atrás`;
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [refetchSignal]);

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="p-6 bg-white shadow-sm border">
            <div className="animate-pulse">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <Card className="p-8 text-center bg-white shadow-sm border">
        <div className="space-y-2">
          <h3 className="text-lg font-medium text-gray-900">
            Nenhum post ainda
          </h3>
          <p className="text-gray-500">
            Seja o primeiro a compartilhar algo com a comunidade!
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Card key={post.id} className="p-6 bg-white shadow-sm border hover:shadow-md transition-shadow">
          <div className="space-y-4">
            {/* Header do post */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={post.profiles?.avatar_url || "/default-avatar.png"}
                  className="w-10 h-10 rounded-full object-cover"
                  alt={post.profiles?.username || "Usuário"}
                />
                <div>
                  <h4 className="font-medium text-gray-900">
                    {post.profiles?.username || "Usuário"}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {formatDate(post.created_at)}
                  </p>
                </div>
              </div>
            </div>

            {/* Conteúdo do post */}
            <div className="text-gray-800 leading-relaxed">
              {post.content}
            </div>

            {/* Ações do post */}
            <div className="flex items-center gap-6 pt-2 border-t border-gray-100">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLike(post.id, post.likes)}
                className="flex items-center gap-2 text-gray-600 hover:text-red-500 hover:bg-red-50"
              >
                <Heart className="w-4 h-4" />
                <span>{post.likes}</span>
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-500 hover:bg-blue-50"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{post.comments}</span>
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

