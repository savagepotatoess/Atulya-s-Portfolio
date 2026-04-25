import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, Lock, User, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { login } from '../lib/auth';
import { toast } from 'sonner';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate auth check
    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        login({ id: '1', username: 'Atulya Jha' });
        toast.success('Welcome back, Atulya!');
        navigate('/admin');
      } else {
        toast.error('Invalid credentials. Hint: admin / admin123');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-bg-warm flex items-center justify-center p-6 bg-gradient-to-br from-bg-warm to-white/5">
      <Link to="/" className="fixed top-8 left-8 flex items-center gap-2 text-ink-muted hover:text-white transition-colors">
        <ArrowLeft size={18} />
        Back to Portfolio
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glass-card p-10 rounded-[2.5rem] border border-white/10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-black mx-auto mb-6 shadow-lg shadow-white/10">
            <Shield size={32} />
          </div>
          <h1 className="text-3xl font-serif font-bold text-ink mb-2 italic">Admin Access</h1>
          <p className="text-ink-dim text-sm">Enter your credentials to manage your gallery</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-ink-muted ml-1">Username</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                required
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 focus:bg-white/10 focus:outline-none transition-all placeholder:text-white/10 text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-ink-muted ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 focus:bg-white/10 focus:outline-none transition-all placeholder:text-white/10 text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            disabled={isLoading}
            type="submit"
            className="w-full bg-white text-black rounded-2xl py-4 font-bold text-xs uppercase tracking-widest hover:bg-white/90 transition-all shadow-lg hover:shadow-white/5 active:scale-[0.98] disabled:opacity-50 mt-4 h-14 flex items-center justify-center"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              'Sign In'
            )}
          </button>
        </form>
        
        <div className="mt-8 text-center text-xs text-white/10">
          <p className="uppercase tracking-widest font-bold">Locked Area • Authorized Use Only</p>
        </div>
      </motion.div>
    </div>
  );
}
