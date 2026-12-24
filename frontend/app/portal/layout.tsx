export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
              A
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">ASM·360°</h1>
              <p className="text-xs text-gray-500">Portal del Cliente</p>
            </div>
          </div>
          <a
            href="/portal"
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Cambiar acceso
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">{children}</main>
      <footer className="border-t bg-white py-4 text-center text-xs text-gray-400">
        ASM·360° Suite &mdash; Asmetales Ingeniería S.A.S.
      </footer>
    </div>
  );
}
