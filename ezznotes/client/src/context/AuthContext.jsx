import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('ns_token'));

  useEffect(() => {
    if (!localStorage.getItem('ns_token')) return;
    api.me().then((d) => setUser(d.user)).catch(() => localStorage.removeItem('ns_token')).finally(() => setLoading(false));
  }, []);

  const finish = ({ token, user }) => { localStorage.setItem('ns_token', token); setUser(user); };
  const login = async (body) => finish(await api.login(body));
  const register = async (body) => finish(await api.register(body));
  const logout = () => { localStorage.removeItem('ns_token'); setUser(null); };

  return <Ctx.Provider value={{ user, loading, login, register, logout }}>{children}</Ctx.Provider>;
}
