import express from "express";

import {
  signup,
  verifyOTP,
  login,
  logout,
  resendOTP,
} from "../controllers/auth.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);

router.post("/verify-otp", verifyOTP);

router.post("/login", login);

router.post("/resend-otp", resendOTP);

router.post("/logout", authMiddleware, logout);

export default router;