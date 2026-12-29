import React from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { isAuthenticated, authReady, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!authReady) {
    return (
      <main className="min-h-screen bg-[#080D19] flex items-center justify-center text-[#C8A96B] text-xs uppercase tracking-[0.24em]">
        Verifying Session...
      </main>
    );
  }

  // Unauthenticated users redirected to the appropriate portal login
  if (!isAuthenticated || !user) {
    const isAdminRoute = Array.isArray(allowedRoles) && allowedRoles.includes("ADMIN") && !allowedRoles.includes("STUDENT");
    return (
      <Navigate
        to={isAdminRoute ? "/admin-portal" : "/login"}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  // Role check: strictly prevent unauthorized access even via direct URL
  if (Array.isArray(allowedRoles) && !allowedRoles.includes(user.role)) {
    const fallbackPath = user.role === "ADMIN" ? "/admin" : "/student";
    const fallbackLabel =
      user.role === "ADMIN" ? "Return to Admin Dashboard" : "Return to Student Dashboard";

    return (
      <main className="min-h-screen bg-obsidian text-ivory pt-28 pb-16 px-4 sm:px-6 flex items-center justify-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(23,43,80,0.48),transparent_62%)]"
        />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="relative z-10 max-w-md w-full glass-card-gold rounded-3xl p-8 text-center"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-950/60 border border-red-400/35 flex items-center justify-center text-red-300">
            <ShieldAlert className="w-7 h-7" />
          </div>

          <span className="mt-5 inline-block text-[11px] uppercase tracking-[0.26em] text-champagne font-semibold">
            Access Restricted
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-ivory">
            Role Permission Required
          </h1>
          <p className="mt-3 text-sm text-platinum/75 leading-relaxed">
            Your current account role (<span className="text-champagne font-semibold">{user.role}</span>) does not have permission to view{" "}
            <span className="font-mono text-xs text-ivory">{location.pathname}</span>.
          </p>

          <button
            type="button"
            onClick={() => navigate(fallbackPath)}
            className="mt-7 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full gold-shimmer-btn text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{fallbackLabel}</span>
          </button>
        </motion.div>
      </main>
    );
  }

  return children;
}
