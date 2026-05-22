import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  username: string;
  password: string;
  email: string;
  name: string;
  role: 'officer' | 'admin';
  badgeId?: string;
  rank?: string;
  station?: string;
  contact?: string;
  status: 'active' | 'inactive';
  assignedLocation?: {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    radiusMeters: number;
  };
  createdAt: Date;
  updatedAt: Date;
  comparePassword(password: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['officer', 'admin'],
      default: 'officer',
    },
    badgeId: {
      type: String,
      unique: true,
      sparse: true,
    },
    rank: {
      type: String,
      default: 'Police Officer',
    },
    station: {
      type: String,
      default: 'Central Police Station',
    },
    contact: {
      type: String,
      default: '+91 9988776655',
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
    assignedLocation: {
      type: {
        id: String,
        name: String,
        latitude: Number,
        longitude: Number,
        radiusMeters: Number,
      },
      default: undefined,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (error: any) {
    throw error;
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;
