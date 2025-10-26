import axios from 'axios';

// Axios instance that uses a relative baseURL so CRA dev proxy (package.json "proxy") is applied.
// Change to an absolute URL or an env var for production (e.g. process.env.REACT_APP_API_URL).

const api = axios.create({
  baseURL: '/',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  // You can set other defaults here, like timeout, withCredentials, etc.
});

// Optional: add request/response interceptors here for auth/refresh handling
// api.interceptors.request.use(cfg => { /* modify cfg */ return cfg }, err => Promise.reject(err));

export default api;
