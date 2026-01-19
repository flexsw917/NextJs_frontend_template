'use client';

import { type ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { useAuth } from '@/contexts/auth-context';

import { PageLoading } from '../page-loading';

interface EmailVerifiedGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function EmailVerifiedGuard({ children, fallback }: EmailVerifiedGuardProps) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated && user && !user.emailVerified) {
      router.replace('/auth/verify-email');
    }
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading) {
    return fallback ?? <PageLoading />;
  }

  if (!isAuthenticated || !user) {
    return fallback ?? <PageLoading />;
  }

  if (!user.emailVerified) {
    return fallback ?? <PageLoading />;
  }

  return <>{children}</>;
}
