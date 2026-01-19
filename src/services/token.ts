export const tokenService = {
  async setTokens(accessToken: string, refreshToken: string): Promise<void> {
    await fetch('/api/auth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        accessToken,
        refreshToken,
      }),
    });
  },

  async clearTokens(): Promise<void> {
    await fetch('/api/auth/token', {
      method: 'DELETE',
    });
  },

  async refreshTokens(): Promise<boolean> {
    const response = await fetch('/api/auth/refresh', {
      method: 'POST',
    });
    return response.ok;
  },

  async isAuthenticated(): Promise<boolean> {
    const response = await fetch('/api/auth/token', {
      method: 'GET',
    });
    const data = await response.json();
    return data.isAuthenticated;
  },
};
