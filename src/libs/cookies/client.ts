import { AUTH_COOKIES } from './constants';

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);

  if (parts.length === 2) {
    return parts.pop()?.split(';').shift() || null;
  }

  return null;
}

export function getAccessTokenFromCookie(): string | null {
  return getCookie(AUTH_COOKIES.ACCESS_TOKEN);
}

export function getRefreshTokenFromCookie(): string | null {
  return getCookie(AUTH_COOKIES.REFRESH_TOKEN);
}

export function hasAccessToken(): boolean {
  return !!getAccessTokenFromCookie();
}
