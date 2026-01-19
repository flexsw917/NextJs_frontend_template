import { env } from '@/libs/env';

export const AUTH_COOKIES = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
} as const;

// Access token cookie options - NOT httpOnly so it can be read by JavaScript
export const ACCESS_TOKEN_COOKIE_OPTIONS = {
  httpOnly: false,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

// Refresh token cookie options - NOT httpOnly so it can be read by JavaScript
export const REFRESH_TOKEN_COOKIE_OPTIONS = {
  httpOnly: false,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

// Legacy option for backward compatibility
export const COOKIE_OPTIONS = {
  httpOnly: false,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

export const ACCESS_TOKEN_MAX_AGE = env.ACCESS_TOKEN_MAX_AGE;
export const REFRESH_TOKEN_MAX_AGE = env.REFRESH_TOKEN_MAX_AGE;
