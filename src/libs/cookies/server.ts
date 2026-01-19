import { cookies } from 'next/headers';

import {
  ACCESS_TOKEN_COOKIE_OPTIONS,
  ACCESS_TOKEN_MAX_AGE,
  AUTH_COOKIES,
  REFRESH_TOKEN_COOKIE_OPTIONS,
  REFRESH_TOKEN_MAX_AGE,
} from './constants';

export async function getAccessToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIES.ACCESS_TOKEN)?.value;
}

export async function getRefreshToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIES.REFRESH_TOKEN)?.value;
}

export async function setAuthTokens(accessToken: string, refreshToken: string): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(AUTH_COOKIES.ACCESS_TOKEN, accessToken, {
    ...ACCESS_TOKEN_COOKIE_OPTIONS,
    maxAge: ACCESS_TOKEN_MAX_AGE,
  });

  cookieStore.set(AUTH_COOKIES.REFRESH_TOKEN, refreshToken, {
    ...REFRESH_TOKEN_COOKIE_OPTIONS,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });
}

export async function clearAuthTokens(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(AUTH_COOKIES.ACCESS_TOKEN);
  cookieStore.delete(AUTH_COOKIES.REFRESH_TOKEN);
}

export async function hasValidToken(): Promise<boolean> {
  const accessToken = await getAccessToken();
  return !!accessToken;
}
