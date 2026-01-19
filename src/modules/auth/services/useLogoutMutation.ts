'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { getErrorMessage } from '@/modules/common/libs/getErrorMessage';

import { useAuth } from '@/contexts/auth-context';

import { authAPI } from '../api/authAPI';

export const useLogoutMutation = () => {
  const { clearAuth } = useAuth();
  const router = useRouter();

  return useMutation({
    mutationFn: () => authAPI.logout(),
    onSuccess: async () => {
      await clearAuth();
      toast.success('Logged out successfully');
      router.push('/auth/login');
    },
    onError: async (error: unknown) => {
      await clearAuth();
      toast.error(getErrorMessage(error, 'Logout failed'));
      router.push('/auth/login');
    },
  });
};
