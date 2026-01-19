import axios, { AxiosError, AxiosRequestConfig } from 'axios';

import { getAccessTokenFromCookie } from '@/libs/cookies/client';
import { env } from '@/libs/env';

import { tokenService } from './token';

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: AxiosError | null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve();
    }
  });

  failedQueue = [];
};

const commonAxiosConfig = {
  baseURL: env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
};

const axiosInstance = axios.create(commonAxiosConfig);

const authAxiosInstance = axios.create(commonAxiosConfig);

// Request interceptor to attach Authorization header with Bearer token
axiosInstance.interceptors.request.use(
  (config) => {
    // Skip adding token for auth-related endpoints to avoid circular dependencies
    if (config.url?.includes('/auth/token') || config.url?.includes('/auth/refresh')) {
      return config;
    }

    // Only run on client side
    if (typeof window !== 'undefined') {
      const token = getAccessTokenFromCookie();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

const PROTECTED_ROUTES = ['/dashboard', '/auth/verify-email'];

const isOnProtectedRoute = (): boolean => {
  if (typeof window === 'undefined') return false;
  const pathname = window.location.pathname;
  return PROTECTED_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    if (originalRequest._retry) {
      await tokenService.clearTokens();
      if (isOnProtectedRoute()) {
        window.location.href = '/auth/login';
      }
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then(() => {
          return axiosInstance(originalRequest);
        })
        .catch((err) => {
          return Promise.reject(err);
        });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const success = await tokenService.refreshTokens();

      if (!success) {
        throw new Error('Failed to refresh token');
      }

      processQueue(null);

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      await tokenService.clearTokens();
      processQueue(refreshError as AxiosError);
      if (isOnProtectedRoute()) {
        window.location.href = '/auth/login';
      }
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

authAxiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

export default axiosInstance;
export { authAxiosInstance };
export { tokenService };
