import express from "express";
import User from "../models/User.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
const router=express.Router();
router.get("/", requireAuth, requireAdmin, async(req,res)=>{ const users=await User.find().select("name email role createdAt").sort({createdAt:-1}); res.json(users); });
export default router;
