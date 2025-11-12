import ActivityLog from "../models/activityLogModel";
import type { Request } from "express";

export const logActivity = async (
    req: Request,
    userId: string,
    action: string,
) => {
    await ActivityLog.create({
        user: userId,
        action,
        ipAddress: req.ip,
        userAgent: req.headers["user-agent"]
    })
}