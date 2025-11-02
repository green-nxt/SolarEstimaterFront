import axios from 'axios';

// Axios instance that uses a relative baseURL so CRA dev proxy (package.json "proxy") is applied.
// Change to an absolute URL or an env var for production (e.g. process.env.REACT_APP_API_URL).
const api = axios.create({
  baseURL: '/',  // Uses proxy from package.json in development
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  // You can set other defaults here, like timeout, withCredentials, etc.
});

// Optional: add request/response interceptors here for auth/refresh handling
// api.interceptors.request.use(cfg => { /* modify cfg */ return cfg }, err => Promise.reject(err));

export default api;

export function getGeneration(url, token) {
  if (!token) {
    throw new Error("Authentication token is required for generation data");
  }
  
  const endpoint = `/generation/${url}`;
  console.log('Making request to:', endpoint);
  return api.get(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    timeout: 15000,
  });
}


export function getGenerationByDate(url, token, date) {
  if (!token) {
    throw new Error("Authentication token is required for generation data");
  }
  const endpoint = `/generation/${url}/${date}`;
  return api.get(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    timeout: 15000,
  });
}

export function getDailyProduction(token) {
  if (!token) {
    throw new Error("Authentication token is required for daily production data");
  }
  const endpoint = '/generation/daily';
  console.log('Making request to:', endpoint);
  return api.get(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    timeout: 15000,
  });
}

export function getGenerationStats(token) {
  if (!token) {
    throw new Error("Authentication token is required for generation stats");
  }
  console.log('Fetching stats with token:', token.substring(0, 10) + '...');
  const endpoint = '/generation/stats';
  console.log('Making request to:', endpoint);
  return api.get(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    timeout: 15000,
  });
}

export function getAllPlants(token) {
  if (!token) {
    throw new Error("Authentication token is required for plant data");
  }
  console.log('Fetching plants with token:', token.substring(0, 10) + '...');
  const endpoint = '/plant/all';
  console.log('Making request to:', endpoint);
  return api.get(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    timeout: 15000,
  });
}