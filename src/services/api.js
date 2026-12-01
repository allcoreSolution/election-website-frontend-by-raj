import axios from 'axios';
const base = import.meta.env.VITE_API_URL || '';
const TOKEN_KEY = 'ms_admin_token';

export const getAuthToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
};

export const setAuthToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage errors in restricted contexts
  }
};

const api = axios.create({ baseURL: `${base}/api`, withCredentials: true });

api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const errMsg = (e) => e?.response?.data?.message || 'Something went wrong. Please try again.';
export const assetUrl = (u) => {
  if (!u) return '';
  if (u.startsWith('http') || u.startsWith('data:') || u.startsWith('blob:')) return u;
  return u.startsWith('/uploads') ? base + u : u;
};
export default api;
