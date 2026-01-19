'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { getErrorMessage } from '@/modules/common/libs/getErrorMessage';
import { userQueryKeys } from '@/modules/users/constants';

import { authAPI } from '../api/authAPI';
import type { VerifyEmailRequest } from '../types';

export const useVerifyEmailMutation = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: VerifyEmailRequest) => authAPI.verifyEmail(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userQueryKeys.profile() });
      toast.success('Email verified successfully');
      router.push('/dashboard');
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, 'Failed to verify email'));
    },
  });
};
