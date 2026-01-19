const requiredEnvVars = ['NEXT_PUBLIC_API_BASE_URL'] as const;

type EnvVar = (typeof requiredEnvVars)[number];

function getEnvVar(name: EnvVar): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function validateEnv(): void {
  const missing: string[] = [];

  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      missing.push(envVar);
    }
  }

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

export const env = {
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api',
  ACCESS_TOKEN_MAX_AGE: process.env.ACCESS_TOKEN_MAX_AGE
    ? parseInt(process.env.ACCESS_TOKEN_MAX_AGE, 10)
    : 15 * 60,
  REFRESH_TOKEN_MAX_AGE: process.env.REFRESH_TOKEN_MAX_AGE
    ? parseInt(process.env.REFRESH_TOKEN_MAX_AGE, 10)
    : 7 * 24 * 60 * 60,
} as const;

if (typeof window === 'undefined') {
  validateEnv();
}

export { getEnvVar, validateEnv };
