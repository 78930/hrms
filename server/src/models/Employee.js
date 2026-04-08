import mongoose from "mongoose";

const schemaOptions = {
  timestamps: true,
  toJSON: { virtuals: true, versionKey: false },
  toObject: { virtuals: true, versionKey: false }
};

const EmployeeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    employeeCode: { type: String, required: true, unique: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, default: null },
    designation: { type: String, default: null },
    department: { type: String, default: null },
    salary: { type: Number, default: 0 },
    joiningDate: { type: Date, required: true },
    branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch", default: null }
  },
  schemaOptions
);

export default mongoose.model("Employee", EmployeeSchema);
