import axios from 'axios';
const base = import.meta.env.VITE_API_URL || '';
const api = axios.create({ baseURL: `${base}/api`, withCredentials: true });
export const errMsg = (e) => e?.response?.data?.message || 'Something went wrong. Please try again.';
export const assetUrl = (u) => {
  if (!u) return '';
  if (u.startsWith('http') || u.startsWith('data:') || u.startsWith('blob:')) return u;
  return u.startsWith('/uploads') ? base + u : u;
};
export default api;
