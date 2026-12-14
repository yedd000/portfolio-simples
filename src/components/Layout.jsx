import { Link, Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { Button } from './Button';

export function Layout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <header className="border-b border-slate-200 dark:border-slate-800 px-6 py-4">
        <nav className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="font-bold text-lg text-sky-600 dark:text-sky-400">
            Larissa Correa
          </Link>
          <div className="flex items-center gap-5 text-sm font-medium">
            <Link to="/" className="hover:text-sky-500">Início</Link>
            <Link to="/projetos" className="hover:text-sky-500">Projetos</Link>
            <Link to="/contato" className="hover:text-sky-500">Contato</Link>
            <Button variant="secondary" onClick={toggleTheme}>
              {theme === 'dark' ? '☀️ Claro' : '🌙 Escuro'}
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-4 text-center text-sm text-slate-500">
        Larissa Correa dos Santos • larissacorreasantos017@gmail.com • 2026
      </footer>
    </div>
  );
}