import type { NextFunction, Response } from "express"
import type { AuthRequest, Role } from "../types"
import { roles } from "../config/roles";
import { logActivity } from "../utils/logActivity";

export const authorize = (requiredPermission: string) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        const userRole = req.user?.role as Role;

        if (!userRole) {
            return next({
                statusCode: 401,
                message: "Unathorized. No role assigned"
            })
        }

        const permissions = roles[userRole];
        const required = Array.isArray(requiredPermission)
            ? requiredPermission
            : [requiredPermission]

        const hasPermission = required.some((p) => permissions.includes(p));

        if (!hasPermission) {
            logActivity(req, req.user?._id, `Permission denied for ${requiredPermission}`);
            return next({
                statusCode: 403,
                message: "Access denied. You lack the required permissions.",
            });
        }

        next()

    }
}