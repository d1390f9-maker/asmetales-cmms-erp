'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ClipboardList, Globe } from 'lucide-react';
import api from '@/lib/api';
import Input from '@/components/ui/input';
import Button from '@/components/ui/button';

const TRANSLATIONS: Record<string, Record<string, string>> = {
  es: { title: 'Iniciar sesión', email: 'Correo electrónico', password: 'Contraseña', submit: 'Ingresar', loading: 'Ingresando...', error: 'Credenciales incorrectas', placeholder_email: 'usuario@empresa.com', subtitle: 'Industrial Suite' },
  en: { title: 'Sign in', email: 'Email', password: 'Password', submit: 'Sign in', loading: 'Signing in...', error: 'Invalid credentials', placeholder_email: 'user@company.com', subtitle: 'Industrial Suite' },
  pt: { title: 'Entrar', email: 'E-mail', password: 'Senha', submit: 'Entrar', loading: 'Entrando...', error: 'Credenciais inválidas', placeholder_email: 'usuario@empresa.com', subtitle: 'Suíte Industrial' },
  fr: { title: 'Connexion', email: 'E-mail', password: 'Mot de passe', submit: 'Se connecter', loading: 'Connexion...', error: 'Identifiants invalides', placeholder_email: 'utilisateur@entreprise.com', subtitle: 'Suite Industrielle' },
};

const LANG_OPTIONS = [
  { code: 'es', label: 'Español', flag: '\uD83C\uDDEA\uD83C\uDDF8' },
  { code: 'en', label: 'English', flag: '\uD83C\uDDFA\uD83C\uDDF8' },
  { code: 'pt', label: 'Português', flag: '\uD83C\uDDE7\uD83C\uDDF7' },
  { code: 'fr', label: 'Français', flag: '\uD83C\uDDEB\uD83C\uDDF7' },
];

function detectLang(): string {
  if (typeof navigator === 'undefined') return 'es';
  const lang = navigator.language?.slice(0, 2).toLowerCase();
  return TRANSLATIONS[lang] ? lang : 'es';
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState('es');
  const [showLang, setShowLang] = useState(false);
  const router = useRouter();

  useEffect(() => { setLang(detectLang()); }, []);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      const u = data.usuario || data.user;
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(u));
      router.push('/dashboard');
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-3">
            <ClipboardList size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Apeiron</h1>
          <p className="text-sm text-slate-400">{t.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow-xl" autoComplete="off">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">{t.title}</h2>
            <div className="relative">
              <button type="button" onClick={() => setShowLang(!showLang)} className="flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-500 hover:bg-slate-50">
                <Globe size={12} />
                {LANG_OPTIONS.find(l => l.code === lang)?.flag} {lang.toUpperCase()}
              </button>
              {showLang && (
                <div className="absolute right-0 top-full z-10 mt-1 w-36 rounded-lg border border-slate-200 bg-white shadow-lg">
                  {LANG_OPTIONS.map(l => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => { setLang(l.code); setShowLang(false); }}
                      className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-blue-50 ${l.code === lang ? 'bg-blue-50 font-medium text-blue-700' : 'text-slate-600'}`}
                    >
                      {l.flag} {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <Input
              id="email"
              label={t.email}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.placeholder_email}
              required
            />
            <Input
              id="password"
              label={t.password}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? t.loading : t.submit}
            </Button>
          </div>
        </form>

        <p className="mt-4 text-center text-xs text-slate-500">
          <a href="/forgot-password" className="text-blue-400 hover:text-blue-300 transition">{t.forgot || '¿Olvidaste tu contraseña?'}</a>
          <span className="mx-2 text-slate-600">·</span>
          <a href="/registro" className="text-blue-400 hover:text-blue-300 transition">Crear cuenta</a>
          <span className="mx-2 text-slate-600">·</span>
          Apeiron Suite v1.0
        </p>
      </div>
    </div>
  );
}
