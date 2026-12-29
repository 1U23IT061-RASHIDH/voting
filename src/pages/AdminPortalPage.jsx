import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  IdCard,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AdminPortalPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, loginAdmin } = useAuth();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      navigate("/admin", { replace: true });
    }
  }, [isAuthenticated, isAdmin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!adminId.trim() || !password) {
      setError("Please enter the authorized Admin ID and Password.");
      return;
    }
    setSubmitting(true);
    const res = await loginAdmin({ adminId, password });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate("/admin", { replace: true });
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#080D19] text-[#F4EFE5] pt-28 pb-16 px-4 sm:px-8 flex items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(17,28,48,0.92),#080D19_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[620px] h-[420px] bg-[radial-gradient(circle,rgba(200,169,107,0.16),transparent_68%)] blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[460px] rounded-xl bg-gradient-to-br from-[#111C30]/92 to-[#080D19]/96 border border-[#C8A96B]/40 p-8 sm:p-10 shadow-[0_36px_95px_rgba(0,0,0,0.85)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B] to-transparent"
        />

        <button
          type="button"
          onClick={() => navigate("/student-portal")}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#A7AFBE] hover:text-[#C8A96B] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Student Portal
        </button>

        <div className="w-12 h-12 rounded-md bg-[#C8A96B]/15 border border-[#C8A96B]/45 flex items-center justify-center text-[#C8A96B] mb-5">
          <ShieldCheck className="w-6 h-6" />
        </div>

        <span className="text-[11px] uppercase tracking-[0.28em] text-[#C8A96B] font-semibold">
          Authorized Access Only
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-[#F4EFE5]">
          Admin Portal
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#A7AFBE] leading-relaxed">
          Restricted to the authorized Election Commissioner. Admin registration is disabled.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-portal-id"
              className="block text-[11px] uppercase tracking-[0.2em] text-[#F4EFE5]/80 mb-2"
            >
              Admin ID
            </label>
            <div className="relative">
              <IdCard className="w-4 h-4 text-[#C8A96B] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                id="admin-portal-id"
                type="text"
                autoComplete="username"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="Enter Admin ID"
                className="w-full pl-11 pr-4 py-3.5 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/20 focus:border-[#C8A96B] text-sm text-[#F4EFE5] font-mono placeholder-[#A7AFBE]/45 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-portal-password"
              className="block text-[11px] uppercase tracking-[0.2em] text-[#F4EFE5]/80 mb-2"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#C8A96B] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                id="admin-portal-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="w-full pl-11 pr-12 py-3.5 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/20 focus:border-[#C8A96B] text-sm text-[#F4EFE5] placeholder-[#A7AFBE]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A7AFBE] hover:text-[#C8A96B]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="alert"
                className="p-3.5 rounded-md bg-red-950/55 border border-red-400/35 flex items-start gap-2.5 text-xs text-red-200"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-300" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-md bg-[#C8A96B] hover:bg-[#d6b97e] text-[#080D19] text-xs font-semibold uppercase tracking-[0.22em] inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            <span>{submitting ? "Verifying..." : "Enter Admin Dashboard"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#F4EFE5]/10 text-[11px] text-[#A7AFBE] text-center">
          Configured server-side Admin ID: <span className="font-mono text-[#C8A96B]">ADMIN-001</span>
        </div>
      </motion.div>
    </main>
  );
}
