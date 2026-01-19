'use client';

import type { ReactNode } from 'react';

import { AuthProvider as AuthContextProvider } from '@/contexts/auth-context';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  return <AuthContextProvider>{children}</AuthContextProvider>;
}
