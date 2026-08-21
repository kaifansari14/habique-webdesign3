import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Lock, Mail, KeyRound, Sparkles } from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const from = (location.state as any)?.from || '/admin';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password);
      toast.success('Welcome to the Habique Executive Studio Portal.');
      navigate(from, { replace: true });
    } catch (err: any) {
      toast.error(err.message || 'Invalid credentials. Please check your email and password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickFillAdmin = () => {
    setEmail('admin@habique.com');
    setPassword('HabiqueAdmin@2026');
    toast.info('Loaded demo administrator credentials.');
  };

  return (
    <div className="min-h-screen bg-[#171717] text-[#F4F1EB] flex flex-col justify-center items-center p-6 select-none">
      <div className="w-full max-w-md bg-[#21201E] border border-white/10 rounded-sm p-8 sm:p-10 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <span className="font-serif text-2xl tracking-[0.25em] text-[#F4F1EB] uppercase block">
            HABIQUE
          </span>
          <h2 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68]">
            Studio Operations Management
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1.5 font-semibold">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@habique.com"
                className="w-full pl-10 pr-4 py-3 bg-[#171717] border border-white/15 rounded-sm text-xs text-white focus:outline-none focus:border-[#A58B68]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-400 mb-1.5 font-semibold">
              Secret Password
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-[#171717] border border-white/15 rounded-sm text-xs text-white focus:outline-none focus:border-[#A58B68]"
              />
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              isLoading={isLoading}
              variant="accent"
              className="w-full py-3.5"
              icon={<Lock className="w-4 h-4" />}
            >
              Authenticate & Enter
            </Button>
          </div>
        </form>

        {/* Demo Quick Fill Helper */}
        <div className="pt-4 border-t border-white/10 text-center">
          <button
            type="button"
            onClick={handleQuickFillAdmin}
            className="inline-flex items-center gap-1.5 text-xs text-[#A58B68] hover:text-white uppercase tracking-wider font-semibold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" /> Fill Demo Admin Login
          </button>
        </div>
      </div>
    </div>
  );
};
