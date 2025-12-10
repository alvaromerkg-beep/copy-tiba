import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Heart, Eye } from 'lucide-react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  compact?: boolean;
}

export const PostCard: React.FC<PostCardProps> = ({ post, compact = false }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-all duration-200 shadow-sm hover:shadow-md mb-3">
      <div className="p-4 sm:p-5">
        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
           <img src={post.author.avatar} alt={post.author.username} className="w-6 h-6 rounded-full" />
           <span className="text-xs font-medium text-gray-500">
              {post.author.username} • {new Date(post.createdAt).toLocaleDateString()}
           </span>
           {post.tags.map(tag => (
             <span key={tag} className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider rounded-full">
               {tag}
             </span>
           ))}
        </div>

        {/* Content */}
        <Link to={`/post/${post.id}`} className="block group">
          <h2 className={`font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors ${compact ? 'text-lg' : 'text-xl'}`}>
            {post.title}
          </h2>
          <p className={`text-gray-600 line-clamp-3 ${compact ? 'text-sm' : 'text-base'}`}>
            {post.content}
          </p>
        </Link>

        {/* Footer actions */}
        <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-50">
          <button className="flex items-center gap-1.5 text-gray-500 hover:text-blue-600 text-sm font-medium transition-colors">
            <MessageCircle className="h-4 w-4" />
            <span>{post.commentCount} Comments</span>
          </button>
          
          <div className="flex items-center gap-1.5 text-gray-500 text-sm">
             <Heart className="h-4 w-4" />
             <span>{post.likes}</span>
          </div>

          <div className="flex items-center gap-1.5 text-gray-500 text-sm ml-auto">
             <Eye className="h-4 w-4" />
             <span>{post.viewCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};