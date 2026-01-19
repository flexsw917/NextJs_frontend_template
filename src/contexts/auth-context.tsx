'use client';

import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import type { AuthUser } from '@/modules/auth/types';
import { userQueryKeys } from '@/modules/users/constants';
import { useUserProfile } from '@/modules/users/services/useUserProfile';

import { hasAccessToken } from '@/libs/cookies/client';
import { tokenService } from '@/services';

type AuthContextType = {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
  setAuthData: (user: AuthUser) => void;
  clearAuth: () => Promise<void>;
  refreshUser: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const queryClient = useQueryClient();
  const [hasToken, setHasToken] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setHasToken(hasAccessToken());
    setIsInitialized(true);
  }, []);

  const {
    data: userProfile,
    isLoading: isLoadingUser,
    isFetched: isUserFetched,
  } = useUserProfile({ enabled: hasToken && isInitialized });

  const user = userProfile ?? null;

  const setUser = (newUser: AuthUser | null) => {
    if (newUser) {
      queryClient.setQueryData(userQueryKeys.profile(), newUser);
    } else {
      queryClient.removeQueries({ queryKey: userQueryKeys.profile() });
    }
  };

  const setAuthData = (newUser: AuthUser) => {
    setHasToken(true);
    queryClient.setQueryData(userQueryKeys.profile(), newUser);
  };

  const clearAuth = async () => {
    await tokenService.clearTokens();
    setHasToken(false);
    queryClient.setQueryData(userQueryKeys.profile(), null);
    queryClient.removeQueries({ queryKey: userQueryKeys.profile() });
  };

  const refreshUser = () => {
    queryClient.invalidateQueries({ queryKey: userQueryKeys.profile() });
  };

  const isLoading = !isInitialized || (hasToken && (!isUserFetched || isLoadingUser));

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        setAuthData,
        clearAuth,
        refreshUser,
        isAuthenticated: !!user,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
