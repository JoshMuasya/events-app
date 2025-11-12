import express from "express";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel";
import { generateTokens } from "../utils/generateToken";

const router = express.Router();

// Refresh Route
router.post("/refresh", async (req, res, next) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        return next({ statusCode: 401, message: "No refresh token provided" });
    }

    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET!) as { id: string };

        const user = await userModel.findById(decoded.id);
        if (!user || user.refreshToken !== refreshToken) {
            return next({ statusCode: 401, message: "Invalid refresh token" });
        }

        const { accessToken, refreshToken: newRefreshToken } = generateTokens(
            user._id.toString(),
            user.email,
            user.role
        );

        user.refreshToken = newRefreshToken;
        await user.save();

        res.status(200).json({
            success: true,
            accessToken,
            refreshToken: newRefreshToken,
        });
    } catch (err) {
        next({ statusCode: 403, message: "Refresh token expired or invalid" });
    }
});

export default router;