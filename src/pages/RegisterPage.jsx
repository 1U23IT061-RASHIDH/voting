import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  User,
  IdCard,
  Mail,
  Lock,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { registerStudent } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [department, setDepartment] = useState("Computer Science");
  const [year, setYear] = useState("1st Year");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[A-Za-z0-9-_]{4,24}$/.test(studentId.trim())) {
      setError("Student ID must be 4–24 characters (letters, numbers, hyphens, underscores).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid College Email Address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    const res = await registerStudent({
      fullName,
      studentId,
      department,
      year,
      email,
      password,
    });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate("/login?registered=STUDENT");
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-obsidian text-ivory pt-28 pb-16 px-4 sm:px-8 flex items-center justify-center">
      <div className="pointer-events-none fixed inset-0 z-0">
        <img
          src="/images/hero-campus.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#080B12]/94 via-[#0f1c36]/84 to-[#080B12]/95" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[600px] rounded-[2rem] p-7 sm:p-10 bg-gradient-to-br from-[#172B50]/62 via-[#0d1629]/85 to-[#080B12]/94 backdrop-blur-2xl border border-platinum/20 shadow-[0_32px_90px_rgba(0,0,0,0.82)]"
      >
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-champagne font-semibold">
            <GraduationCap className="w-4 h-4" />
            STUDENT PORTAL
          </div>
          <h1 className="mt-2 font-serif text-4xl font-medium text-ivory">
            Student Registration
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-platinum/70">
            Accounts are stored centrally on the CampusVote server. Admin registration is disabled.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-platinum/80 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-champagne/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-obsidian/65 border border-platinum/20 focus:border-champagne/75 text-sm text-ivory focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-platinum/80 mb-1.5">
                Student ID
              </label>
              <div className="relative">
                <IdCard className="w-4 h-4 text-champagne/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="e.g., CV-2026-205"
                  className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-obsidian/65 border border-platinum/20 focus:border-champagne/75 text-sm text-ivory font-mono focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-platinum/80 mb-1.5">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl bg-obsidian/90 border border-platinum/20 focus:border-champagne/75 text-sm text-ivory focus:outline-none"
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics & Communication">Electronics &amp; Communication</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Business Administration">Business Administration</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-platinum/80 mb-1.5">
                Year of Study
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl bg-obsidian/90 border border-platinum/20 focus:border-champagne/75 text-sm text-ivory focus:outline-none"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-platinum/80 mb-1.5">
              College Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-champagne/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@college.edu"
                className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-obsidian/65 border border-platinum/20 focus:border-champagne/75 text-sm text-ivory focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-platinum/80 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-champagne/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-obsidian/65 border border-platinum/20 focus:border-champagne/75 text-sm text-ivory focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-platinum/60 hover:text-champagne"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-platinum/80 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-champagne/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-obsidian/65 border border-platinum/20 focus:border-champagne/75 text-sm text-ivory focus:outline-none"
                />
              </div>
            </div>
          </div>

          <AnimatePresence>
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
            className="w-full mt-2 py-4 rounded-full gold-shimmer-btn text-xs font-semibold uppercase tracking-[0.22em] inline-flex items-center justify-center gap-2.5 disabled:opacity-60"
          >
            <span>{submitting ? "Creating Account..." : "Register Student Account"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-platinum/12 text-center text-xs text-platinum/70">
          Already registered?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-champagne font-semibold hover:underline ml-1"
          >
            Student Login
          </button>
        </div>
      </motion.div>
    </main>
  );
}
