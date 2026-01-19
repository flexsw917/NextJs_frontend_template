import { NextRequest, NextResponse } from 'next/server';

import { clearAuthTokens, getAccessToken, setAuthTokens } from '@/libs/cookies';

export async function GET() {
  const accessToken = await getAccessToken();

  return NextResponse.json({
    isAuthenticated: !!accessToken,
  });
}

export async function POST(request: NextRequest) {
  try {
    const { accessToken, refreshToken } = await request.json();

    if (!accessToken || !refreshToken) {
      return NextResponse.json({ error: 'Missing tokens' }, { status: 400 });
    }

    await setAuthTokens(accessToken, refreshToken);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to set tokens' }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    await clearAuthTokens();

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to clear tokens' }, { status: 500 });
  }
}
