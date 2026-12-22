import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Asmetales CMMS+ERP',
  description: 'Sistema unificado de gestión CMMS+ERP — Asmetales Ingeniería S.A.S.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="h-full bg-slate-50 font-sans">{children}</body>
    </html>
  );
}
