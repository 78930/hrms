import mongoose from "mongoose";

const schemaOptions = {
  timestamps: true,
  toJSON: { virtuals: true, versionKey: false },
  toObject: { virtuals: true, versionKey: false }
};

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["SUPER_ADMIN", "HR_ADMIN", "MANAGER", "EMPLOYEE"],
      default: "EMPLOYEE"
    }
  },
  schemaOptions
);

export default mongoose.model("User", UserSchema);
