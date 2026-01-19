'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { getErrorMessage } from '@/modules/common/libs/getErrorMessage';

import { useAuth } from '@/contexts/auth-context';
import { tokenService } from '@/services';

import { authAPI } from '../api/authAPI';
import type { SigninRequest } from '../types';

export const useSigninMutation = () => {
  const { setAuthData } = useAuth();
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: SigninRequest) => authAPI.signin(payload),
    onSuccess: async (data) => {
      await tokenService.setTokens(data.accessToken, data.refreshToken);
      setAuthData(data.user);
      toast.success('Signed in successfully');
      console.log(data);
      if (!data.user.emailVerified) {
        router.push('/auth/verify-email');
      } else {
        router.push('/dashboard');
      }
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, 'Sign in failed'));
    },
  });
};
