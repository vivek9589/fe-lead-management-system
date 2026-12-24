import axios from 'axios';

const API_TIMEOUT_MS = 30_000;
const AUTH_TOKEN_STORAGE_KEY = 'authToken';

/**
 * Resolves the API base URL from the environment.
 * No backend URL is hardcoded in source so deployments stay environment-driven.
 */
const resolveApiBaseUrl = (): string => {
  const rawBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

  if (!rawBaseUrl) {
    throw new Error(
      'Missing VITE_API_BASE_URL. Set it in your environment file (see .env.example).'
    );
  }

  const isSameOriginPath = rawBaseUrl.startsWith('/') && !rawBaseUrl.startsWith('//');

  if (!isSameOriginPath) {
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(rawBaseUrl);
    } catch {
      throw new Error(`Invalid VITE_API_BASE_URL: "${rawBaseUrl}" is not a valid URL.`);
    }

    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      throw new Error('VITE_API_BASE_URL must use the http or https protocol.');
    }
  }

  // Normalize trailing slashes so request paths never produce double slashes.
  return rawBaseUrl.replace(/\/+$/, '') || '/';
};

export const api = axios.create({
  baseURL: resolveApiBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: API_TIMEOUT_MS,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
