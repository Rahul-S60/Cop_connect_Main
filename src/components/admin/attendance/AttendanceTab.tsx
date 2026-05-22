
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { mockAttendanceRecords } from "@/utils/mockData";
import { AttendanceTable } from "./AttendanceTable";
import { ManualAttendanceForm, ManualAttendanceFormData } from "./ManualAttendanceForm";
import { getAllUserAccounts } from "@/utils/auth";
import type { Officer } from "@/types/officer";
import type { User } from "@/types/auth";

interface AttendanceTabProps {
  officers: Officer[];
}

export const AttendanceTab = ({ officers }: AttendanceTabProps) => {
  const { toast } = useToast();
  const [attendances, setAttendances] = useState(mockAttendanceRecords);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>("all");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const userAccounts = await getAllUserAccounts();
        const mappedUsers = userAccounts.map(account => {
          const id = account.id || account._id || account.user_id;
          return {
            id,
            name: account.name,
            role: account.role as 'officer' | 'admin',
            badgeId: account.badgeId || account.badge_id || account.user_id || id,
            rank: account.rank || undefined,
            station: account.station || undefined,
            contact: account.contact || undefined
          };
        });
        setUsers(mappedUsers);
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
  }, [toast]);

  const handleAddManualRecord = (data: ManualAttendanceFormData) => {
    const newRecord = {
      id: (attendances.length + 1).toString(),
      officerId: data.officerId,
      dutyLocationId: "1",
      dutyLocationName: data.location,
      checkInTime: `${data.date}T${data.checkInTime}:00`,
      checkOutTime: data.checkOutTime ? `${data.date}T${data.checkOutTime}:00` : undefined,
      status: data.status as 'present' | 'absent' | 'late',
      verified: data.verified,
      latitude: 12.9716,
      longitude: 77.5946,
    };

    setAttendances([newRecord, ...attendances]);
    toast({
      title: "Manual Record Added",
      description: `Added attendance record for ${users.find(o => o.id === data.officerId)?.name}`,
    });
  };

  // Filter attendance based on selected user
  const filteredAttendances = selectedUserId === "all" 
    ? attendances 
    : attendances.filter(attendance => attendance.officerId === selectedUserId);

  // Convert users to officers format for compatibility
  const officersFromUsers = users.map(user => ({
    id: user.id,
    name: user.name,
    badgeId: user.badgeId || user.id,
    rank: user.rank || "Officer",
    station: user.station || "Station 1",
    status: 'active' as const
  }));

  const legacyOfficersForMockData = users.map((user, index) => {
    const legacyId = (index + 1).toString();
    return {
      id: legacyId,
      name: user.name,
      badgeId: user.badgeId || user.id,
      rank: user.rank || "Officer",
      station: user.station || "Station 1",
      status: 'active' as const
    };
  });

  const officersForAttendance = [...officersFromUsers, ...legacyOfficersForMockData];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-medium">Attendance Records</h3>
          <Select value={selectedUserId} onValueChange={setSelectedUserId}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by user" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Users</SelectItem>
              {users.map(user => (
                <SelectItem key={user.id || (user as { _id?: string })._id || user.badgeId || user.name} value={user.id}>
                  {user.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-police-primary hover:bg-police-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Add Manual Record
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Manual Attendance Record</DialogTitle>
              <DialogDescription>Manually log an attendance record for an officer</DialogDescription>
            </DialogHeader>
            <ManualAttendanceForm officers={officersForAttendance} onSubmit={handleAddManualRecord} />
          </DialogContent>
        </Dialog>
      </div>

      {selectedUserId !== "all" && (
        <div className="bg-blue-50 p-3 rounded-md">
          <p className="text-sm text-blue-700">
            Showing attendance for: <strong>{users.find(u => u.id === selectedUserId)?.name}</strong>
          </p>
          <p className="text-xs text-blue-600">
            {filteredAttendances.length} record(s) found
          </p>
        </div>
      )}

      <AttendanceTable attendances={filteredAttendances} officers={officersForAttendance} />
    </div>
  );
};
