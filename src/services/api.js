import axios from 'axios';
const base = import.meta.env.VITE_API_URL || '';
const api = axios.create({ baseURL: `${base}/api`, withCredentials: true });
export const errMsg = (e) => e?.response?.data?.message || 'Something went wrong. Please try again.';
export const assetUrl = (u) => (!u ? '' : u.startsWith('http') ? u : base + u);
export default api;
