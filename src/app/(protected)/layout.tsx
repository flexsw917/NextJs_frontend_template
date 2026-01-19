import type { ReactNode } from 'react';
import { dehydrate, QueryClient } from '@tanstack/react-query';
import Link from 'next/link';

import { userQueryKeys } from '@/modules/users/constants';
import { UserAvatarDropdown } from '@/modules/users/ui';

import { ThemeToggler } from '@/components/base/theme-toggler';
import { EmailVerifiedGuard } from '@/components/guards';
import { getUserProfile } from '@/libs/server';
import { HydrationProvider } from '@/providers/hydration-provider';

interface ProtectedLayoutProps {
  children: ReactNode;
}

export default async function ProtectedLayout({ children }: ProtectedLayoutProps) {
  const queryClient = new QueryClient();

  const user = await getUserProfile();

  if (user) {
    queryClient.setQueryData(userQueryKeys.profile(), user);
  }

  return (
    <HydrationProvider state={dehydrate(queryClient)}>
      <div className="flex h-full flex-col overflow-auto">
        <header className="border-b border-primary py-4">
          <div className="mx-auto flex max-w-container items-center justify-between px-6">
            <Link href="/" className="text-xl font-semibold text-primary">
              Template
            </Link>

            <nav className="flex items-center gap-3">
              <ThemeToggler />
              <UserAvatarDropdown />
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <EmailVerifiedGuard>{children}</EmailVerifiedGuard>
        </main>
      </div>
    </HydrationProvider>
  );
}
