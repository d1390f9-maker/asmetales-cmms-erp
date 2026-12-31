'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthProvider } from '@/lib/auth';
import { I18nProvider } from '@/lib/i18n-context';
import Sidebar from '@/components/sidebar';
import Header from '@/components/header';
import Breadcrumbs from '@/components/breadcrumbs';
import Footer from '@/components/footer';

function DashboardShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [hasImpersonation, setHasImpersonation] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('token')) router.replace('/login');
    const saved = localStorage.getItem('sidebar_collapsed');
    if (saved === 'true') setCollapsed(true);
    setHasImpersonation(!!localStorage.getItem('original_token'));
  }, [router]);

  const toggleCollapse = () => {
    setCollapsed(prev => {
      localStorage.setItem('sidebar_collapsed', String(!prev));
      return !prev;
    });
  };

  return (
    <div className={`flex h-screen ${hasImpersonation ? 'pt-8' : ''}`}>
      <Sidebar collapsed={collapsed} onToggleCollapse={toggleCollapse} />
      <div className={`flex flex-1 flex-col transition-all duration-300 ${collapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
        <Header />
        <main className="flex-1 overflow-y-auto p-3 sm:p-6">
          <Breadcrumbs />
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <I18nProvider>
        <DashboardShell>{children}</DashboardShell>
      </I18nProvider>
    </AuthProvider>
  );
}
