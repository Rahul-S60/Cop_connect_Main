import type { User, AuthState } from '@/types/auth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// MongoDB Auth - Client-side functions that will communicate with backend API
export const mongoLogin = async (username: string, password: string): Promise<AuthState> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      let error;
      try {
        error = JSON.parse(errorText);
      } catch {
        error = { message: errorText || 'Login failed' };
      }
      throw new Error(error.message || 'Login failed');
    }

    const data = await response.json();
    
    const authState: AuthState = {
      isAuthenticated: true,
      user: data.user,
      token: data.token,
    };

    // Store the auth state
    localStorage.setItem('copconnect_auth', JSON.stringify(authState));
    
    return authState;

  } catch (error) {
    throw error instanceof Error ? error : new Error('Login failed');
  }
};

export const mongoLogout = (): void => {
  localStorage.removeItem('copconnect_auth');
};

export const createUserAccount = async (userData: {
  username: string;
  password: string;
  email: string;
  role: 'officer' | 'admin';
  name: string;
  badgeId?: string;
  rank?: string;
  station?: string;
  contact?: string;
}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create user');
    }

    return await response.json();
  } catch (error: any) {
    console.error('Create user error:', error);
    // Provide more detailed error messages
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to create user account');
  }
};

export const getAllUserAccounts = async () => {
  try {
    // Get token from auth state
    const authStateStr = localStorage.getItem('copconnect_auth');
    
    if (!authStateStr) {
      throw new Error('Not authenticated - please login first');
    }
    
    const authState = JSON.parse(authStateStr);
    const token = authState?.token;
    
    if (!token) {
      throw new Error('Not authenticated - please login first');
    }
    
    const response = await fetch(`${API_BASE_URL}/api/auth/users`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error('Failed to fetch users');
    }

    const users = await response.json();
    return users;
  } catch (error) {
    throw error;
  }
};

export const getCurrentUser = async (): Promise<User> => {
  try {
    const authStateStr = localStorage.getItem('copconnect_auth');
    
    if (!authStateStr) {
      throw new Error('Not authenticated');
    }
    
    const authState = JSON.parse(authStateStr);
    const token = authState?.token;
    
    if (!token) {
      throw new Error('No token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch current user');
    }

    const user = await response.json();
    
    // Update auth state with latest user data
    const updatedAuthState: AuthState = {
      ...authState,
      user,
    };
    localStorage.setItem('copconnect_auth', JSON.stringify(updatedAuthState));
    
    return user;
  } catch (error) {
    throw error;
  }
};
