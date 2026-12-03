import { Moon, Sun, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Settings() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Settings</h1>
      <div className="card mt-6 max-w-xl divide-y divide-slate-100 dark:divide-slate-700">
        <div className="p-5"><p className="text-xs text-muted">Name</p><p className="font-semibold">{user.name}</p></div>
        <div className="p-5"><p className="text-xs text-muted">Email</p><p className="font-semibold">{user.email}</p></div>
        <div className="p-5"><p className="text-xs text-muted">Member since</p><p className="font-semibold">{new Date(user.createdAt).toLocaleDateString([], { dateStyle: 'long' })}</p></div>
        <div className="flex gap-3 p-5">
          <button className="btn-ghost" onClick={toggle}>{dark ? <Sun size={16} /> : <Moon size={16} />} {dark ? 'Switch to light mode' : 'Switch to dark mode'}</button>
          <button className="btn-ghost" onClick={logout}><LogOut size={16} /> Log out</button>
        </div>
      </div>
    </>
  );
}
