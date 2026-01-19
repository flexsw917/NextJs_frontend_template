import { Suspense } from 'react';

import { ResetPasswordForm } from '@/modules/auth/ui';

import { LoadingIndicator } from '@/components/application/loading-indicator/loading-indicator';

function ResetPasswordContent() {
  return <ResetPasswordForm />;
}

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-display-sm font-semibold text-primary">Set new password</h1>
          <p className="mt-2 text-md text-tertiary">
            Your new password must be different from previously used passwords.
          </p>
        </div>

        <Suspense fallback={<LoadingIndicator />}>
          <ResetPasswordContent />
        </Suspense>
      </div>
    </div>
  );
}
