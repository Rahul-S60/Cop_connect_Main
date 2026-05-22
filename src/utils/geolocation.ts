
// Geolocation utilities for Cop Connect

export interface Location {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
  altitude?: number | null;
  heading?: number | null;
  speed?: number | null;
}

export interface DutyLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
}

export enum LocationAccuracyLevel {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low'
}

export interface GeolocationOptions {
  enableHighAccuracy: boolean;
  timeout: number;
  maximumAge: number;
}

// Default options based on accuracy requirements
const accuracyOptions: Record<LocationAccuracyLevel, GeolocationOptions> = {
  [LocationAccuracyLevel.HIGH]: {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0 // Always get fresh position
  },
  [LocationAccuracyLevel.MEDIUM]: {
    enableHighAccuracy: true,
    timeout: 15000,
    maximumAge: 30000 // 30 seconds
  },
  [LocationAccuracyLevel.LOW]: {
    enableHighAccuracy: false,
    timeout: 20000,
    maximumAge: 60000 // 1 minute
  }
};

// Get current location from browser with enhanced accuracy options
export const getCurrentLocation = (
  accuracyLevel: LocationAccuracyLevel = LocationAccuracyLevel.HIGH
): Promise<Location> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
          altitude: position.coords.altitude,
          heading: position.coords.heading,
          speed: position.coords.speed
        });
      },
      (error) => {
        reject(error);
      },
      accuracyOptions[accuracyLevel]
    );
  });
};

// Watch location with continuous updates
export const watchLocation = (
  onLocationUpdate: (location: Location) => void,
  onError?: (error: GeolocationPositionError) => void,
  accuracyLevel: LocationAccuracyLevel = LocationAccuracyLevel.HIGH
): (() => void) => {
  if (!navigator.geolocation) {
    if (onError) {
      onError({ code: 2, message: 'Geolocation is not supported by your browser' } as GeolocationPositionError);
    }
    return () => {};
  }
  
  const watchId = navigator.geolocation.watchPosition(
    (position) => {
      onLocationUpdate({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: position.timestamp,
        altitude: position.coords.altitude,
        heading: position.coords.heading,
        speed: position.coords.speed
      });
    },
    (error) => {
      if (onError) {
        onError(error);
      }
    },
    accuracyOptions[accuracyLevel]
  );
  
  // Return function to clear watch
  return () => {
    navigator.geolocation.clearWatch(watchId);
  };
};

// Calculate distance between two points using Haversine formula (more accurate for Earth's surface)
export const calculateDistance = (
  lat1: number, 
  lon1: number, 
  lat2: number, 
  lon2: number
): number => {
  const R = 6371e3; // Earth radius in meters
  const φ1 = lat1 * Math.PI/180;
  const φ2 = lat2 * Math.PI/180;
  const Δφ = (lat2-lat1) * Math.PI/180;
  const Δλ = (lon2-lon1) * Math.PI/180;

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  return R * c;
};

// Check if user is at duty location with enhanced accuracy check
export const isAtDutyLocation = (
  currentLocation: Location, 
  dutyLocation: DutyLocation,
  accuracyThreshold: number = 50 // Default max tolerable accuracy in meters
): { isAtLocation: boolean; distanceToLocation: number; accuracyReliable: boolean } => {
  const distance = calculateDistance(
    currentLocation.latitude,
    currentLocation.longitude,
    dutyLocation.latitude,
    dutyLocation.longitude
  );
  
  // Check if reading is reliable based on accuracy
  const accuracyReliable = currentLocation.accuracy <= accuracyThreshold;
  
  // Account for GPS accuracy by considering it in the distance calculation
  const adjustedDistance = accuracyReliable 
    ? distance 
    : distance + currentLocation.accuracy;
  
  return {
    isAtLocation: adjustedDistance <= dutyLocation.radiusMeters,
    distanceToLocation: distance,
    accuracyReliable
  };
};

