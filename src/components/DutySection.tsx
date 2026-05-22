
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/components/ui/use-toast";
import { 
  getCurrentLocation, 
  isAtDutyLocation, 
  watchLocation, 
  detectLocationSpoofing,
  validateLocationOverTime,
  getAccuracyDescription,
  LocationAccuracyLevel,
  Location
} from "@/utils/geolocation";
import { getAuthState } from "@/utils/auth";
import { getAssignedDuty, mockAttendanceRecords } from "@/utils/mockData";

// Import the new components
import DutyHeader from "./duty/DutyHeader";
import LocationPermissionAlert from "./duty/LocationPermissionAlert";
import DutyAssignmentCard from "./duty/DutyAssignmentCard";
import VerificationCard from "./duty/VerificationCard";
import AttendanceHistory from "./duty/AttendanceHistory";

const DutySection = () => {
  const [currentLocation, setCurrentLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationAccuracy, setLocationAccuracy] = useState<number | null>(null);
  const [locationHistory, setLocationHistory] = useState<Location[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAtLocation, setIsAtLocation] = useState(false);
  const [isBiometricVerified, setIsBiometricVerified] = useState(false);
  const [attendanceRecords, setAttendanceRecords] = useState(mockAttendanceRecords);
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [locationPermissionDenied, setLocationPermissionDenied] = useState(false);
  const [distanceToLocation, setDistanceToLocation] = useState<number | null>(null);
  const [isAccuracyReliable, setIsAccuracyReliable] = useState(true);
  const locationWatcherRef = useRef<(() => void) | null>(null);
  
  const { toast } = useToast();
  
  const { user } = getAuthState();
  const assignedDuty = getAssignedDuty(user?.id || '');

  useEffect(() => {
    // Check if today's attendance is already marked
    const today = new Date().toISOString().split('T')[0];
    const todayRecord = attendanceRecords.find(record => 
      record.checkInTime.startsWith(today)
    );
    
    if (todayRecord) {
      setAttendanceMarked(true);
    }
    
    // Clean up location watcher when component unmounts
    return () => {
      if (locationWatcherRef.current) {
        locationWatcherRef.current();
      }
    };
  }, [attendanceRecords]);

  const getLocationHandler = async () => {
    setIsLoading(true);
    try {
      // Use the enhanced geolocation API with high accuracy
      const location = await getCurrentLocation(LocationAccuracyLevel.HIGH);
      
      setCurrentLocation({
        latitude: location.latitude,
        longitude: location.longitude
      });
      
      setLocationAccuracy(location.accuracy);
      setLocationHistory(prev => [...prev, location].slice(-5)); // Keep last 5 locations
      
      const locationStatus = isAtDutyLocation(location, assignedDuty);
      setIsAtLocation(locationStatus.isAtLocation);
      setDistanceToLocation(locationStatus.distanceToLocation);
      setIsAccuracyReliable(locationStatus.accuracyReliable);
      
      // Check for suspicious location behavior
      const spoofCheck = detectLocationSpoofing(location, locationHistory);
      if (spoofCheck.suspicious) {
        toast({
          title: "Suspicious Location Detected",
          description: spoofCheck.reason || "Your location appears to be modified or inaccurate.",
          variant: "destructive",
        });
        return;
      }
      
      // Start watching location for continuous verification
      if (!locationWatcherRef.current && !attendanceMarked) {
        startLocationWatcher();
      }
      
      const accuracyDesc = getAccuracyDescription(location.accuracy);
      
      toast({
        title: locationStatus.isAtLocation ? "Location Verified" : "Not at Duty Location",
        description: locationStatus.isAtLocation 
          ? `You are within the assigned duty area. Location accuracy: ${accuracyDesc}` 
          : `You are ${locationStatus.distanceToLocation.toFixed(0)}m away from your duty location. Accuracy: ${accuracyDesc}`,
        variant: locationStatus.isAtLocation ? "default" : "destructive",
      });
    } catch (error) {
      console.error("Location error:", error);
      
      // Check if it's a permission denied error
      if (error instanceof GeolocationPositionError && error.code === error.PERMISSION_DENIED) {
        setLocationPermissionDenied(true);
      }
      
      toast({
        title: "Location Error",
        description: "Could not access your location. Please check permissions.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const startLocationWatcher = () => {
    // Stop any existing watcher
    if (locationWatcherRef.current) {
      locationWatcherRef.current();
    }
    
    // Start a new watcher
    locationWatcherRef.current = watchLocation(
      (location) => {
        setCurrentLocation({
          latitude: location.latitude,
          longitude: location.longitude
        });
        
        setLocationAccuracy(location.accuracy);
        setLocationHistory(prev => [...prev, location].slice(-5)); // Keep last 5 locations
        
        const locationStatus = isAtDutyLocation(location, assignedDuty);
        setIsAtLocation(locationStatus.isAtLocation);
        setDistanceToLocation(locationStatus.distanceToLocation);
        setIsAccuracyReliable(locationStatus.accuracyReliable);
      },
      (error) => {
        console.error("Location watcher error:", error);
        if (error.code === error.PERMISSION_DENIED) {
          setLocationPermissionDenied(true);
          toast({
            title: "Location Permission Denied",
            description: "You must enable location services to verify your attendance.",
            variant: "destructive",
          });
        }
      },
      LocationAccuracyLevel.MEDIUM
    );
  };

  const simulateBiometricVerification = () => {
    setIsLoading(true);
    
    // Verify location is consistent over time
    const locationValidation = validateLocationOverTime(locationHistory, assignedDuty);
    
    if (!locationValidation.valid) {
      toast({
        title: "Location Validation Failed",
        description: `Your location appears to be unstable or unreliable (${(locationValidation.confidence * 100).toFixed(0)}% confidence).`,
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }
    
    // Simulate biometric verification process with timeout
    setTimeout(() => {
      setIsBiometricVerified(true);
      toast({
        title: "Biometric Verified",
        description: "Your fingerprint has been verified successfully.",
        variant: "default",
      });
      setIsLoading(false);
    }, 2000);
  };

  const markAttendance = () => {
    if (!isAtLocation || !isBiometricVerified) {
      toast({
        title: "Cannot Mark Attendance",
        description: "You must be at your duty location and verify your biometrics.",
        variant: "destructive",
      });
      return;
    }
    
    // Final location validation before marking attendance
    if (locationHistory.length >= 3) {
      const finalValidation = validateLocationOverTime(locationHistory, assignedDuty);
      if (!finalValidation.valid) {
        toast({
          title: "Location Validation Failed",
          description: "Multiple location checks failed. Please try again.",
          variant: "destructive",
        });
        return;
      }
    }

    setIsLoading(true);
    
    // Simulate marking attendance with timeout
    setTimeout(() => {
      const now = new Date();
      const newRecord = {
        id: `${attendanceRecords.length + 1}`,
        officerId: user?.id || '',
        dutyLocationId: assignedDuty.id,
        dutyLocationName: assignedDuty.name,
        checkInTime: now.toISOString(),
        status: 'present' as const,
        verified: true,
        latitude: currentLocation?.latitude || 0,
        longitude: currentLocation?.longitude || 0,
      };
      
      setAttendanceRecords([newRecord, ...attendanceRecords]);
      setAttendanceMarked(true);
      
      // Stop watching location after successfully marking attendance
      if (locationWatcherRef.current) {
        locationWatcherRef.current();
        locationWatcherRef.current = null;
      }
      
      toast({
        title: "Attendance Marked",
        description: `Attendance recorded at ${now.toLocaleTimeString()} for ${assignedDuty.name}`,
        variant: "default",
      });
      
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <DutyHeader />
      
      <LocationPermissionAlert show={locationPermissionDenied} />

      <div className="grid gap-6 md:grid-cols-2">
        <DutyAssignmentCard
          assignedDuty={assignedDuty}
          currentLocation={currentLocation}
          isAtLocation={isAtLocation}
          isBiometricVerified={isBiometricVerified}
          attendanceMarked={attendanceMarked}
        />

        <VerificationCard 
          isLoading={isLoading}
          isAtLocation={isAtLocation}
          isBiometricVerified={isBiometricVerified}
          attendanceMarked={attendanceMarked}
          currentLocation={currentLocation}
          locationAccuracy={locationAccuracy}
          distanceToLocation={distanceToLocation}
          isAccuracyReliable={isAccuracyReliable}
          onGetLocation={getLocationHandler}
          onBiometricVerify={simulateBiometricVerification}
          onMarkAttendance={markAttendance}
        />
      </div>

      <AttendanceHistory attendanceRecords={attendanceRecords} />
    </div>
  );
};

export default DutySection;
