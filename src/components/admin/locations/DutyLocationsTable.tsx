
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Edit, Trash2, MapPin } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import type { DutyLocation } from "@/utils/geolocation";
import type { User } from "@/types/auth";

interface DutyLocationsTableProps {
  locations: DutyLocation[];
  officerAssignments: Record<string, string[]>;
  users: User[];
  onDeleteLocation: (locationId: string) => void;
  onReassignUser: (userId: string, newLocationId: string) => void;
}

export const DutyLocationsTable = ({
  locations,
  officerAssignments,
  users,
  onDeleteLocation,
  onReassignUser,
}: DutyLocationsTableProps) => {
  const { toast } = useToast();

  const getAssignedUsersForLocation = (locationId: string) => {
    return Object.entries(officerAssignments)
      .filter(([_, locationIds]) => locationIds.includes(locationId))
      .map(([userId, _]) => users.find(user => user.id === userId))
      .filter(Boolean);
  };

  const getUserAssignedLocation = (userId: string) => {
    const userLocationIds = officerAssignments[userId] || [];
    return userLocationIds.length > 0 ? userLocationIds[0] : null;
  };

  const handleLocationChange = (userId: string, newLocationId: string) => {
    onReassignUser(userId, newLocationId);
  };

  return (
    <div className="space-y-6">
      {/* Locations Overview */}
      <div>
        <h4 className="text-md font-medium mb-3">Duty Locations</h4>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Location Name</TableHead>
                <TableHead>Coordinates</TableHead>
                <TableHead>Radius</TableHead>
                <TableHead>Assigned Users</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {locations.map((location) => {
                const assignedUsers = getAssignedUsersForLocation(location.id);
                return (
                  <TableRow key={location.id}>
                    <TableCell className="font-medium">{location.name}</TableCell>
                    <TableCell>
                      {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                    </TableCell>
                    <TableCell>{location.radiusMeters}m</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {assignedUsers.map((user) => (
                          <Badge
                            key={user?.id || (user as { _id?: string })?._id || user?.badgeId || user?.name}
                            variant="secondary"
                            className="text-xs"
                          >
                            {user?.name}
                          </Badge>
                        ))}
                        {assignedUsers.length === 0 && (
                          <span className="text-gray-500 text-sm">No users assigned</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-red-500"
                          onClick={() => onDeleteLocation(location.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* User Assignments Management */}
      <div>
        <h4 className="text-md font-medium mb-3">User Location Assignments</h4>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Current Location</TableHead>
                <TableHead>Change Assignment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const currentLocationId = getUserAssignedLocation(user.id);
                const currentLocation = locations.find(loc => loc.id === currentLocationId);
                
                return (
                  <TableRow key={user.id || (user as { _id?: string })._id || user.badgeId || user.name}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-police-primary/10 flex items-center justify-center">
                          <span className="text-xs font-medium text-police-primary">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.badgeId}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                        {user.role.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {currentLocation ? (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <span>{currentLocation.name}</span>
                        </div>
                      ) : (
                        <span className="text-gray-500">Not assigned</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Select
                        value={currentLocationId || ""}
                        onValueChange={(value) => handleLocationChange(user.id, value)}
                      >
                        <SelectTrigger className="w-48">
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          {locations.map((location) => (
                            <SelectItem key={location.id} value={location.id}>
                              {location.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};
