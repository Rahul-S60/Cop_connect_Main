import mongoose, { Schema, Document } from 'mongoose';

export interface IDutyLocation extends Document {
  name: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const dutyLocationSchema = new Schema<IDutyLocation>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
    radiusMeters: {
      type: Number,
      required: true,
      default: 100,
    },
    description: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const DutyLocation = mongoose.models.DutyLocation || mongoose.model<IDutyLocation>('DutyLocation', dutyLocationSchema);

export default DutyLocation;
