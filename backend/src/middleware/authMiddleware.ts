import type { NextFunction, Response } from "express";
import type { AuthRequest } from "../types";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel";

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1]
    }

    if (!token) {
        return next({
            statusCode: 401,
            message: "Not Authorized. No Token Provided"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
        const user = await userModel.findById(decoded.id).select("-password");

        if (!user) {
            return next({
                statusCode: 401,
                message: "User not found. Invalid token.",
            });
        }

        req.user = user;
        next();
    } catch (err) {
        next({
            statusCode: 401,
            message: "Token invalid or expired.",
        });
    }

}

// Restrict Admins only
// export const AdminsOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
//     if (!req.user) {
//         return next({
//             statusCode: 401,
//             message: "Not Authorized. Log in First!!!"
//         })
//     }

//     if (req.user.role !== "admin") {
//         return next({
//             statusCode: 403,
//             message: "Access Denied. Admins Only!!!",
//         });
//     }

//     next();

// }