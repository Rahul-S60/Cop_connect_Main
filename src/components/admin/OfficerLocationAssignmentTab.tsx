import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertCircle, MapPin, X } from "lucide-react";
import { LocationAssignmentDialog } from "./LocationAssignmentDialog";
import { DutyLocation } from "@/utils/geolocation";
import type { Officer } from "@/types/officer";
import { useToast } from "@/hooks/use-toast";

interface OfficerLocationAssignmentTabProps {
  officers: Officer[];
  dutyLocations: DutyLocation[];
  onLocationAssigned?: (officerId: string, location: DutyLocation) => void;
}

export const OfficerLocationAssignmentTab = ({ 
  officers, 
  dutyLocations,
  onLocationAssigned 
}: OfficerLocationAssignmentTabProps) => {
  const { toast } = useToast();
  const [localOfficers, setLocalOfficers] = useState<Officer[]>(officers);

  console.log('✅ OfficerLocationAssignmentTab rendered with', officers.length, 'officers');

  useEffect(() => {
    console.log('📋 Officers list updated:', officers.length);
    setLocalOfficers(officers);
  }, [officers]);

  const handleLocationAssigned = async (officerId: string, location: DutyLocation) => {
    try {
      console.log('🔄 API Call - Assigning location to officer:', officerId);
      console.log('📍 Location data being sent:', JSON.stringify(location, null, 2));
      
      // Call API to assign location
      const response = await fetch(`/api/officers/${officerId}/assign-location`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ assignedLocation: location }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('❌ API Error Response:', errorData);
        throw new Error(errorData.message || `Failed to assign location (${response.status})`);
      }

      const data = await response.json();
      console.log('✅ API Success Response:', data);

      // Update local state
      setLocalOfficers(prevOfficers =>
        prevOfficers.map(officer =>
          officer.id === officerId 
            ? { ...officer, assignedLocation: location }
            : officer
        )
      );

      toast({
        title: "Success",
        description: `Location assigned to officer successfully`,
      });

      if (onLocationAssigned) {
        onLocationAssigned(officerId, location);
      }
    } catch (error: any) {
      console.error('Error assigning location:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to assign location",
        variant: "destructive",
      });
    }
  };

  const handleRemoveLocation = async (officerId: string) => {
    try {
      // Call API to remove location
      const response = await fetch(`/api/officers/${officerId}/remove-location`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to remove location');
      }

      // Update local state
      setLocalOfficers(prevOfficers =>
        prevOfficers.map(officer =>
          officer.id === officerId 
            ? { ...officer, assignedLocation: undefined }
            : officer
        )
      );

      toast({
        title: "Success",
        description: "Location removed from officer successfully",
      });
    } catch (error: any) {
      console.error('Error removing location:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to remove location",
        variant: "destructive",
      });
    }
  };

  const officersWithoutLocation = localOfficers.filter(o => !o.assignedLocation);
  const officersWithLocation = localOfficers.filter(o => o.assignedLocation);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Officer Location Assignments</h3>
        <LocationAssignmentDialog 
          officers={localOfficers}
          dutyLocations={dutyLocations}
          onAssignLocation={handleLocationAssigned}
        />
      </div>

      {dutyLocations.length === 0 && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No duty locations available. Please create locations first in the Duty Locations tab.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-police-primary" />
            Officers with Assigned Locations ({officersWithLocation.length})
          </CardTitle>
          <CardDescription>
            Officers who have been assigned to specific duty locations
          </CardDescription>
        </CardHeader>
        <CardContent>
          {officersWithLocation.length === 0 ? (
            <p className="text-gray-500 text-center py-6">No officers have assigned locations yet</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Officer Name</TableHead>
                  <TableHead>Badge ID</TableHead>
                  <TableHead>Rank</TableHead>
                  <TableHead>Assigned Location</TableHead>
                  <TableHead>Coordinates</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {officersWithLocation.map((officer) => (
                  <TableRow key={officer.id}>
                    <TableCell className="font-medium">{officer.name}</TableCell>
                    <TableCell>{officer.badgeId}</TableCell>
                    <TableCell>{officer.rank}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {officer.assignedLocation?.name}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {officer.assignedLocation && (
                        <>
                          {officer.assignedLocation.latitude.toFixed(4)},
                          {officer.assignedLocation.longitude.toFixed(4)}
                        </>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500 hover:text-red-700"
                        onClick={() => handleRemoveLocation(officer.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            Unassigned Officers ({officersWithoutLocation.length})
          </CardTitle>
          <CardDescription>
            Officers who do not have a location assignment yet
          </CardDescription>
        </CardHeader>
        <CardContent>
          {officersWithoutLocation.length === 0 ? (
            <p className="text-gray-500 text-center py-6">All officers have assigned locations</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Officer Name</TableHead>
                  <TableHead>Badge ID</TableHead>
                  <TableHead>Rank</TableHead>
                  <TableHead>Station</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {officersWithoutLocation.map((officer) => (
                  <TableRow key={officer.id}>
                    <TableCell className="font-medium">{officer.name}</TableCell>
                    <TableCell>{officer.badgeId}</TableCell>
                    <TableCell>{officer.rank}</TableCell>
                    <TableCell>{officer.station}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
