"use client"

import { useEffect, useState } from 'react'
import { Plus, Clock, TrendingUp, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { supabase } from '@/lib/supabaseClient'

const categoriesStatic: any[] = []

const sortOptions = [
  { id: 'recent', label: 'Mais recentes', icon: Clock },
  { id: 'popular', label: 'Populares', icon: TrendingUp },
  { id: 'oldest', label: 'Mais antigos', icon: Calendar }
]

export default function Sidebar() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedSort, setSelectedSort] = useState('recent')
  const [categories, setCategories] = useState<{ id: string; name: string; count?: number }[]>([])
  const [stats, setStats] = useState<{ postsToday: number; activeMembers: number; repliesToday: number }>({ postsToday: 0, activeMembers: 0, repliesToday: 0 })

  useEffect(() => {
    const load = async () => {
      const { data: cats } = await supabase.from('categories').select('id, name')
      if (cats) setCategories([{ id: 'all', name: 'Todos' }, ...cats])

      const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      const since30d = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()

      const { count: postsCount } = await supabase
        .from('posts')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', since24h)

      const { count: repliesCount } = await supabase
        .from('comments')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', since24h)

      const { data: postUsers } = await supabase
        .from('posts')
        .select('user_id')
        .gte('created_at', since30d)

      const { data: commentUsers } = await supabase
        .from('comments')
        .select('user_id')
        .gte('created_at', since30d)

      const uniqueUsers = new Set<string>([...(postUsers?.map(p => p.user_id) || []), ...(commentUsers?.map(c => c.user_id) || [])])

      setStats({
        postsToday: postsCount || 0,
        repliesToday: repliesCount || 0,
        activeMembers: uniqueUsers.size,
      })
    }

    load()
  }, [])

  return (
    <aside className="w-64 bg-background border-r min-h-screen p-4 lg:p-6 space-y-6">
      {/* Create Post Button removed */}

      {/* Categories Filter */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
          Categorias
        </h3>
        <div className="space-y-1">
          {(categories.length ? categories : categoriesStatic).map((category: any) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                "w-full flex items-center justify-between p-2 rounded-md text-sm transition-colors",
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <span>{category.name || category.label}</span>
              {typeof category.count === 'number' && (
                <Badge variant="secondary" className="text-xs">{category.count}</Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Sort Options */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
          Ordenar por
        </h3>
        <div className="space-y-1">
          {sortOptions.map((option) => {
            const Icon = option.icon
            return (
              <button
                key={option.id}
                onClick={() => setSelectedSort(option.id)}
                className={cn(
                  "w-full flex items-center p-2 rounded-md text-sm transition-colors",
                  selectedSort === option.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="mr-2 h-4 w-4" />
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
          Estatísticas
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Posts hoje:</span>
            <span className="font-medium">{stats.postsToday}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Membros ativos:</span>
            <span className="font-medium">{stats.activeMembers}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Respostas hoje:</span>
            <span className="font-medium">{stats.repliesToday}</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
