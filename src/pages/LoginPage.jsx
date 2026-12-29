import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Shield,
  AlertCircle,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function UniversityEmblem() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-champagne/20 via-sapphire/50 to-obsidian/80 border border-champagne/45 flex items-center justify-center shadow-[0_14px_38px_rgba(0,0,0,0.55),0_0_28px_rgba(217,188,131,0.18)]"
    >
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="16" stroke="#D9BC83" strokeWidth="1" strokeOpacity="0.45" />
        <path
          d="M8.5 14L18 8.2L27.5 14H8.5Z"
          stroke="#D9BC83"
          strokeWidth="1.4"
          strokeLinejoin="round"
          fill="rgba(217,188,131,0.16)"
        />
        <line x1="9.5" y1="16" x2="26.5" y2="16" stroke="#F5F0E6" strokeWidth="1.2" />
        <line x1="12" y1="16.5" x2="12" y2="25" stroke="#D9BC83" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="16" y1="16.5" x2="16" y2="25" stroke="#F5F0E6" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="16.5" x2="20" y2="25" stroke="#F5F0E6" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="16.5" x2="24" y2="25" stroke="#D9BC83" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 26H28" stroke="#D9BC83" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated, loginStudent, getRememberedLogin } = useAuth();

  const [email, setEmail] = useState(() => getRememberedLogin() || "");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(() => Boolean(getRememberedLogin()));
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(() =>
    searchParams.get("registered") === "STUDENT"
      ? "Student account created! Sign in with your registered College Email Address."
      : ""
  );

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(user.role === "ADMIN" ? "/admin" : "/student", { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);

    const res = await loginStudent({ email, password, rememberMe });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }

    const from = location.state?.from;
    navigate(from && ["/student", "/vote"].includes(from) ? from : "/student", {
      replace: true,
    });
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-obsidian text-ivory pt-28 pb-16 px-4 sm:px-8 lg:px-14 flex items-center">
      <div className="pointer-events-none fixed inset-0 z-0">
        <motion.img
          src="/images/hero-campus.jpg"
          alt=""
          aria-hidden="true"
          initial={{ scale: 1.07, opacity: 0.65 }}
          animate={{ scale: 1.0, opacity: 0.8 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080B12]/94 via-[#0d1930]/78 to-[#080B12]/92" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-transparent to-[#080B12]/72" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1300px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <motion.section
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 flex flex-col items-start"
        >
          <UniversityEmblem />
          <div className="mt-7 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-champagne" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-champagne">
              CAMPUSVOTE · STUDENT PORTAL
            </span>
          </div>

          <h1 className="mt-5 font-serif text-5xl sm:text-6xl xl:text-[72px] font-medium leading-[1.01] text-ivory">
            <span className="block">YOUR CAMPUS.</span>
            <span className="block text-gold-gradient italic font-normal">YOUR VOICE.</span>
            <span className="block">YOUR FUTURE.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-platinum/85 font-light border-l-2 border-champagne/45 pl-5 italic">
            &ldquo;Your leadership journey begins with one meaningful choice.&rdquo;
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sapphire/50 border border-platinum/15 text-xs text-platinum/85">
              <Calendar className="w-3.5 h-3.5 text-champagne" />
              Campus Election 2026
            </span>
            <button
              type="button"
              onClick={() => navigate("/admin-portal")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-obsidian/60 border border-champagne/30 text-xs text-champagne hover:border-champagne transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              Go to Admin Portal →
            </button>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="lg:col-span-6 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[475px] rounded-[2rem] p-7 sm:p-10 bg-gradient-to-br from-[#172B50]/65 via-[#0d1629]/84 to-[#080B12]/92 backdrop-blur-2xl border border-platinum/20 shadow-[0_32px_90px_rgba(0,0,0,0.78)] overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-champagne/80 to-transparent"
            />

            <span className="text-[11px] uppercase tracking-[0.26em] text-champagne font-semibold">
              STUDENT LOGIN
            </span>
            <h2 className="mt-2 font-serif text-4xl font-medium text-ivory leading-tight">
              Welcome Back.
            </h2>
            <p className="mt-1.5 text-sm text-platinum/75">
              Sign in with your registered College Email Address and Password.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="student-email"
                  className="block text-[11px] uppercase tracking-[0.2em] text-platinum/80 mb-2 font-medium"
                >
                  College Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-champagne/80 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="student-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@college.edu"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-obsidian/65 border border-platinum/20 focus:border-champagne/75 text-sm text-ivory placeholder-platinum/40 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="student-password"
                  className="block text-[11px] uppercase tracking-[0.2em] text-platinum/80 mb-2 font-medium"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-champagne/80 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="student-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-obsidian/65 border border-platinum/20 focus:border-champagne/75 text-sm text-ivory placeholder-platinum/40 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-platinum/60 hover:text-champagne"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-platinum/75 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#D9BC83]"
                />
                <span>Remember Me</span>
              </label>

              <AnimatePresence>
                {notice && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3.5 rounded-xl bg-champagne/12 border border-champagne/35 flex items-start gap-2.5 text-xs text-ivory/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                    <span>{notice}</span>
                  </motion.div>
                )}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-950/55 border border-red-400/35 flex items-start gap-2.5 text-xs text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={submitting}
                className="group relative overflow-hidden w-full py-4 rounded-full gold-shimmer-btn text-xs font-semibold uppercase tracking-[0.22em] inline-flex items-center justify-center gap-2.5 disabled:opacity-60"
              >
                <span>{submitting ? "Signing In..." : "STUDENT SIGN IN"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-platinum/12 text-center text-xs text-platinum/70">
              New Student?{" "}
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="text-champagne font-semibold hover:underline ml-1"
              >
                Create Student Account
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
