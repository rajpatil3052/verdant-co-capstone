import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
export default function ProtectedRoute({children,admin=false}){const {user,loading}=useAuth(); const loc=useLocation(); if(loading)return <div className="max-w-5xl mx-auto px-6 py-20 text-center">Loading account…</div>; if(!user)return <Navigate to={`/login?next=${encodeURIComponent(loc.pathname)}`} replace/>; if(admin&&user.role!=="admin")return <Navigate to="/" replace/>; return children;}
