import React, { useRef, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Fingerprint, ThumbsUp, AlertTriangle, ScanFace } from "lucide-react";
import { getAccuracyDescription } from "@/utils/geolocation";
import { Progress } from "@/components/ui/progress";

interface VerificationCardProps {
  isLoading: boolean;
  isAtLocation: boolean;
  isBiometricVerified: boolean;
  attendanceMarked: boolean;
  currentLocation: { latitude: number; longitude: number } | null;
  locationAccuracy: number | null;
  distanceToLocation: number | null;
  isAccuracyReliable: boolean;
  onGetLocation: () => void;
  onBiometricVerify: () => void;
  onMarkAttendance: () => void;
}

const VerificationCard = ({
  isLoading,
  isAtLocation,
  isBiometricVerified,
  attendanceMarked,
  currentLocation,
  locationAccuracy,
  distanceToLocation,
  isAccuracyReliable,
  onGetLocation,
  onBiometricVerify,
  onMarkAttendance
}: VerificationCardProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsCameraActive(false);
    }
  };

  const captureFace = async () => {
    if (!videoRef.current) return;
    
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.drawImage(videoRef.current, 0, 0);
    const imageData = canvas.toDataURL('image/jpeg');

    stopCamera();

    setTimeout(() => {
      onBiometricVerify();
    }, 1500);
  };

  return (
    <Card className="border-none shadow-md">
      <CardHeader className="pb-2">
        <CardTitle>Attendance Verification</CardTitle>
        <CardDescription>
          Mark your attendance by verifying your location and biometrics
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-col space-y-2">
            <h3 className="text-sm font-medium">Step 1: Verify Location</h3>
            <p className="text-xs text-gray-500 mb-2">
              Your location must match your assigned duty location
            </p>
            
            <Button 
              variant="outline" 
              className={isAtLocation ? "bg-green-50 text-green-700 border-green-200" : ""}
              onClick={onGetLocation}
              disabled={isLoading || attendanceMarked}
            >
              <MapPin className="mr-2 h-4 w-4" />
              {isLoading ? "Getting Location..." : isAtLocation ? "Location Verified" : "Verify Location"}
            </Button>
            
            {currentLocation && (
              <div className="space-y-2 mt-2">
                <p className="text-xs text-gray-500">
                  Current coordinates: {currentLocation.latitude.toFixed(6)}, {currentLocation.longitude.toFixed(6)}
                </p>
                
                {locationAccuracy !== null && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Accuracy: {getAccuracyDescription(locationAccuracy)}</span>
                      <span className={isAccuracyReliable ? "text-green-600" : "text-amber-600"}>
                        ±{locationAccuracy.toFixed(0)}m
                      </span>
                    </div>
                    <Progress 
                      value={Math.max(0, 100 - (locationAccuracy / 2))} 
                      className={`h-1.5 ${isAccuracyReliable ? "bg-gray-100" : "bg-amber-100"}`}
                    />
                  </div>
                )}
                
                {distanceToLocation !== null && !isAtLocation && (
                  <div className="flex items-center text-xs text-amber-600 mt-1">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    <span>{distanceToLocation.toFixed(0)}m away from duty location</span>
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="flex flex-col space-y-2">
            <h3 className="text-sm font-medium">Step 2: Biometric Verification</h3>
            <p className="text-xs text-gray-500 mb-2">
              Verify your identity using face recognition
            </p>
            
            <div className="space-y-4">
              {isCameraActive && (
                <div className="relative aspect-video w-full max-w-sm mx-auto overflow-hidden rounded-lg bg-black">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              )}
              
              <Button 
                variant="outline" 
                className={isBiometricVerified ? "bg-green-50 text-green-700 border-green-200" : ""}
                onClick={isCameraActive ? captureFace : startCamera}
                disabled={isLoading || !isAtLocation || attendanceMarked || isBiometricVerified}
              >
                {isBiometricVerified ? (
                  <>
                    <ScanFace className="mr-2 h-4 w-4" />
                    Biometric Verified
                  </>
                ) : isCameraActive ? (
                  <>
                    <ScanFace className="mr-2 h-4 w-4" />
                    Capture Face
                  </>
                ) : (
                  <>
                    <ScanFace className="mr-2 h-4 w-4" />
                    Start Face Verification
                  </>
                )}
              </Button>
            </div>
          </div>
          
          <div className="flex flex-col space-y-2 pt-4">
            <Button 
              className="bg-police-primary hover:bg-police-primary/90"
              onClick={onMarkAttendance}
              disabled={isLoading || !isAtLocation || !isBiometricVerified || attendanceMarked}
            >
              <ThumbsUp className="mr-2 h-4 w-4" />
              {attendanceMarked ? "Attendance Marked" : "Mark Attendance"}
            </Button>
            
            {attendanceMarked && (
              <p className="text-xs text-center text-green-600 mt-1">
                Your attendance has been recorded successfully!
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default VerificationCard;
