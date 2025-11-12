import type { Request, Response } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import userSchema from "../models/userModel";
import bcrypt from "bcrypt";
import { logActivity } from "../utils/logActivity";
import { generateTokens } from "../utils/generateToken";

// Register User
export const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, role, password } = req.body;

  const existingUser = await userSchema.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await userSchema.create({ name, email, role, password: hashedPassword });

  await logActivity(req, req.user?.id.toString(), `Registered new user: ${newUser.email} (${newUser.role})`)

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    user: {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: req.body.role && req.user?.role === "admin" ? role : "staff",
    },
  });
});

// Login User
export const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await userSchema.findOne({ email });
  if (!user) {
    res.status(400);
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(400);
    throw new Error("Invalid credentials");
  }

  const { accessToken, refreshToken } = generateTokens(user._id.toString(), user.email, user.role);

  // Save refresh Token to DB
  user.refreshToken = refreshToken;
  await user.save()

  await logActivity(req, user._id.toString(), "User Logged In");

  // Remove sensitive data
  const { password: _, ...userData } = user.toObject();

  res.status(200).json({
    success: true,
    message: "Login successful",
    user: userData,
    accessToken,
    refreshToken,
  });
});

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  try {
    // At this point, `req.user` is set by protect middleware
    res.status(200).json({
      success: true,
      user: req.user, // Safe fields only (password already removed)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
