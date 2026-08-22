import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";
const router = express.Router();
function publicUser(u){ return { id:u._id, name:u.name, email:u.email, role:u.role }; }
function tokenFor(u){ return jwt.sign({id:u._id.toString(), role:u.role, email:u.email}, process.env.JWT_SECRET, {expiresIn:"7d"}); }
router.post("/register", async (req,res)=>{ try { const {name,email,password}=req.body; if(!name||!email||!password) return res.status(400).json({message:"Name, email and password are required"}); if(password.length<6) return res.status(400).json({message:"Password must be at least 6 characters"}); const exists=await User.findOne({email:email.toLowerCase()}); if(exists) return res.status(409).json({message:"An account with this email already exists"}); const hash=await bcrypt.hash(password,10); const u=await User.create({name,email:email.toLowerCase(),password:hash}); res.status(201).json({token:tokenFor(u),user:publicUser(u)}); } catch(e){res.status(500).json({message:"Registration failed",error:e.message});} });
router.post("/login", async (req,res)=>{ try { const {email,password}=req.body; const u=await User.findOne({email:email?.toLowerCase()}).select("+password"); if(!u||!(await bcrypt.compare(password||"",u.password))) return res.status(401).json({message:"Invalid email or password"}); res.json({token:tokenFor(u),user:publicUser(u)}); } catch(e){res.status(500).json({message:"Login failed",error:e.message});} });
router.get("/me", requireAuth, async(req,res)=>{ const u=await User.findById(req.user.id).select("name email role createdAt"); if(!u)return res.status(404).json({message:"User not found"}); res.json(u); });
export default router;
