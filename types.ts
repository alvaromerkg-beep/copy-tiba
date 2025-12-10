export interface User {
  id: string;
  username: string;
  avatar: string;
  joinedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
}

export interface Post {
  id: string;
  author: User;
  title: string;
  content: string;
  createdAt: string;
  likes: number;
  viewCount: number;
  tags: string[];
  commentCount: number; // Denormalized for easier list view
}

export type Theme = 'light' | 'dark';

export enum SortOption {
  LATEST = 'latest',
  HOT = 'hot',
  TOP = 'top'
}
