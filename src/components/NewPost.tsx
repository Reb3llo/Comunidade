"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Post, User } from "@/types/post";

interface NewPostProps {
  user: User;
  onPostCreated?: (post?: Post) => void;
}

export default function NewPost({ user, onPostCreated }: NewPostProps) {
  const [content, setContent] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  const handlePost = async () => {
    if (!content.trim()) {
      toast.error("Digite algo antes de postar!");
      return;
    }

    // Debug do usuário recebido via props/contexto
    console.log("NewPost user prop:", user);

    setIsPosting(true);

    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) {
      toast.error("Usuário não autenticado");
      setIsPosting(false);
      return;
    }

    console.log("Usuário autenticado:", authData.user.id);

    const { error, data } = await supabase
      .from("posts")
      .insert([
        {
          // user_id será preenchido automaticamente via DEFAULT auth.uid() no banco
          content: content.trim(),
          likes: 0,
          comments: 0,
        },
      ])
      .select("*");

    setIsPosting(false);

    if (error) {
      console.error("Erro Supabase:", error);
      toast.error("Erro ao postar: " + error.message);
      return;
    }

    toast.success("Post criado com sucesso!");
    setContent("");
    if (data && data[0]) {
      onPostCreated?.(data[0] as Post);
    } else {
      onPostCreated?.();
    }
  };

  return (
    <Card className="p-6 bg-white shadow-sm border">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <img
            src={user.avatar || "/default-avatar.png"}
            className="w-10 h-10 rounded-full object-cover"
            alt={user.name}
          />
          <div>
            <h3 className="font-medium text-gray-900">{user.name}</h3>
            <p className="text-sm text-gray-500">{user.role}</p>
          </div>
        </div>
        <div className="space-y-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Compartilhe algo com a comunidade..."
            className="w-full min-h-[100px] resize-none border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            rows={4}
            maxLength={500}
            disabled={isPosting}
          />
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">{content.length}/500 caracteres</span>
            <Button onClick={handlePost} disabled={isPosting || !content.trim()} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {isPosting ? "Postando..." : "Postar"}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
