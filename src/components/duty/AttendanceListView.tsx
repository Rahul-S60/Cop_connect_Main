
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle } from "lucide-react";
import { AttendanceRecord } from './AttendanceHistory';

interface AttendanceListViewProps {
  attendanceRecords: AttendanceRecord[];
}

const AttendanceListView = ({ attendanceRecords }: AttendanceListViewProps) => {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Check In</TableHead>
            <TableHead>Check Out</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Verified</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {attendanceRecords.map((record) => (
            <TableRow key={record.id}>
              <TableCell>
                {new Date(record.checkInTime).toLocaleDateString()}
              </TableCell>
              <TableCell>{record.dutyLocationName}</TableCell>
              <TableCell>
                {new Date(record.checkInTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </TableCell>
              <TableCell>
                {record.checkOutTime 
                  ? new Date(record.checkOutTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                  : "Active"}
              </TableCell>
              <TableCell>
                <Badge 
                  className={
                    record.status === 'present' 
                      ? "bg-green-500" 
                      : record.status === 'late' 
                      ? "bg-orange-500" 
                      : "bg-red-500"
                  }
                >
                  {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                {record.verified ? (
                  <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 ml-auto" />
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default AttendanceListView;
