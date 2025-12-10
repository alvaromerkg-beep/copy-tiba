import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { UserPlus } from 'lucide-react';

export const Register = () => {
  const [username, setUsername] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      register(username);
      navigate('/');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-lg w-full max-w-md">
         <div className="text-center mb-8">
             <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <UserPlus className="h-7 w-7 text-white" />
            </div>
          <h1 className="text-2xl font-bold text-gray-900">Join the Community</h1>
          <p className="text-gray-500 mt-2">Create your account today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Choose a Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g., GeminiFan123"
            autoFocus
            required
          />
          <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" size="lg">
            Sign Up
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
                Log in
            </Link>
        </p>
      </div>
    </div>
  );
};