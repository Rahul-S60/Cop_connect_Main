
export interface BiometricData {
  fingerprintHash?: string;
  faceRecognitionData?: string;
  lastUpdated: string;
}

export interface Officer {
  id: string;
  name: string;
  badgeId: string;
  rank: string;
  station: string;
  status: 'active' | 'inactive';
  biometricData?: BiometricData;
  assignedLocation?: {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    radiusMeters: number;
  };
}
