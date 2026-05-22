
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { mockDutyLocations } from "@/utils/geolocation";
import { AssignDutyDialog } from "../AssignDutyDialog";
import { DutyLocationsTable } from "./DutyLocationsTable";
import { UserDutyAssignment } from "./UserDutyAssignment";
import { MapSelector } from "../MapSelector";
import { getAllUserAccounts } from "@/utils/auth";
import type { User } from "@/types/auth";
import type { DutyLocation } from "@/utils/geolocation";

type DutyAssignmentFormData = {
  officerId: string;
  locationId: string;
  locationName: string;
  locationNotes: string;
  startTime: string;
  endTime: string;
};

export const DutyLocationsTab = () => {
  const { toast } = useToast();
  const [locations, setLocations] = useState(mockDutyLocations);
  const [users, setUsers] = useState<User[]>([]);
  const [officerAssignments, setOfficerAssignments] = useState<Record<string, string[]>>({});
  const [showLocationManager, setShowLocationManager] = useState(false);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const userAccounts = await getAllUserAccounts();
        const mappedUsers = userAccounts.map(account => ({
          id: account.user_id,
          name: account.name,
          role: account.role as 'officer' | 'admin',
          badgeId: account.user_id,
          rank: account.rank || undefined,
          station: account.station || undefined,
          contact: account.contact || undefined
        }));
        setUsers(mappedUsers);
        
        // Initialize some sample assignments
        const initialAssignments: Record<string, string[]> = {};
        mappedUsers.forEach((user, index) => {
          if (index < locations.length) {
            initialAssignments[user.id] = [locations[index].id];
          }
        });
        setOfficerAssignments(initialAssignments);
      } catch (error) {
        console.error('Error loading users:', error);
        toast({
          title: "Error",
          description: "Failed to load users",
          variant: "destructive"
        });
      }
    };

    loadUsers();
  }, [toast, locations]);

  const handleAssignDuty = (data: DutyAssignmentFormData, selectedLocation: any) => {
    if (selectedLocation && selectedLocation.id.startsWith('temp-')) {
      const newLocation = {
        ...selectedLocation,
        id: `loc-${Date.now()}`,
        name: data.locationName || "New Location"
      };
      setLocations([...locations, newLocation]);
      
      data.locationId = newLocation.id;
    }

    setOfficerAssignments(prev => {
      const updated = { ...prev };
      if (!updated[data.officerId]) {
        updated[data.officerId] = [];
      }
      if (!updated[data.officerId].includes(data.locationId)) {
        updated[data.officerId] = [...updated[data.officerId], data.locationId];
      }
      return updated;
    });

    toast({
      title: "Duty Assigned",
      description: `Assigned ${users.find(u => u.id === data.officerId)?.name} to ${
        locations.find(l => l.id === data.locationId)?.name || data.locationName
      }`,
    });
  };

  const handleUserDutyAssignment = (userId: string, locationId: string) => {
    setOfficerAssignments(prev => ({
      ...prev,
      [userId]: [locationId]
    }));

    const user = users.find(u => u.id === userId);
    const location = locations.find(l => l.id === locationId);

    toast({
      title: "Assignment Updated",
      description: `${user?.name} has been assigned to ${location?.name}`,
    });
  };

  const handleDeleteLocation = (locationId: string) => {
    setLocations(locations.filter(loc => loc.id !== locationId));
    
    setOfficerAssignments(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(userId => {
        updated[userId] = updated[userId].filter(id => id !== locationId);
      });
      return updated;
    });
    
    toast({
      title: "Location Deleted",
      description: "The duty location has been deleted.",
    });
  };

  const handleReassignUser = (userId: string, newLocationId: string) => {
    setOfficerAssignments(prev => ({
      ...prev,
      [userId]: [newLocationId]
    }));

    const user = users.find(u => u.id === userId);
    const location = locations.find(l => l.id === newLocationId);

    toast({
      title: "Assignment Updated",
      description: `${user?.name} has been reassigned to ${location?.name}`,
    });
  };

  const handleAddNewLocation = (newLocationData: Omit<DutyLocation, 'id'>) => {
    const newLocation: DutyLocation = {
      ...newLocationData,
      id: `loc-${Date.now()}`
    };
    
    setLocations([...locations, newLocation]);
    
    toast({
      title: "Location Added",
      description: `Added new duty location: ${newLocation.name}`,
    });
  };

  const getUserCurrentLocation = (userId: string) => {
    const locationIds = officerAssignments[userId] || [];
    if (locationIds.length > 0) {
      return locations.find(loc => loc.id === locationIds[0]) || null;
    }
    return null;
  };

  const officersForDialog = users.map(user => ({
    id: user.id,
    name: user.name,
    badgeId: user.badgeId || user.id
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Duty Locations & User Assignments</h3>
        <div className="flex gap-2">
          <Button 
            variant="outline"
            onClick={() => setShowLocationManager(!showLocationManager)}
          >
            <Plus className="h-4 w-4 mr-2" />
            {showLocationManager ? 'Hide' : 'Manage'} Locations
          </Button>
          <AssignDutyDialog 
            officers={officersForDialog}
            dutyLocations={locations} 
            onAssignDuty={handleAssignDuty}
          />
        </div>
      </div>

      {/* Location Manager */}
      {showLocationManager && (
        <div className="border rounded-lg p-4 bg-gray-50">
          <h4 className="text-md font-medium mb-4">Add New Duty Location</h4>
          <p className="text-sm text-gray-600 mb-4">
            Click on the map to add a new duty location. Existing locations are shown in red.
          </p>
          <MapSelector
            selectedLocation={null}
            onLocationSelect={() => {}} // Not used in this mode
            dutyLocations={locations}
            onAddLocation={handleAddNewLocation}
            allowAddingLocations={true}
          />
        </div>
      )}

      {/* Individual User Assignments */}
      <div>
        <h4 className="text-md font-medium mb-4">Individual User Assignments</h4>
        <div className="grid gap-4 md:grid-cols-2">
          {users.map(user => (
            <UserDutyAssignment
              key={user.id || (user as { _id?: string })._id || user.badgeId || user.name}
              user={user}
              currentLocation={getUserCurrentLocation(user.id)}
              dutyLocations={locations}
              onAssignDuty={handleUserDutyAssignment}
            />
          ))}
        </div>
      </div>
      
      {/* Locations Overview Table */}
      <DutyLocationsTable
        locations={locations}
        officerAssignments={officerAssignments}
        users={users}
        onDeleteLocation={handleDeleteLocation}
        onReassignUser={handleReassignUser}
      />
    </div>
  );
};
