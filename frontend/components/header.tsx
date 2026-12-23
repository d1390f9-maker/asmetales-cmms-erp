'use client';

import { LogOut, User } from 'lucide-react';
import { useAuth } from '@/lib/auth';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 pl-16 sm:px-6 lg:pl-6">
      <div />
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <User size={16} />
          <span>{user?.nombre || 'Usuario'}</span>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100 hover:text-red-600"
        >
          <LogOut size={16} />
          Salir
        </button>
      </div>
    </header>
  );
}
