
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, User } from "lucide-react";
import { AssignDutyDialog } from "../AssignDutyDialog";
import type { User as UserType } from "@/types/auth";
import type { DutyLocation } from "@/utils/geolocation";

interface UserDutyAssignmentProps {
  user: UserType;
  currentLocation: DutyLocation | null;
  dutyLocations: DutyLocation[];
  onAssignDuty: (userId: string, locationId: string) => void;
}

export const UserDutyAssignment = ({ 
  user, 
  currentLocation, 
  dutyLocations, 
  onAssignDuty 
}: UserDutyAssignmentProps) => {
  const [isAssigning, setIsAssigning] = useState(false);

  const handleDutyAssignment = (data: any, selectedLocation: DutyLocation | null) => {
    if (selectedLocation) {
      onAssignDuty(user.id, selectedLocation.id);
      setIsAssigning(false);
    }
  };

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-police-primary/10 flex items-center justify-center">
              <User className="h-5 w-5 text-police-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">{user.name}</CardTitle>
              <p className="text-sm text-gray-500">
                {user.badgeId || user.id} • {user.role.toUpperCase()}
              </p>
            </div>
          </div>
          <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
            {user.role.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span className="text-sm">
              {currentLocation ? currentLocation.name : "No location assigned"}
            </span>
          </div>
          <AssignDutyDialog
            officers={[{
              id: user.id,
              name: user.name,
              badgeId: user.badgeId || user.id
            }]}
            dutyLocations={dutyLocations}
            onAssignDuty={handleDutyAssignment}
          />
        </div>
        {currentLocation && (
          <div className="mt-3 p-3 bg-gray-50 rounded-md">
            <p className="text-xs text-gray-600">
              Location: {currentLocation.latitude.toFixed(4)}, {currentLocation.longitude.toFixed(4)}
            </p>
            <p className="text-xs text-gray-600">
              Radius: {currentLocation.radiusMeters}m
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
