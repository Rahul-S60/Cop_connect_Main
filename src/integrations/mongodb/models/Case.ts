import mongoose, { Schema, Document } from 'mongoose';

export interface ICase extends Document {
  title: string;
  description: string;
  status: 'open' | 'closed' | 'in-progress';
  startDate: Date;
  endDate?: Date;
  officerId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const caseSchema = new Schema<ICase>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['open', 'closed', 'in-progress'],
      default: 'open',
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      default: null,
    },
    officerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Case = mongoose.models.Case || mongoose.model<ICase>('Case', caseSchema);

export default Case;
