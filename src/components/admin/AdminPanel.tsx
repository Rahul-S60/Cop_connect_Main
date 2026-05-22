
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, FileText, CheckCircle, Shield } from "lucide-react";
import { DutyLocationsTab } from "./locations/DutyLocationsTab";
import { CasesTab } from "./cases/CasesTab";
import { AttendanceTab } from "./attendance/AttendanceTab";
import { UserManagementTab } from "./UserManagementTab";
import { OfficerLocationAssignmentTab } from "./OfficerLocationAssignmentTab";
import { SystemStats } from "./SystemStats";
import { ActivityLog } from "./ActivityLog";
import { getAllUserAccounts } from "@/utils/auth";
import type { User } from "@/types/auth";
import type { DutyLocation } from "@/utils/geolocation";

const AdminPanel = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [dutyLocations, setDutyLocations] = useState<DutyLocation[]>([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const userAccounts = await getAllUserAccounts();
        const mappedUsers = userAccounts.map(account => {
          const userId = (account as any)._id || account.id || account.user_id;
          return {
            id: userId,
            name: account.name,
            role: account.role as 'officer' | 'admin',
            badgeId: account.badgeId || userId,
            rank: account.rank || undefined,
            station: account.station || undefined,
            contact: account.contact || undefined
          };
        });
        setUsers(mappedUsers);
      } catch (error) {
        console.error('Error loading users:', error);
      }
    };

    // Load duty locations from localStorage (you can replace this with API call)
    const loadDutyLocations = async () => {
      try {
        const stored = localStorage.getItem('dutyLocations');
        if (stored) {
          setDutyLocations(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Error loading duty locations:', error);
      }
    };

    loadUsers();
    loadDutyLocations();
  }, []);

  // Convert users to officers format for compatibility with existing components
  const officersFromUsers = users.map(user => ({
    id: user.id,
    name: user.name,
    badgeId: user.badgeId || user.id,
    rank: user.rank || "Officer",
    station: user.station || "Station 1",
    status: 'active' as const
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Panel</h1>
          <p className="text-muted-foreground">
            Manage officers, duties, cases, and more
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-police-primary flex items-center justify-center">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-medium">Admin Access</p>
            <p className="text-xs text-gray-500">Full privileges</p>
          </div>
        </div>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader className="pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Administration</CardTitle>
              <CardDescription>
                Manage all aspects of the police department
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="users" className="space-y-4">
            <TabsList>
              <TabsTrigger value="users" className="flex gap-2 items-center">
                <Shield className="h-4 w-4" />
                Users
              </TabsTrigger>
              <TabsTrigger value="locations" className="flex gap-2 items-center">
                <MapPin className="h-4 w-4" />
                Duty Locations
              </TabsTrigger>
              <TabsTrigger value="assignments" className="flex gap-2 items-center">
                <MapPin className="h-4 w-4" />
                Officer Assignments
              </TabsTrigger>
              <TabsTrigger value="cases" className="flex gap-2 items-center">
                <FileText className="h-4 w-4" />
                Case Files
              </TabsTrigger>
              <TabsTrigger value="attendance" className="flex gap-2 items-center">
                <CheckCircle className="h-4 w-4" />
                Attendance
              </TabsTrigger>
            </TabsList>

            <TabsContent value="users">
              <UserManagementTab />
            </TabsContent>
            <TabsContent value="locations">
              <DutyLocationsTab />
            </TabsContent>
            <TabsContent value="assignments">
              <OfficerLocationAssignmentTab 
                officers={officersFromUsers}
                dutyLocations={dutyLocations}
              />
            </TabsContent>
            <TabsContent value="cases">
              <CasesTab officers={officersFromUsers} />
            </TabsContent>
            <TabsContent value="attendance">
              <AttendanceTab officers={officersFromUsers} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <SystemStats />
        <ActivityLog />
      </div>
    </div>
  );
};

export default AdminPanel;
