'use client'

import { Trophy, TrendingUp, Users } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { User } from '@/data/mockPosts'

interface MembersListProps {
  members: User[]
}

export default function MembersList({ members }: MembersListProps) {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-4 w-4 text-yellow-500" />
    if (rank === 2) return <Trophy className="h-4 w-4 text-gray-400" />
    if (rank === 3) return <Trophy className="h-4 w-4 text-orange-500" />
    return <TrendingUp className="h-4 w-4 text-muted-foreground" />
  }

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-yellow-50 border-yellow-200'
      case 2:
        return 'bg-gray-50 border-gray-200'
      case 3:
        return 'bg-orange-50 border-orange-200'
      default:
        return 'bg-background'
    }
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-2">
          <Users className="h-5 w-5" />
          <h3 className="font-semibold">Top Membros</h3>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {members.slice(0, 5).map((member, index) => (
          <div
            key={member.id}
            className={`flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 rounded-lg border transition-colors hover:bg-accent/50 ${getRankColor(member.rank)}`}
          >
            <div className="flex items-center space-x-2">
              {getRankIcon(member.rank)}
              <span className="text-sm font-medium text-muted-foreground">
                #{member.rank}
              </span>
            </div>
            
            <Avatar className="h-8 w-8">
              <AvatarImage src={member.avatar} />
              <AvatarFallback>{member.name[0]}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{member.name}</p>
              <p className="text-xs text-muted-foreground truncate">{member.role}</p>
            </div>
            
            <div className="text-right">
              <p className="text-sm font-semibold">{member.points.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">pts</p>
            </div>
          </div>
        ))}
        
        <div className="pt-3 border-t">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total de membros</span>
            <Badge variant="outline">
              <Users className="h-3 w-3 mr-1" />
              1,234
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
