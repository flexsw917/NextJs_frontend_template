import { useQuery } from '@tanstack/react-query';

import { usersAPI } from '../api/usersAPI';
import { userQueryKeys } from '../constants';

interface UseUserProfileOptions {
  enabled?: boolean;
}

export const useUserProfile = (options: UseUserProfileOptions = {}) => {
  const { enabled = true } = options;

  return useQuery({
    queryKey: userQueryKeys.profile(),
    queryFn: usersAPI.getMe,
    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled,
  });
};
