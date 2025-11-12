import type { Request } from "express";
import type mongoose from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  role: "admin" | "organizer" | "staff";
  password: string;
  refreshToken: string
}

export interface AuthRequest extends Request {
  user?: any;
}

export interface IActivityLog extends Document {
  user: mongoose.Schema.Types.ObjectId;
  action: string;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
}

export type Role = "admin" | "organizer" | "staff";
