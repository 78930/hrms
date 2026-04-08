import mongoose from "mongoose";

const schemaOptions = {
  timestamps: true,
  toJSON: { virtuals: true, versionKey: false },
  toObject: { virtuals: true, versionKey: false }
};

const AttendanceSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
    date: { type: Date, required: true },
    checkIn: { type: Date, default: null },
    checkOut: { type: Date, default: null },
    status: {
      type: String,
      enum: ["PRESENT", "ABSENT", "HALF_DAY", "LATE", "WEEK_OFF", "HOLIDAY"],
      default: "PRESENT"
    },
    workHours: { type: Number, default: 0 },
    notes: { type: String, default: null }
  },
  schemaOptions
);

AttendanceSchema.index({ employee: 1, date: 1 }, { unique: true });

export default mongoose.model("Attendance", AttendanceSchema);
