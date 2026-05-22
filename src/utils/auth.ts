
/**
 * Authentication utility module - Entry point
 * 
 * This file re-exports all authentication-related functionality 
 * for the MongoDB authentication system.
 */

// Re-export MongoDB auth functions
export { mongoLogin as login, mongoLogout as logout } from './mongoAuth';

// Re-export auth selectors
export { getAuthState, isAuthenticated, isAdmin } from './authSelectors';

// Re-export error classes
export {
  AuthError,
  InvalidCredentialsError,
  NotAuthenticatedError,
  TokenInvalidError,
  UserNotFoundError
} from './authErrors';

// Re-export user account management functions
export { createUserAccount, getAllUserAccounts } from './mongoAuth';
