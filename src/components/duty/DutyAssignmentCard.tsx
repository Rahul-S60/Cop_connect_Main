
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock } from "lucide-react";
import { DutyLocation } from "@/utils/geolocation";
import MapDisplay from "@/components/MapDisplay";

interface DutyAssignmentCardProps {
  assignedDuty: DutyLocation;
  currentLocation: { latitude: number; longitude: number } | null;
  isAtLocation: boolean;
  isBiometricVerified: boolean;
  attendanceMarked: boolean;
}

const DutyAssignmentCard = ({ 
  assignedDuty, 
  currentLocation, 
  isAtLocation, 
  isBiometricVerified, 
  attendanceMarked 
}: DutyAssignmentCardProps) => {
  return (
    <Card className="border-none shadow-md">
      <CardHeader className="pb-2">
        <CardTitle>Current Duty Assignment</CardTitle>
        <CardDescription>
          Your assigned location and schedule
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-police-secondary/10 flex items-center justify-center">
              <MapPin className="h-6 w-6 text-police-secondary" />
            </div>
            <div>
              <h3 className="font-medium">Duty Location</h3>
              <p className="text-gray-600">{assignedDuty.name}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-police-secondary/10 flex items-center justify-center">
              <Clock className="h-6 w-6 text-police-secondary" />
            </div>
            <div>
              <h3 className="font-medium">Duty Time</h3>
              <p className="text-gray-600">09:00 AM - 05:00 PM</p>
            </div>
          </div>

          <MapDisplay 
            dutyLocation={assignedDuty}
            userLocation={currentLocation}
            isAtLocation={isAtLocation}
          />

          <div className="flex flex-col space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Today's Status</span>
              {attendanceMarked ? (
                <Badge className="bg-green-500">Marked</Badge>
              ) : (
                <Badge variant="outline" className="text-orange-500 border-orange-500">Pending</Badge>
              )}
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Location Verified</span>
              {isAtLocation ? (
                <Badge className="bg-green-500">Yes</Badge>
              ) : (
                <Badge variant="outline" className="text-gray-500">No</Badge>
              )}
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Biometric Verified</span>
              {isBiometricVerified ? (
                <Badge className="bg-green-500">Yes</Badge>
              ) : (
                <Badge variant="outline" className="text-gray-500">No</Badge>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DutyAssignmentCard;
