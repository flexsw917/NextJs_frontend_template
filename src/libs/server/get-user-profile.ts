import { cookies } from 'next/headers';

import type { AuthUser } from '@/modules/auth/types';

import { AUTH_COOKIES } from '@/libs/cookies/constants';
import { env } from '@/libs/env';

export async function getUserProfile(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get(AUTH_COOKIES.ACCESS_TOKEN)?.value;

    if (!accessToken) {
      return null;
    }

    const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/users/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.data as AuthUser;
  } catch {
    return null;
  }
}
