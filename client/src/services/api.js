import axios from 'axios';

export const tokenKey = 'project-desk-token';
export const api = axios.create({ baseURL: '/api', timeout: 15000 });
api.interceptors.request.use(config => {
  const token = localStorage.getItem(tokenKey);
  if (token) config.headers.Authorization = 'Bearer ' + token;
  return config;
});
api.interceptors.response.use(response => response, err => {
  if (err.response?.status === 401 && !err.config.url.startsWith('/auth/')) {
    localStorage.removeItem(tokenKey);
    window.dispatchEvent(new Event('session-ended'));
  }
  return Promise.reject(err);
});
export function message(err) {
  return err.response?.data?.message || 'Could not reach the server. Please try again.';
}
