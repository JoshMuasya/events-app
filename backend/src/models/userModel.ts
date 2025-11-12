import mongoose, { Schema, Document } from "mongoose";
import type { IUser } from "../types";

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ["admin", "organizer", "staff"], default: "staff" },
    password: { type: String, required: true },
    refreshToken: { type: String, required: false },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", userSchema);
