
import type { AuthState } from "@/types/auth";

/**
 * Selectors for authentication state - Works with MongoDB auth
 */

export const getAuthState = (): AuthState => {
  const mongoAuth = localStorage.getItem('copconnect_auth');
  if (mongoAuth) {
    try {
      const parsed = JSON.parse(mongoAuth);
      if (parsed.isAuthenticated && parsed.user && parsed.token) {
        return parsed;
      }
    } catch (error) {
      console.error('Error parsing MongoDB auth:', error);
      localStorage.removeItem('copconnect_auth');
    }
  }
  
  return {
    isAuthenticated: false,
    user: null,
    token: null
  };
};

export const isAuthenticated = (): boolean => {
  const authState = getAuthState();
  return authState.isAuthenticated && !!authState.token && !!authState.user;
};

export const isAdmin = (): boolean => {
  const authState = getAuthState();
  return authState.isAuthenticated && authState.user?.role === "admin";
};
