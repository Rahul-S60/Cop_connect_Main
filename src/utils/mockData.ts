
// Mock data for Cop Connect

import { DutyLocation } from './geolocation';

export interface CaseFile {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'closed' | 'in-progress';
  startDate: string;
  endDate?: string;
  officerId: string;
}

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

export interface SalaryRecord {
  id: string;
  officerId: string;
  amount: number;
  month: string;
  year: number;
  status: 'paid' | 'pending';
  bonusAmount?: number;
  deductionAmount?: number;
}

// Mock case files
export const mockCaseFiles: CaseFile[] = [
  {
    id: '1',
    title: 'Vehicle Theft Investigation',
    description: 'Investigation of multiple vehicle thefts in the Jayanagar area',
    status: 'in-progress',
    startDate: '2025-03-15',
    officerId: '1'
  },
  {
    id: '2',
    title: 'Fraud Prevention Operation',
    description: 'Undercover operation to prevent fraud in local businesses',
    status: 'open',
    startDate: '2025-04-01',
    officerId: '1'
  },
  {
    id: '3',
    title: 'Traffic Violation Enforcement',
    description: 'Enforcing traffic rules around school zones',
    status: 'closed',
    startDate: '2025-02-10',
    endDate: '2025-03-10',
    officerId: '1'
  },
  {
    id: '4',
    title: 'Public Safety Campaign',
    description: 'Community outreach program for public safety awareness',
    status: 'in-progress',
    startDate: '2025-03-20',
    officerId: '1'
  },
  {
    id: '5',
    title: 'Cyber Crime Investigation',
    description: 'Investigation of online fraud targeting elderly citizens',
    status: 'open',
    startDate: '2025-04-05',
    officerId: '1'
  }
];

// Mock attendance records
export const mockAttendanceRecords: AttendanceRecord[] = [
  {
    id: '1',
    officerId: '1',
    dutyLocationId: '1',
    dutyLocationName: 'Central Police Station',
    checkInTime: '2025-04-14T09:00:00',
    checkOutTime: '2025-04-14T17:00:00',
    status: 'present',
    verified: true,
    latitude: 12.9716,
    longitude: 77.5946
  },
  {
    id: '2',
    officerId: '1',
    dutyLocationId: '2',
    dutyLocationName: 'City Market Checkpoint',
    checkInTime: '2025-04-13T09:15:00',
    checkOutTime: '2025-04-13T17:00:00',
    status: 'late',
    verified: true,
    latitude: 12.9613,
    longitude: 77.5764
  },
  {
    id: '3',
    officerId: '1',
    dutyLocationId: '3',
    dutyLocationName: 'Metro Station Security',
    checkInTime: '2025-04-12T09:00:00',
    checkOutTime: '2025-04-12T17:00:00',
    status: 'present',
    verified: true,
    latitude: 12.9857,
    longitude: 77.5859
  },
  {
    id: '4',
    officerId: '1',
    dutyLocationId: '1',
    dutyLocationName: 'Central Police Station',
    checkInTime: '2025-04-11T08:50:00',
    checkOutTime: '2025-04-11T17:00:00',
    status: 'present',
    verified: true,
    latitude: 12.9716,
    longitude: 77.5946
  },
  {
    id: '5',
    officerId: '1',
    dutyLocationId: '2',
    dutyLocationName: 'City Market Checkpoint',
    checkInTime: '2025-04-10T09:00:00',
    checkOutTime: '2025-04-10T17:00:00',
    status: 'present',
    verified: true,
    latitude: 12.9613,
    longitude: 77.5764
  }
];

// Mock salary records
export const mockSalaryRecords: SalaryRecord[] = [
  {
    id: '1',
    officerId: '1',
    amount: 45000,
    month: 'March',
    year: 2025,
    status: 'paid'
  },
  {
    id: '2',
    officerId: '1',
    amount: 45000,
    month: 'February',
    year: 2025,
    status: 'paid',
    bonusAmount: 5000
  },
  {
    id: '3',
    officerId: '1',
    amount: 45000,
    month: 'January',
    year: 2025,
    status: 'paid'
  },
  {
    id: '4',
    officerId: '1',
    amount: 45000,
    month: 'December',
    year: 2024,
    status: 'paid',
    bonusAmount: 10000
  },
  {
    id: '5',
    officerId: '1',
    amount: 50000,
    month: 'April',
    year: 2025,
    status: 'pending'
  }
];

// Mock assigned duty
export const getAssignedDuty = (officerId: string): DutyLocation => {
  // For demo purposes, we'll just return the first duty location
  return {
    id: '1',
    name: 'Central Police Station',
    latitude: 12.9716,
    longitude: 77.5946,
    radiusMeters: 100
  };
};
