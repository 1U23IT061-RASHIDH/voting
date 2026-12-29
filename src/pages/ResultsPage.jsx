import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BarChart3,
  Award,
  ArrowLeft,
  ShieldCheck,
  Users,
  Vote,
  Clock,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function ResultsPage() {
  const navigate = useNavigate();
  const { getResultsSummary } = useAuth();
  const summary = getResultsSummary();

  const maxVotes = Math.max(
    1,
    ...summary.candidates.map((c) => c.votes)
  );

  return (
    <main className="min-h-screen bg-obsidian text-ivory pt-28 pb-16 px-4 sm:px-8 lg:px-12 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_center,rgba(23,43,80,0.48),transparent_58%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <button
          type="button"
          onClick={() => navigate("/admin")}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-platinum/70 hover:text-champagne mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Admin Dashboard
        </button>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-champagne font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Admin Only · Secret-Ballot Tally
            </div>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-ivory">
              Election Results &amp; Analytics
            </h1>
            <p className="mt-2 text-sm text-platinum/75">
              Aggregated candidate-wise vote totals stored in LocalStorage (demo data only).
            </p>
          </div>
          <div className="px-5 py-2.5 rounded-full glass-capsule text-xs text-champagne font-semibold uppercase tracking-[0.16em]">
            Turnout: {summary.votedStudents}/{summary.totalStudents} ({summary.turnoutPct}%)
          </div>
        </div>

        {/* Election Statistics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="glass-panel rounded-2xl p-5">
            <Users className="w-4 h-4 text-champagne" />
            <p className="mt-3 font-serif text-3xl text-ivory tabular-nums">
              {summary.totalStudents}
            </p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-platinum/65">
              Registered Voters
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-5">
            <Vote className="w-4 h-4 text-champagne" />
            <p className="mt-3 font-serif text-3xl text-ivory tabular-nums">
              {summary.totalVotes}
            </p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-platinum/65">
              Total Votes Cast
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-5">
            <Clock className="w-4 h-4 text-champagne" />
            <p className="mt-3 font-serif text-3xl text-ivory tabular-nums">
              {summary.pendingStudents}
            </p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-platinum/65">
              Pending Voters
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-5">
            <TrendingUp className="w-4 h-4 text-champagne" />
            <p className="mt-3 font-serif text-3xl text-champagne tabular-nums">
              {summary.turnoutPct}%
            </p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-platinum/65">
              Participation Rate
            </p>
          </div>
        </div>

        {/* Winner Banner */}
        {summary.winner && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 glass-card-gold rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="flex items-center gap-5">
              <img
                src={summary.winner.portrait || "/images/candidate-rashid.jpg"}
                alt={summary.winner.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top border border-champagne/50"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-champagne font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  Leading / Demo Winner
                </div>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-medium text-ivory">
                  {summary.winner.name}
                </h2>
                <p className="text-xs text-platinum/75">
                  {summary.winner.position} · {summary.winner.department}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-champagne tabular-nums">
                {summary.winner.percentage}%
              </p>
              <p className="text-xs font-mono text-platinum/70">
                {summary.winner.votes} vote(s) of {summary.totalVotes}
              </p>
            </div>
          </motion.section>
        )}

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Vertical Bar Chart */}
          <section className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-2xl font-medium text-ivory">
                Vote Distribution Chart
              </h2>
              <p className="text-xs text-platinum/65 mt-1">
                Relative candidate totals (demo data)
              </p>
            </div>

            <div className="mt-8 h-56 flex items-end justify-around gap-4 border-b border-platinum/15 pb-3">
              {summary.candidates.map((cand, idx) => {
                const heightPct = Math.max(
                  8,
                  Math.round((cand.votes / maxVotes) * 100)
                );
                return (
                  <div
                    key={cand.id}
                    className="flex-1 flex flex-col items-center justify-end h-full"
                  >
                    <span className="text-xs font-mono text-champagne mb-2">
                      {cand.votes}
                    </span>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPct}%` }}
                      transition={{ duration: 0.85, delay: idx * 0.1 }}
                      className={`w-full max-w-[56px] rounded-t-2xl ${
                        idx === 0
                          ? "bg-gradient-to-t from-sapphire via-champagne/75 to-champagne"
                          : "bg-gradient-to-t from-sapphire/70 to-platinum/45"
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-around gap-4 text-center">
              {summary.candidates.map((cand) => (
                <div key={cand.id} className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-ivory truncate">{cand.name}</p>
                  <p className="text-[10px] text-platinum/55 truncate">{cand.position}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Horizontal Breakdown */}
          <section className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ivory flex items-center gap-2.5">
                <BarChart3 className="w-6 h-6 text-champagne" />
                Candidate-Wise Totals
              </h2>
              <span className="text-xs uppercase tracking-[0.16em] text-champagne">
                {summary.totalVotes} Total Votes
              </span>
            </div>

            <div className="space-y-6">
              {summary.candidates.map((cand, idx) => (
                <div key={cand.id}>
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={cand.portrait || "/images/candidate-rashid.jpg"}
                        alt={cand.name}
                        className="w-10 h-10 rounded-xl object-cover object-top"
                      />
                      <div>
                        <span className="font-medium text-ivory">{cand.name}</span>
                        <span className="ml-2 text-xs text-platinum/60">
                          {cand.position} · {cand.department}
                        </span>
                      </div>
                    </div>
                    <div className="font-mono text-xs text-champagne shrink-0">
                      {cand.votes} vote(s) ({cand.percentage}%)
                    </div>
                  </div>
                  <div className="h-3 rounded-full bg-obsidian/80 border border-platinum/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cand.percentage}%` }}
                      transition={{ duration: 0.85, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${
                        idx === 0
                          ? "bg-gradient-to-r from-sapphire via-champagne/80 to-champagne"
                          : "bg-sapphire/80"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
