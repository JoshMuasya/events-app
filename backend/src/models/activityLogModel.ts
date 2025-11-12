import mongoose, { Schema } from "mongoose";
import type { IActivityLog } from "../types";

const activityLogSchema = new Schema<IActivityLog>({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    action: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    ipAddress: String,
    userAgent: String,
})

export default mongoose.model<IActivityLog>("AcitivityLog", activityLogSchema)