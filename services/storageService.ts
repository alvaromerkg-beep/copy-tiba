import { User, Post, Comment } from '../types';
import { STORAGE_KEYS, MOCK_AVATARS } from '../constants';

// Initial Seed Data
const seedData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.POSTS)) {
    const initialUser: User = {
      id: 'u1',
      username: 'GeminiFan',
      avatar: MOCK_AVATARS[0],
      joinedAt: new Date().toISOString()
    };
    
    const initialPosts: Post[] = [
      {
        id: 'p1',
        author: initialUser,
        title: 'Welcome to GeminiTieba!',
        content: 'This is a demo forum powered by React and Gemini API. Feel free to post and test the AI features!',
        createdAt: new Date().toISOString(),
        likes: 42,
        viewCount: 1024,
        tags: ['Announcement', 'Welcome'],
        commentCount: 0
      },
      {
         id: 'p2',
         author: { ...initialUser, username: 'ReactDev', id: 'u2', avatar: MOCK_AVATARS[1] },
         title: 'Best practices for React 18',
         content: 'What are your favorite new features in React 18? I really like the new concurrent rendering capabilities.',
         createdAt: new Date(Date.now() - 86400000).toISOString(),
         likes: 15,
         viewCount: 300,
         tags: ['Tech', 'React'],
         commentCount: 0
      }
    ];

    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([initialUser]));
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(initialPosts));
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify([]));
  }
};

seedData();

export const StorageService = {
  getPosts: (): Post[] => {
    const posts = localStorage.getItem(STORAGE_KEYS.POSTS);
    return posts ? JSON.parse(posts) : [];
  },

  getPostById: (id: string): Post | undefined => {
    const posts = StorageService.getPosts();
    return posts.find(p => p.id === id);
  },

  savePost: (post: Post): void => {
    const posts = StorageService.getPosts();
    posts.unshift(post);
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  },

  getComments: (postId: string): Comment[] => {
    const allComments = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const parsed: Comment[] = allComments ? JSON.parse(allComments) : [];
    return parsed.filter(c => c.postId === postId).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  },

  saveComment: (comment: Comment): void => {
    const allCommentsStr = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const allComments: Comment[] = allCommentsStr ? JSON.parse(allCommentsStr) : [];
    allComments.push(comment);
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(allComments));
    
    // Update post comment count
    const posts = StorageService.getPosts();
    const postIndex = posts.findIndex(p => p.id === comment.postId);
    if (postIndex > -1) {
      posts[postIndex].commentCount += 1;
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    }
  },

  getUsers: (): User[] => {
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  },

  saveUser: (user: User): void => {
    const users = StorageService.getUsers();
    users.push(user);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }
};
