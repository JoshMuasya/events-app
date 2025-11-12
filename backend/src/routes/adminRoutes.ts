import express from "express";
import { protect } from "../middleware/authMiddleware";
import { authorize } from "../middleware/authorize";
import { adminResetPassword, deleteUser, updateUser } from "../controllers/userController";

const router = express.Router();

// Admin Resets
router.put("/reset-password", protect, authorize("manage_users"), adminResetPassword);
router.put("/update-user/:id", protect, authorize("manage_users"), updateUser)
router.delete("/delete-user", protect, authorize("delete_user"), deleteUser)

export default router;