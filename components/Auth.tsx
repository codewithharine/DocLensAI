
import React, { useState } from 'react';

interface AuthProps {
  onAuth: (email: string) => void;
  onCancel: () => void;
}

const Auth: React.FC<AuthProps> = ({ onAuth, onCancel }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onAuth(email);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-8 space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-900">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="text-slate-500">
          {isLogin ? 'Sign in to access your document history' : 'Sign up to store and manage your analyses'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-700">Email Address</label>
          <input 
            type="email" 
            required
            className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-700">Password</label>
          <input 
            type="password" 
            required
            className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button 
          type="submit"
          className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          {isLogin ? 'Sign In' : 'Create Account'}
        </button>
      </form>

      <div className="relative flex items-center py-2">
        <div className="flex-grow border-t border-slate-100"></div>
        <span className="flex-shrink mx-4 text-slate-400 text-xs uppercase tracking-widest font-bold">Or</span>
        <div className="flex-grow border-t border-slate-100"></div>
      </div>

      <div className="text-center">
        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="text-sm text-blue-600 font-semibold hover:underline"
        >
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>

      <button 
        onClick={onCancel}
        className="w-full py-2 text-sm text-slate-500 font-medium hover:text-slate-700"
      >
        Cancel
      </button>
    </div>
  );
};

export default Auth;
