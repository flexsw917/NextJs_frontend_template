import axiosInstance from '@/services';

import type {
  ChangePasswordRequest,
  RequestEmailChangeRequest,
  UpdateUserRequest,
  User,
  VerifyEmailChangeRequest,
} from '../types';

const USERS_ROUTES = {
  me: '/users/me',
  changePassword: '/users/me/password',
  requestEmailChange: '/users/me/email/request',
  verifyEmailChange: '/users/me/email/verify',
} as const;

export const usersAPI = {
  getMe: () => axiosInstance.get<User>(USERS_ROUTES.me).then((res) => res.data),

  getUserById: (id: string) => axiosInstance.get<User>(`/users/${id}`).then((res) => res.data),

  updateMe: (payload: UpdateUserRequest) =>
    axiosInstance.patch<User>(USERS_ROUTES.me, payload).then((res) => res.data),

  changePassword: (payload: ChangePasswordRequest) =>
    axiosInstance.patch<void>(USERS_ROUTES.changePassword, payload).then((res) => res.data),

  requestEmailChange: (payload: RequestEmailChangeRequest) =>
    axiosInstance.post<void>(USERS_ROUTES.requestEmailChange, payload).then((res) => res.data),

  verifyEmailChange: (payload: VerifyEmailChangeRequest) =>
    axiosInstance.post<void>(USERS_ROUTES.verifyEmailChange, payload).then((res) => res.data),
};
