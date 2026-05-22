import mongoose, { Schema, Document } from 'mongoose';

export interface IDutyAssignment extends Document {
  officerId: mongoose.Types.ObjectId;
  dutyLocationId: mongoose.Types.ObjectId;
  assignedDate: Date;
  startTime: string;
  endTime: string;
  status: 'active' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

const dutyAssignmentSchema = new Schema<IDutyAssignment>(
  {
    officerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    dutyLocationId: {
      type: Schema.Types.ObjectId,
      ref: 'DutyLocation',
      required: true,
    },
    assignedDate: {
      type: Date,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'cancelled'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

const DutyAssignment = mongoose.models.DutyAssignment || mongoose.model<IDutyAssignment>('DutyAssignment', dutyAssignmentSchema);

export default DutyAssignment;
