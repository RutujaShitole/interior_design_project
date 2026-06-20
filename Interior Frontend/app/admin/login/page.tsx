"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { loginAdmin } from "@/app/services/admin/authService";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const data = await loginAdmin(email, password);
      
      if (data.user.role !== "admin") {
        throw new Error("Access denied: Only administrator accounts can access this portal.");
      }

      localStorage.setItem("elarc_token", data.token);
      localStorage.setItem("elarc_user", JSON.stringify(data.user));
      
      setSuccessMsg("Administrator session authorized. Redirecting...");
      
      setTimeout(() => {
        router.push("/admin/dashboard");
      }, 1500);
    } catch (error: any) {
      setErrorMsg(error.message || "Invalid credentials.");
      setLoading(false);
    }
  };

  return (
    <div className="bg-warm min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      {/* Subtle grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#DFDCD520_1px,transparent_1px),linear-gradient(to_bottom,#DFDCD520_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Decorative gold accent line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-md w-full bg-white border border-sand/40 p-8 md:p-10 rounded-sm relative z-10 shadow-md">
        {/* Brand identity */}
        <div className="text-center mb-10">
          <Link
            href="/"
            className="font-serif text-3xl tracking-[0.2em] font-semibold text-charcoal hover:text-gold transition-colors block"
          >
            ELARC
          </Link>
          <div className="flex items-center justify-center space-x-3 mt-3">
            <div className="h-px w-8 bg-gold/40" />
            <span className="text-[9px] uppercase tracking-[0.35em] font-semibold text-gold">
              Secure Management Access
            </span>
            <div className="h-px w-8 bg-gold/40" />
          </div>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-sm">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-sm">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Username / Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@elarc.in"
                className="w-full bg-warm border border-sand/50 focus:border-gold py-3 pl-12 pr-4 text-sm text-charcoal placeholder:text-stone/50 focus:outline-none transition-colors rounded-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-warm border border-sand/50 focus:border-gold py-3 pl-12 pr-12 text-sm text-charcoal placeholder:text-stone/50 focus:outline-none transition-colors rounded-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone hover:text-charcoal focus:outline-none transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full group flex items-center justify-center space-x-3 text-xs uppercase tracking-[0.2em] font-semibold py-4 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 disabled:bg-stone/50 disabled:text-charcoal rounded-sm mt-2"
          >
            <span>{loading ? "Authenticating..." : "Authenticate Access"}</span>
            {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-sand/30 pt-6">
          <div className="flex justify-center space-x-4 text-[10px] uppercase tracking-wider text-stone">
            <Link href="/login" className="hover:text-gold transition-colors">
              User Portal
            </Link>
            <span>•</span>
            <Link href="/" className="hover:text-gold transition-colors">
              Return to Site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
