
import React from 'react';
import { Calendar } from "@/components/ui/calendar";
import { isHoliday } from "@/utils/holidayUtils";
import { AttendanceRecord } from './AttendanceHistory';

interface AttendanceCalendarViewProps {
  attendanceRecords: AttendanceRecord[];
}

const AttendanceCalendarView = ({ attendanceRecords }: AttendanceCalendarViewProps) => {
  const getDayStatus = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    const record = attendanceRecords.find(r => 
      r.checkInTime.startsWith(dateStr)
    );
    
    if (!record) return null;
    return record.status;
  };

  const modifiers = {
    present: (date: Date) => getDayStatus(date) === 'present',
    absent: (date: Date) => getDayStatus(date) === 'absent',
    late: (date: Date) => getDayStatus(date) === 'late',
    holiday: isHoliday,
    leave: (date: Date) => {
      const leaveDate = new Date();
      leaveDate.setDate(leaveDate.getDate() + 5);
      return date.toDateString() === leaveDate.toDateString();
    }
  };

  const modifiersStyles = {
    present: {
      color: 'rgb(34 197 94)',
      backgroundColor: '#F2FCE2'
    },
    absent: {
      color: '#ea384c',
      backgroundColor: '#FFEAEA'
    },
    late: {
      color: 'rgb(234 179 8)',
      backgroundColor: '#FFFBEB'
    },
    holiday: {
      color: '#F97316',
      backgroundColor: '#FEC6A1'
    },
    leave: {
      color: 'rgb(59 130 246)',
      backgroundColor: '#D3E4FD'
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <Calendar
        className="rounded-md border shadow-sm"
        modifiers={modifiers}
        modifiersStyles={modifiersStyles}
        showOutsideDays={true}
        fixedWeeks
      />
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full max-w-md p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#F2FCE2] border-2 border-green-500"></div>
          <span className="text-sm">Present</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FFEAEA] border-2 border-red-500"></div>
          <span className="text-sm">Absent</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FFFBEB] border-2 border-yellow-500"></div>
          <span className="text-sm">Late</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FEC6A1] border-2 border-[#F97316]"></div>
          <span className="text-sm">Holiday</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#D3E4FD] border-2 border-blue-500"></div>
          <span className="text-sm">Leave</span>
        </div>
      </div>
    </div>
  );
};

export default AttendanceCalendarView;
