import mongoose from "mongoose";

const schemaOptions = {
  timestamps: true,
  toJSON: { virtuals: true, versionKey: false },
  toObject: { virtuals: true, versionKey: false }
};

const LeaveTypeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    totalPerYear: { type: Number, default: 12 }
  },
  schemaOptions
);

export default mongoose.model("LeaveType", LeaveTypeSchema);
