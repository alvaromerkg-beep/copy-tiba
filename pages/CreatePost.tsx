import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { StorageService } from '../services/storageService';
import { polishText, generatePostIdeas } from '../services/geminiService';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Wand2, Lightbulb, Send } from 'lucide-react';

export const CreatePost = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPolishing, setIsPolishing] = useState(false);
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false);
  const [tags, setTags] = useState('');

  if (!user) {
    navigate('/login');
    return null;
  }

  const handlePolish = async () => {
    if (!content) return;
    setIsPolishing(true);
    const polished = await polishText(content);
    setContent(polished);
    setIsPolishing(false);
  };

  const handleGenerateIdeas = async () => {
     setIsGeneratingIdeas(true);
     // Use "General" if no title yet, or use the current title as seed
     const topic = title || "General Topics";
     const ideas = await generatePostIdeas(topic);
     if (ideas.length > 0) {
         setTitle(ideas[0]);
     }
     setIsGeneratingIdeas(false);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newPost = {
      id: `p_${Date.now()}`,
      author: user,
      title,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      viewCount: 0,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      commentCount: 0
    };

    StorageService.savePost(newPost);
    navigate('/');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Create New Post</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
             <div className="flex gap-2">
                <input
                    className="flex-1 px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="An interesting title..."
                />
                <Button 
                    type="button" 
                    variant="outline" 
                    onClick={handleGenerateIdeas}
                    isLoading={isGeneratingIdeas}
                    title="Generate Idea with AI"
                >
                    <Lightbulb className="w-4 h-4" />
                </Button>
            </div>
          </div>

          <div>
             <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">Content</label>
                <button
                    type="button"
                    onClick={handlePolish}
                    disabled={isPolishing || !content}
                    className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50"
                >
                    <Wand2 className="w-3 h-3" />
                    {isPolishing ? 'Polishing...' : 'AI Polish'}
                </button>
             </div>
            <textarea
              className="w-full px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 min-h-[200px]"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
            />
             <p className="text-xs text-gray-400 mt-1 text-right">Powered by Gemini AI</p>
          </div>

          <Input
            label="Tags (comma separated)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="e.g. tech, life, random"
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button type="button" variant="ghost" onClick={() => navigate('/')}>
              Cancel
            </Button>
            <Button type="submit" className="gap-2">
              <Send className="w-4 h-4" /> Post
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};