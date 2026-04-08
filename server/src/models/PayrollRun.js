import mongoose from "mongoose";

const childOptions = {
  toJSON: { virtuals: true, versionKey: false },
  toObject: { virtuals: true, versionKey: false }
};

const PayrollItemSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
    basicSalary: { type: Number, required: true },
    deductions: { type: Number, default: 0 },
    netSalary: { type: Number, required: true }
  },
  childOptions
);

const schemaOptions = {
  timestamps: true,
  toJSON: { virtuals: true, versionKey: false },
  toObject: { virtuals: true, versionKey: false }
};

const PayrollRunSchema = new mongoose.Schema(
  {
    month: { type: Number, required: true },
    year: { type: Number, required: true },
    status: {
      type: String,
      enum: ["DRAFT", "PROCESSED", "PAID"],
      default: "PROCESSED"
    },
    totalAmount: { type: Number, default: 0 },
    items: [PayrollItemSchema]
  },
  schemaOptions
);

export default mongoose.model("PayrollRun", PayrollRunSchema);
