import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Apeiron Suite',
  description: 'Sistema unificado CMMS+ERP industrial — Apeiron Suite',
  manifest: '/manifest.json',
  icons: { icon: '/icon.svg', apple: '/icon-192.png' },
  themeColor: '#1e40af',
  appleWebApp: { capable: true, title: 'Apeiron', statusBarStyle: 'black-translucent' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="h-full bg-slate-50 font-sans">{children}</body>
    </html>
  );
}
