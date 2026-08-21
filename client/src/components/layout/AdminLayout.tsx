import React, { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AdminSidebar } from '../admin/AdminSidebar';
import { LoadingScreen } from '../ui/LoadingScreen';

export const AdminLayout: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/admin/login', { state: { from: location.pathname } });
    }
  }, [isAuthenticated, isLoading, navigate, location]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-stone-100 font-sans text-stone-900 antialiased">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-x-hidden min-w-0">
        <main className="flex-1 p-6 sm:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
