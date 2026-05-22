
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AttendanceCalendarView from './AttendanceCalendarView';
import AttendanceListView from './AttendanceListView';

export interface AttendanceRecord {
  id: string;
  officerId: string;
  dutyLocationId: string;
  dutyLocationName: string;
  checkInTime: string;
  checkOutTime?: string;
  status: 'present' | 'absent' | 'late';
  verified: boolean;
  latitude: number;
  longitude: number;
}

interface AttendanceHistoryProps {
  attendanceRecords: AttendanceRecord[];
}

const AttendanceHistory = ({ attendanceRecords }: AttendanceHistoryProps) => {
  return (
    <Card className="border-none shadow-md">
      <CardHeader className="pb-2">
        <CardTitle>Attendance History</CardTitle>
        <CardDescription>
          Your recent attendance records
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="calendar" className="space-y-4">
          <TabsList>
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
            <TabsTrigger value="list">List View</TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="space-y-4">
            <AttendanceCalendarView attendanceRecords={attendanceRecords} />
          </TabsContent>

          <TabsContent value="list">
            <AttendanceListView attendanceRecords={attendanceRecords} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default AttendanceHistory;
