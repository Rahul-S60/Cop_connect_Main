
export interface User {
  id: string;
  name: string;
  role: 'officer' | 'admin';
  badgeId?: string;
  rank?: string;
  station?: string;
  contact?: string;
  profileImage?: string;
  assignedLocation?: {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    radiusMeters: number;
  };
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}

export interface JwtPayload {
  sub: string;
  name: string;
  role: 'officer' | 'admin';
  badgeId?: string;
  rank?: string;
  station?: string;
  contact?: string;
  profileImage?: string;
  assignedLocation?: {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    radiusMeters: number;
  };
  exp: number;
  iat: number;
}
