import { NextResponse } from 'next/server';

import { clearAuthTokens, getRefreshToken, setAuthTokens } from '@/libs/cookies';

export async function POST() {
  try {
    const refreshToken = await getRefreshToken();

    if (!refreshToken) {
      return NextResponse.json({ error: 'No refresh token' }, { status: 401 });
    }

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api';

    const response = await fetch(`${apiBaseUrl}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      await clearAuthTokens();
      return NextResponse.json({ error: 'Failed to refresh token' }, { status: 401 });
    }

    const data = await response.json();

    await setAuthTokens(data.accessToken, data.refreshToken);

    return NextResponse.json({ success: true });
  } catch {
    await clearAuthTokens();
    return NextResponse.json({ error: 'Failed to refresh token' }, { status: 500 });
  }
}
