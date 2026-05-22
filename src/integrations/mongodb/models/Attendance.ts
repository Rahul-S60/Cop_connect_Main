import mongoose, { Schema, Document } from 'mongoose';

export interface IAttendance extends Document {
  officerId: mongoose.Types.ObjectId;
  dutyLocationId: string;
  dutyLocationName: string;
  checkInTime: Date;
  checkOutTime?: Date;
  status: 'present' | 'absent' | 'late';
  verified: boolean;
  latitude: number;
  longitude: number;
  createdAt: Date;
  updatedAt: Date;
}

const attendanceSchema = new Schema<IAttendance>(
  {
    officerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    dutyLocationId: {
      type: String,
      required: true,
    },
    dutyLocationName: {
      type: String,
      required: true,
    },
    checkInTime: {
      type: Date,
      required: true,
    },
    checkOutTime: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['present', 'absent', 'late'],
      default: 'present',
    },
    verified: {
      type: Boolean,
      default: false,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Attendance = mongoose.models.Attendance || mongoose.model<IAttendance>('Attendance', attendanceSchema);

export default Attendance;
