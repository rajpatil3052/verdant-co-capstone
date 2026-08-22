import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
dotenv.config();
const [, , email, password, ...nameParts] = process.argv;
const name = nameParts.join(" ") || "Verdant Admin";
if (!email || !password) { console.error("Usage: node create-admin.js email password [name]"); process.exit(1); }
try {
  await mongoose.connect(process.env.MONGO_URI);
  const hash = await bcrypt.hash(password, 10);
  const user = await User.findOneAndUpdate({ email: email.toLowerCase() }, { name, email: email.toLowerCase(), password: hash, role: "admin" }, { upsert: true, new: true, setDefaultsOnInsert: true });
  console.log(`Admin ready: ${user.email}`);
} catch (e) { console.error("Admin creation failed:", e.message); process.exitCode=1; }
finally { await mongoose.disconnect(); }
