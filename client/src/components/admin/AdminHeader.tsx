import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminHeader: React.FC<{ title: string }> = ({ title }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <header className="bg-white border-b border-stone-200 px-8 py-4 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      <div>
        <h1 className="text-xl font-serif text-stone-900 font-semibold uppercase tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center gap-2 text-xs text-stone-600">
          <UserCircle className="w-4 h-4 text-stone-400" />
          <span>{user?.email}</span>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs uppercase tracking-wider font-semibold text-rose-700 hover:bg-rose-50 border border-rose-200 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </header>
  );
};
