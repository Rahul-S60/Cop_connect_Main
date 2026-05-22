import mongoose, { Schema, Document } from 'mongoose';

export interface ISalary extends Document {
  officerId: mongoose.Types.ObjectId;
  amount: number;
  month: string;
  year: number;
  status: 'paid' | 'pending';
  bonusAmount?: number;
  deductionAmount?: number;
  createdAt: Date;
  updatedAt: Date;
}

const salarySchema = new Schema<ISalary>(
  {
    officerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    month: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['paid', 'pending'],
      default: 'pending',
    },
    bonusAmount: {
      type: Number,
      default: 0,
    },
    deductionAmount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Salary = mongoose.models.Salary || mongoose.model<ISalary>('Salary', salarySchema);

export default Salary;
