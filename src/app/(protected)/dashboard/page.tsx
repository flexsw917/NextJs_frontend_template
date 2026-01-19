'use client';

import { useLogoutMutation } from '@/modules/auth/services/useLogoutMutation';

import { Button } from '@/components/base/buttons/button';

export default function DashboardPage() {
  const { mutate: logout, isPending } = useLogoutMutation();

  return (
    <div className="flex h-full flex-col items-center justify-center p-8">
      <h1 className="text-display-sm font-semibold text-primary">Dashboard</h1>
      <p className="mt-2 text-md text-tertiary">Welcome to your protected dashboard.</p>
      <Button
        color="link-gray"
        size="md"
        onClick={() => logout()}
        isLoading={isPending}
        className="mt-6"
      >
        Logout
      </Button>
    </div>
  );
}
