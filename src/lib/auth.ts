import { AdminUser } from '../types';

const AUTH_KEY = 'atulya_portfolio_auth';

export const login = (user: AdminUser) => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
};

export const logout = () => {
  localStorage.removeItem(AUTH_KEY);
};

export const getCurrentUser = (): AdminUser | null => {
  const data = localStorage.getItem(AUTH_KEY);
  return data ? JSON.parse(data) : null;
};

export const isAuthenticated = (): boolean => {
  return !!getCurrentUser();
};
