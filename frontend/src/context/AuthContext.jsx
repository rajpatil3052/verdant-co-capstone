import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/axios.js";
const AuthContext=createContext(null);
export function AuthProvider({children}){
  const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem("verdant_user"))}catch{return null}});
  const [token,setToken]=useState(()=>localStorage.getItem("verdant_token"));
  const [loading,setLoading]=useState(!!token);
  useEffect(()=>{ if(!token){setLoading(false);return;} api.get("/auth/me").then(r=>setUser(r.data)).catch(()=>{localStorage.removeItem("verdant_token");localStorage.removeItem("verdant_user");setToken(null);setUser(null)}).finally(()=>setLoading(false)); },[token]);
  const login=async(credentials)=>{const r=await api.post("/auth/login",credentials); localStorage.setItem("verdant_token",r.data.token); localStorage.setItem("verdant_user",JSON.stringify(r.data.user)); setToken(r.data.token); setUser(r.data.user); return r.data.user;};
  const register=async(data)=>{const r=await api.post("/auth/register",data); localStorage.setItem("verdant_token",r.data.token); localStorage.setItem("verdant_user",JSON.stringify(r.data.user)); setToken(r.data.token); setUser(r.data.user); return r.data.user;};
  const logout=()=>{localStorage.removeItem("verdant_token");localStorage.removeItem("verdant_user");setToken(null);setUser(null);};
  const value=useMemo(()=>({user,token,loading,login,register,logout}),[user,token,loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