// Check for potential location spoofing
export const detectLocationSpoofing = (
  location: Location,
  previousLocations: Location[] = []
): { suspicious: boolean; reason?: string } => {
  // Check for unrealistic speed (if we have previous locations)
  if (previousLocations.length > 0) {
    const previousLocation = previousLocations[previousLocations.length - 1];
    const timeDiff = (location.timestamp - previousLocation.timestamp) / 1000; // in seconds
    
    if (timeDiff > 0) {
      const distance = calculateDistance(
        location.latitude, location.longitude,
        previousLocation.latitude, previousLocation.longitude
      );
      
      const speed = distance / timeDiff; // meters per second
      
      // If speed > 500 km/h (139 m/s), it's suspicious
      if (speed > 139 && distance > 100) {
        return { 
          suspicious: true, 
          reason: `Unrealistic movement speed detected: ${(speed * 3.6).toFixed(1)} km/h` 
        };
      }
    }
  }
  
  // Check for suspiciously perfect accuracy
  if (location.accuracy === 0) {
    return { suspicious: true, reason: 'Perfect accuracy is suspicious' };
  }
  
  // Check for unrealistic accuracy (too good to be true)
  if (location.accuracy < 1 && navigator.userAgent.toLowerCase().includes('android')) {
    return { suspicious: true, reason: 'Unrealistically high accuracy detected' };
  }
  
  return { suspicious: false };
};

// Validate location over time for advanced verification
export const validateLocationOverTime = (
  locations: Location[],
  dutyLocation: DutyLocation,
  minSamples: number = 3,
  timeThresholdMs: number = 30000 // 30 seconds
): { valid: boolean; confidence: number } => {
  if (locations.length < minSamples) {
    return { valid: false, confidence: 0 };
  }
  
  // Check that all samples are recent enough
  const now = Date.now();
  const recentLocations = locations.filter(loc => 
    (now - loc.timestamp) <= timeThresholdMs
  );
  
  if (recentLocations.length < minSamples) {
    return { valid: false, confidence: 0 };
  }
  
  // Check how many locations are within the duty area
  let withinDutyCounter = 0;
  
  for (const location of recentLocations) {
    const { isAtLocation } = isAtDutyLocation(location, dutyLocation);
    if (isAtLocation) {
      withinDutyCounter++;
    }
  }
  
  const confidence = withinDutyCounter / recentLocations.length;
  
  return {
    valid: confidence >= 0.7, // At least 70% of readings should be within the duty location
    confidence
  };
};

// Get estimated accuracy range description
export const getAccuracyDescription = (accuracy: number): string => {
  if (accuracy < 10) {
    return 'Excellent (±10m)';
  } else if (accuracy < 30) {
    return 'Good (±30m)';
  } else if (accuracy < 100) {
    return 'Moderate (±100m)';
  } else if (accuracy < 500) {
    return 'Poor (±500m)';
  } else {
    return 'Very Poor (>500m)';
  }
};

// Mock duty locations for demo
export const mockDutyLocations: DutyLocation[] = [
  {
    id: '1',
    name: 'Central Police Station',
    latitude: 12.9716,
    longitude: 77.5946,
    radiusMeters: 100
  },
  {
    id: '2',
    name: 'City Market Checkpoint',
    latitude: 12.9613,
    longitude: 77.5764,
    radiusMeters: 50
  },
  {
    id: '3',
    name: 'Metro Station Security',
    latitude: 12.9857,
    longitude: 77.5859,
    radiusMeters: 75
  }
];

// For demo purposes, this function allows us to simulate being at a location
export const simulateLocation = (dutyLocation: DutyLocation, accuracyRange: number = 10): Location => {
  // Add small random offset within the radius
  const randOffset = (Math.random() * 0.8) * dutyLocation.radiusMeters;
  const randAngle = Math.random() * 2 * Math.PI;
  
  // Convert meters to approximate degrees
  const latOffset = randOffset / 111000 * Math.cos(randAngle);
  const lonOffset = randOffset / (111000 * Math.cos(dutyLocation.latitude * Math.PI/180)) * Math.sin(randAngle);
  
  return {
    latitude: dutyLocation.latitude + latOffset,
    longitude: dutyLocation.longitude + lonOffset,
    accuracy: Math.max(5, Math.floor(Math.random() * accuracyRange)),
    timestamp: Date.now(),
    altitude: Math.random() > 0.5 ? Math.random() * 100 : null,
    heading: Math.random() > 0.5 ? Math.random() * 360 : null,
    speed: Math.random() > 0.5 ? Math.random() * 5 : null
  };
};
