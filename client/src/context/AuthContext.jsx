import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/client';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(() => { api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => setUser(null)).finally(() => setLoading(false)); }, []);
  const value = useMemo(() => ({ user, loading, login: async (values) => { const { data } = await api.post('/auth/login', values); setUser(data.user); }, register: async (values) => { const { data } = await api.post('/auth/register', values); setUser(data.user); }, googleLogin: async (credential, role) => { const { data } = await api.post('/auth/google', { credential, role }); setUser(data.user); }, logout: async () => { await api.post('/auth/logout'); setUser(null); }, setUser }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
