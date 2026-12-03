import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Star, Clock, Archive, Tag, Settings, Moon, Sun, Menu, X, LogOut } from 'lucide-react';
import Logo from './Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const links = [
  ['/app', 'Dashboard', LayoutDashboard, true],
  ['/app/notes/all', 'All Notes', FileText],
  ['/app/notes/favorites', 'Favorites', Star],
  ['/app/notes/recent', 'Recent Notes', Clock],
  ['/app/notes/archived', 'Archived Notes', Archive],
  ['/app/categories', 'Categories', Tag],
  ['/app/settings', 'Settings', Settings],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  useLocation(); // re-render on navigation

  const nav = (
    <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-panel">
      <div className="mb-6 flex items-center justify-between px-2">
        <Logo to="/app" />
        <button className="icon-btn lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
      </div>
      <nav className="flex flex-1 flex-col gap-1">
        {links.map(([to, label, Icon, end]) => (
          <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
            className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-accent/10 text-accent' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>
      <button onClick={toggle} className="mb-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
        {dark ? <Sun size={18} /> : <Moon size={18} />} {dark ? 'Light mode' : 'Dark mode'}
      </button>
      <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-night">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-soft font-bold text-white">{user.name[0].toUpperCase()}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-muted">{user.email}</p>
        </div>
        <button className="icon-btn" onClick={logout} aria-label="Log out"><LogOut size={16} /></button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen">
      <div className="hidden lg:block">{nav}</div>
      {open && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          {nav}
          <div className="flex-1 bg-black/40" onClick={() => setOpen(false)} />
        </div>
      )}
      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-bg/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-night/90 lg:hidden">
          <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
          <Logo to="/app" />
        </div>
        <div className="mx-auto max-w-6xl p-5 sm:p-8"><Outlet /></div>
      </main>
    </div>
  );
}
