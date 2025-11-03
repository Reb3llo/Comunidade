'use client'

import { User, Trophy, MessageSquare, FileText, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { User as UserType } from '@/data/mockPosts'

interface ProfileCardProps {
  user: UserType
}

export default function ProfileCard({ user }: ProfileCardProps) {
  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-yellow-100 text-yellow-800'
      case 2:
        return 'bg-gray-100 text-gray-800'
      case 3:
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-blue-100 text-blue-800'
    }
  }

  const getRankIcon = (rank: number) => {
    if (rank <= 3) return <Trophy className="h-4 w-4" />
    return <TrendingUp className="h-4 w-4" />
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm sm:text-base truncate">{user.name}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">{user.role}</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Ranking</span>
          <Badge className={getRankColor(user.rank)}>
            {getRankIcon(user.rank)}
            <span className="ml-1">#{user.rank}</span>
          </Badge>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Pontos</span>
          <span className="font-semibold">{(user?.points ?? 0).toLocaleString()}</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <span>Posts</span>
            </div>
            <span className="font-medium">{user?.postsCount ?? 0}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <span>Comentários</span>
            </div>
            <span className="font-medium">{user?.commentsCount ?? 0}</span>
          </div>
        </div>
        
        <div className="pt-2 border-t">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Nível</span>
            <Badge variant="outline">
              {(user?.points ?? 0) >= 2000 ? 'Expert' : 
               (user?.points ?? 0) >= 1000 ? 'Avançado' : 
               (user?.points ?? 0) >= 500 ? 'Intermediário' : 'Iniciante'}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
