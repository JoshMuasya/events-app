import express from "express";
import { registerUser, loginUser, getMe } from "../controllers/authController";
import { protect } from "../middleware/authMiddleware";
import { adminResetPassword, deleteUser, updateUser, userResetPassword } from "../controllers/userController";
import { authLimiter } from "../middleware/rateLimiter";
import { authorize } from "../middleware/authorize";
import { generateTokens } from "../utils/generateToken";
import userModel from "../models/userModel";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/register", protect, authorize("create_user"), registerUser);
router.post("/login", authLimiter, loginUser);
router.post("/logout", (req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.json({ success: true });
});

// User updates
router.put("/me", protect, authLimiter, updateUser)
router.put("/me/password", protect, authLimiter, userResetPassword)
router.get("/getme", protect, authLimiter, getMe)

export default router;
