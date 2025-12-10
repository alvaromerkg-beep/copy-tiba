import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types';
import { StorageService } from '../services/storageService';
import { PostCard } from '../components/PostCard';
import { PenSquare, TrendingUp, Clock } from 'lucide-react';
import { Button } from '../components/Button';

export const Home = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [sortBy, setSortBy] = useState<'new' | 'hot'>('new');

  useEffect(() => {
    // Simulate API fetch
    const fetchedPosts = StorageService.getPosts();
    
    let sorted = [...fetchedPosts];
    if (sortBy === 'hot') {
        sorted.sort((a, b) => b.likes - a.likes);
    } else {
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    
    setPosts(sorted);
  }, [sortBy]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Main Feed */}
      <div className="lg:col-span-8">
        <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex gap-2">
            <Button 
                variant={sortBy === 'new' ? 'primary' : 'ghost'} 
                size="sm" 
                onClick={() => setSortBy('new')}
                className="gap-2"
            >
                <Clock className="w-4 h-4" /> Newest
            </Button>
            <Button 
                variant={sortBy === 'hot' ? 'primary' : 'ghost'} 
                size="sm" 
                onClick={() => setSortBy('hot')}
                className="gap-2"
            >
                <TrendingUp className="w-4 h-4" /> Hot
            </Button>
          </div>
        </div>

        {posts.length > 0 ? (
          posts.map(post => <PostCard key={post.id} post={post} />)
        ) : (
          <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
            <p className="text-gray-500 mb-4">No posts yet. Be the first!</p>
            <Link to="/create-post">
              <Button>Create Post</Button>
            </Link>
          </div>
        )}
      </div>

      {/* Sidebar */}
      <div className="hidden lg:block lg:col-span-4 space-y-4">
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm sticky top-20">
            <h3 className="font-bold text-gray-900 mb-2">About GeminiTieba</h3>
            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Welcome to the future of forums. Discuss, share, and connect with AI-powered tools at your fingertips.
            </p>
            <Link to="/create-post" className="block">
                <Button className="w-full gap-2">
                    <PenSquare className="w-4 h-4" /> Create Post
                </Button>
            </Link>

            <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="font-semibold text-xs text-gray-400 uppercase tracking-wider mb-3">Popular Tags</h4>
                <div className="flex flex-wrap gap-2">
                    {['React', 'Gemini', 'Tech', 'AI', 'Life', 'Gaming'].map(tag => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md hover:bg-gray-200 cursor-pointer transition-colors">
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};