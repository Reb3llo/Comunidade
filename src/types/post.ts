export interface Post {
  id: string;
  user_id: string;
  content: string;
  created_at: string;
  likes: number;
  comments: number;
  profiles?: {
    username: string;
    avatar_url: string;
  };
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  profiles?: {
    username: string;
    avatar_url: string;
  };
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: string;
  points?: number;
  rank?: number;
  posts_count?: number;
  comments_count?: number;
}

export interface Profile {
  id: string;
  username: string;
  avatar_url?: string;
  created_at: string;
}

