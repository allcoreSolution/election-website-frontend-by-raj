import { createContext, useContext, useEffect, useState } from 'react';
import api, { setAuthToken } from '../services/api';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    api
      .get('/auth/me')
      .then((r) => setAdmin(r.data.admin))
      .catch(() => {
        setAuthToken('');
        setAdmin(null);
      })
      .finally(() => setReady(true));
  }, []);

  const login = async (email, password) => {
    const r = await api.post('/auth/login', { email, password });
    if (r.data?.token) setAuthToken(r.data.token);
    setAdmin(r.data.admin);
  };

  const logout = async () => {
    await api.post('/auth/logout').catch(() => {});
    setAuthToken('');
    setAdmin(null);
  };

  const updateAdmin = (updated) => setAdmin((prev) => ({ ...prev, ...updated }));

  return <Ctx.Provider value={{ admin, ready, login, logout, updateAdmin }}>{children}</Ctx.Provider>;
}
