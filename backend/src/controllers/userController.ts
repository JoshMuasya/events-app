import type { Response } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import type { AuthRequest } from "../types";
import userModel from "../models/userModel";
import bcrypt from "bcrypt";
import { logActivity } from "../utils/logActivity";

// Admin Reset any Password
export const adminResetPassword = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { userId, newPassword } = req.body

    const user = await userModel.findById(userId)
    if (!user) {
        throw { statusCode: 404, message: "User not Found" };
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)
    user.password = hashedPassword;
    await user.save();

    await logActivity(req, req.user?.id.toString(), `Password reset for ${user.email}`)

    res.status(200).json({ success: true, message: `Password reset for ${user.email}` });
})

// 👤 User: Reset own password
export const userResetPassword = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { currentPassword, newPassword } = req.body;

    const user = await userModel.findById(req.user?._id)
    if (!user) {
        throw { statusCode: 404, message: "User not Found" };
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
        throw { statusCode: 400, message: "Current password is incorrect" }
    }

    user.password = await bcrypt.hash(newPassword, 10)
    await user.save()

    await logActivity(req, req.user?.id.toString(), `Password reset for ${user.name}`)

    res.status(200).json({ success: true, message: "Password updated successfully" });
})

// ✏️ Update user details (Self or Admin)
export const updateUser = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { name, email, role } = req.body
    const targetedUser = req.params.id || req.user?._id

    const user = await userModel.findById(targetedUser)
    if (!user) {
        throw { statusCode: 404, message: "User not Found" };
    }

    if (req.user?.role !== "admin" && role) {
        throw { statusCode: 403, message: "Only admins can change roles" };
    }

    user.name = name || user.name;
    user.email = email || user.email;
    if (req.user?.role === "admin" && role) user.role = role;

    await user.save();

    await logActivity(req, req.user?.id.toString(), `User ${req.user?.id} Updated the details of ${user.id}`)

    res.status(200).json({ success: true, message: "User updated", user });
})

// Admin: Delete a User
export const deleteUser = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const user = await userModel.findById(id)
    if (!user) {
        throw { statusCode: 404, message: "User not Found" };
    }

    await user.deleteOne();

    await logActivity(req, req.user?.id.toString(), `User ${user.id} Deleted`)

    res.status(200).json({ success: true, message: "User deleted successfully" });
})