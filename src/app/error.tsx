'use client';

import { useEffect } from 'react';

import { Button } from '@/components/base/buttons/button';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h2 className="text-display-xs font-semibold text-primary">Something went wrong</h2>
      <p className="text-md text-tertiary">An unexpected error occurred. Please try again.</p>
      <Button color="primary" size="md" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
