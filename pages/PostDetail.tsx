import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Post, Comment } from '../types';
import { StorageService } from '../services/storageService';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { polishText } from '../services/geminiService';
import { MessageCircle, Heart, Share2, Flag, ArrowLeft, Wand2 } from 'lucide-react';

export const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isPolishing, setIsPolishing] = useState(false);

  useEffect(() => {
    if (id) {
      const p = StorageService.getPostById(id);
      if (p) {
        setPost(p);
        setComments(StorageService.getComments(id));
      }
    }
  }, [id]);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !post || !newComment.trim()) return;

    const comment: Comment = {
      id: `c_${Date.now()}`,
      postId: post.id,
      author: user,
      content: newComment,
      createdAt: new Date().toISOString(),
      likes: 0
    };

    StorageService.saveComment(comment);
    setComments([...comments, comment]);
    setNewComment('');
    
    // Update local post view count just for UI feedback
    setPost({ ...post, commentCount: post.commentCount + 1 });
  };
  
  const handlePolish = async () => {
    if (!newComment) return;
    setIsPolishing(true);
    const polished = await polishText(newComment);
    setNewComment(polished);
    setIsPolishing(false);
  };

  if (!post) {
    return <div className="text-center py-10">Post not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-4 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Feed
      </Link>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden mb-6">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
             <img src={post.author.avatar} className="w-10 h-10 rounded-full" alt="avatar" />
             <div>
                 <h1 className="text-2xl font-bold text-gray-900 leading-tight">{post.title}</h1>
                 <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <span className="font-medium text-gray-900">{post.author.username}</span>
                    <span>•</span>
                    <span>{new Date(post.createdAt).toLocaleString()}</span>
                 </div>
             </div>
          </div>

          <div className="prose max-w-none text-gray-800 mb-8 whitespace-pre-wrap leading-relaxed">
            {post.content}
          </div>

           <div className="flex gap-2 mb-6">
            {post.tags.map(tag => (
                 <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">#{tag}</span>
            ))}
           </div>

          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
             <div className="flex items-center gap-4">
                <Button variant="ghost" className="text-gray-500 hover:text-red-500 gap-2">
                    <Heart className="w-5 h-5" /> {post.likes}
                </Button>
                <Button variant="ghost" className="text-gray-500 gap-2">
                    <MessageCircle className="w-5 h-5" /> {comments.length}
                </Button>
             </div>
             <div className="flex items-center gap-2">
                 <Button variant="ghost" className="text-gray-400 hover:text-gray-600">
                    <Share2 className="w-5 h-5" />
                 </Button>
                  <Button variant="ghost" className="text-gray-400 hover:text-gray-600">
                    <Flag className="w-5 h-5" />
                 </Button>
             </div>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            Comments <span className="text-gray-400 font-normal text-sm">({comments.length})</span>
        </h3>

        {/* Comment Input */}
        {user ? (
          <form onSubmit={handleCommentSubmit} className="mb-10">
            <div className="relative">
                <textarea
                  className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-y min-h-[100px] bg-gray-50"
                  placeholder="What are your thoughts?"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <div className="absolute bottom-3 right-3 flex gap-2">
                     <button
                        type="button"
                        onClick={handlePolish}
                        disabled={isPolishing || !newComment}
                        className="p-2 text-purple-600 hover:bg-purple-50 rounded-full transition-colors"
                        title="Polish with AI"
                    >
                        <Wand2 className="w-5 h-5" />
                    </button>
                    <Button type="submit" disabled={!newComment.trim()}>Reply</Button>
                </div>
            </div>
          </form>
        ) : (
           <div className="bg-gray-50 p-4 rounded-lg text-center mb-8 border border-gray-200">
               <p className="text-gray-600 mb-2">Log in to join the discussion</p>
               <Link to="/login"><Button>Log In</Button></Link>
           </div>
        )}

        {/* Comments List */}
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-4">
              <img src={comment.author.avatar} alt={comment.author.username} className="w-10 h-10 rounded-full border border-gray-200" />
              <div className="flex-1">
                <div className="bg-gray-50 p-4 rounded-lg rounded-tl-none">
                    <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900">{comment.author.username}</span>
                        <span className="text-xs text-gray-500">{new Date(comment.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-800 whitespace-pre-wrap">{comment.content}</p>
                </div>
                <div className="flex items-center gap-4 mt-1 ml-1">
                     <button className="text-xs font-medium text-gray-500 hover:text-blue-600">Like</button>
                     <button className="text-xs font-medium text-gray-500 hover:text-blue-600">Reply</button>
                </div>
              </div>
            </div>
          ))}
          
          {comments.length === 0 && (
              <div className="text-center text-gray-400 py-8">
                  No comments yet.
              </div>
          )}
        </div>
      </div>
    </div>
  );
};