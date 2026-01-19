'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { getErrorMessage } from '@/modules/common/libs/getErrorMessage';

import { authAPI } from '../api/authAPI';
import type { ResetPasswordRequest } from '../types';

export const useResetPasswordMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: ResetPasswordRequest) => authAPI.resetPassword(payload),
    onSuccess: () => {
      toast.success('Password reset successfully');
      router.push('/auth/login');
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, 'Failed to reset password'));
    },
  });
};
