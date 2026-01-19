export const userQueryKeys = {
  all: ['users'] as const,
  profile: () => [...userQueryKeys.all, 'profile'] as const,
  detail: (id: string) => [...userQueryKeys.all, 'detail', id] as const,
};
