
import React from 'react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

interface LocationPermissionAlertProps {
  show: boolean;
}

const LocationPermissionAlert = ({ show }: LocationPermissionAlertProps) => {
  if (!show) return null;
  
  return (
    <Alert variant="destructive" className="mb-4">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Location Permission Denied</AlertTitle>
      <AlertDescription>
        You've denied location access. Please enable location permissions in your browser settings to verify your attendance.
      </AlertDescription>
    </Alert>
  );
};

export default LocationPermissionAlert;
