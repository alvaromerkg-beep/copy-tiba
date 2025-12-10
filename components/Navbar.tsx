import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageSquare, User as UserIcon, LogOut, PenSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './Button';
import { APP_NAME } from '../constants';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900 tracking-tight">{APP_NAME}</span>
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                 <Link to="/create-post">
                   <Button variant="primary" size="sm" className="hidden sm:flex items-center gap-2">
                     <PenSquare className="h-4 w-4" />
                     New Post
                   </Button>
                   <Button variant="primary" size="sm" className="sm:hidden flex items-center justify-center w-8 h-8 p-0 rounded-full">
                     <PenSquare className="h-4 w-4" />
                   </Button>
                 </Link>
                
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                  <div className="hidden sm:block text-sm text-right">
                    <div className="font-medium text-gray-900">{user.username}</div>
                  </div>
                  <img 
                    src={user.avatar} 
                    alt={user.username} 
                    className="h-9 w-9 rounded-full ring-2 ring-white border border-gray-200 bg-gray-100"
                  />
                  <button 
                    onClick={() => { logout(); navigate('/login'); }}
                    className="text-gray-500 hover:text-red-600 transition-colors p-1 rounded-md hover:bg-gray-50"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">Log In</Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};