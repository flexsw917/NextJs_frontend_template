'use client';

import { type ReactNode } from 'react';
import { type DehydratedState, HydrationBoundary } from '@tanstack/react-query';

interface HydrationProviderProps {
  state: DehydratedState;
  children: ReactNode;
}

export function HydrationProvider({ state, children }: HydrationProviderProps) {
  return <HydrationBoundary state={state}>{children}</HydrationBoundary>;
}
