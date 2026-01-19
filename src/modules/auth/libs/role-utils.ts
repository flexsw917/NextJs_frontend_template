import { ALLOWED_LOGIN_ROLES, Role, ROLE_HIERARCHY } from '../constants';

export const isAtLeast = (userRole: Role, minimumRole: Role): boolean => {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[minimumRole];
};

export const hasRole = (userRole: Role, allowedRoles: Role[]): boolean => {
  return allowedRoles.includes(userRole);
};

export const canLogin = (role: Role): boolean => {
  return ALLOWED_LOGIN_ROLES.includes(role);
};
