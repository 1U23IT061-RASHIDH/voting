import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Users,
  Vote,
  LogOut,
  GraduationCap,
  Home,
  ArrowRight,
  Shield,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function StudentDashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="min-h-screen bg-obsidian text-ivory pt-28 pb-16 px-4 sm:px-8 lg:px-12 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(23,43,80,0.48),transparent_58%),radial-gradient(circle_at_bottom_right,rgba(217,188,131,0.1),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-champagne font-semibold">
              <GraduationCap className="w-4 h-4" />
              Student Dashboard · Vote Only
            </span>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-ivory">
              Welcome, {user.fullName}
            </h1>
            <p className="mt-2 text-sm text-platinum/75">
              ID: <span className="font-mono text-champagne">{user.id}</span> ·{" "}
              {user.department} · {user.year || "Student"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-capsule text-xs uppercase tracking-[0.16em] text-platinum hover:text-champagne hover:border-champagne/45 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </motion.div>

        {/* My Voting Status Banner */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className={`rounded-3xl p-7 sm:p-9 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 ${
            user.hasVoted ? "glass-card-gold" : "glass-panel"
          }`}
        >
          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                user.hasVoted
                  ? "bg-champagne/20 border-champagne/50 text-champagne"
                  : "bg-sapphire/60 border-platinum/20 text-platinum"
              }`}
            >
              {user.hasVoted ? (
                <CheckCircle2 className="w-7 h-7" />
              ) : (
                <Clock className="w-7 h-7" />
              )}
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-champagne font-semibold">
                My Voting Status
              </span>
              <h2 className="mt-1 font-serif text-3xl font-medium text-ivory">
                {user.hasVoted ? "Vote Recorded" : "Not Voted Yet"}
              </h2>
              {user.hasVoted ? (
                <p className="mt-1.5 text-xs sm:text-sm text-platinum/75">
                  Thank you for participating. Receipt ID:{" "}
                  <span className="font-mono text-champagne">{user.receiptId}</span>
                  {user.votedAt && (
                    <span>
                      {" "}· Recorded{" "}
                      {new Date(user.votedAt).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  )}
                </p>
              ) : (
                <p className="mt-1.5 text-xs sm:text-sm text-platinum/75">
                  You may cast one ballot in the Campus Election 2026 demo booth.
                </p>
              )}
            </div>
          </div>

          {!user.hasVoted && (
            <button
              type="button"
              onClick={() => navigate("/vote")}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full gold-shimmer-btn text-xs font-semibold uppercase tracking-[0.18em] shrink-0"
            >
              <span>Cast Vote Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </motion.section>

        {/* Student-Only Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            onClick={() => navigate("/candidates")}
            className="glass-panel rounded-3xl p-6 text-left hover:border-champagne/45 transition-colors group"
          >
            <div className="w-11 h-11 rounded-2xl bg-champagne/12 border border-champagne/35 flex items-center justify-center text-champagne">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-medium text-ivory group-hover:text-champagne transition-colors">
              View Candidates
            </h3>
            <p className="mt-1.5 text-xs text-platinum/70 leading-relaxed">
              Explore profiles and manifestos for Rashid S, Ananya S, and Kavin Raj.
            </p>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            onClick={() => navigate("/vote")}
            className="glass-panel rounded-3xl p-6 text-left hover:border-champagne/45 transition-colors group"
          >
            <div className="w-11 h-11 rounded-2xl bg-champagne/12 border border-champagne/35 flex items-center justify-center text-champagne">
              <Vote className="w-5 h-5" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-medium text-ivory group-hover:text-champagne transition-colors">
              {user.hasVoted ? "Voting Confirmation" : "Cast Vote"}
            </h3>
            <p className="mt-1.5 text-xs text-platinum/70 leading-relaxed">
              {user.hasVoted
                ? "Your single demo ballot has been recorded."
                : "Select your preferred candidate and submit your demo ballot."}
            </p>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            onClick={() => navigate("/")}
            className="glass-panel rounded-3xl p-6 text-left hover:border-champagne/45 transition-colors group"
          >
            <div className="w-11 h-11 rounded-2xl bg-champagne/12 border border-champagne/35 flex items-center justify-center text-champagne">
              <Home className="w-5 h-5" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-medium text-ivory group-hover:text-champagne transition-colors">
              Return Home
            </h3>
            <p className="mt-1.5 text-xs text-platinum/70 leading-relaxed">
              Visit the main CampusVote editorial homepage.
            </p>
          </motion.button>
        </div>

        {/* Privacy Notice */}
        <div className="mt-8 glass-panel rounded-2xl p-4 flex items-center gap-3 text-xs text-platinum/65">
          <Shield className="w-4 h-4 text-champagne shrink-0" />
          <span>
            For election integrity in this demo, student accounts cannot access election results, overall voting lists, or admin controls.
          </span>
        </div>
      </div>
    </main>
  );
}
