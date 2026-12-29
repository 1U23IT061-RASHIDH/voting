import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Award, Clock, Info, ShieldCheck, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function ResultsPreview() {
  const { nominations, electionSchedule, resultsPublished, getResultsSummary } =
    useAuth();

  // Strictly approved candidates from Nomination Management
  const approvedNominations = useMemo(
    () => nominations.filter((n) => n.status === "Approved"),
    [nominations]
  );

  const summary = getResultsSummary();

  // Map approved candidates strictly to their actual recorded tally
  const approvedTallies = useMemo(() => {
    const tallyByCandId = new Map();
    summary.candidates.forEach((c) => {
      tallyByCandId.set(c.id, c.votes || 0);
    });

    const list = approvedNominations.map((nom) => {
      const candId = `cand-${nom.id}`;
      return {
        id: candId,
        name: nom.fullName,
        portrait: nom.portrait,
        department: nom.department,
        position: nom.position,
        votes: tallyByCandId.get(candId) || 0,
      };
    });

    const total = list.reduce((sum, c) => sum + c.votes, 0);

    return {
      total,
      ranked: list
        .sort((a, b) => b.votes - a.votes)
        .map((c) => ({
          ...c,
          percentage: total > 0 ? Math.round((c.votes / total) * 100) : 0,
        })),
    };
  }, [approvedNominations, summary.candidates]);

  const votingStarted = useMemo(() => {
    if (approvedTallies.total > 0) return true;
    if (electionSchedule?.isPublished) {
      const votingStage = electionSchedule.stages.find((s) => s.id === "stage-6");
      if (votingStage?.dateTime) {
        return new Date(votingStage.dateTime).getTime() <= Date.now();
      }
    }
    return false;
  }, [approvedTallies.total, electionSchedule]);

  const leader =
    resultsPublished && approvedTallies.total > 0
      ? approvedTallies.ranked[0]
      : null;

  return (
    <section
      aria-labelledby="results-preview-heading"
      className="bg-ivory text-obsidian py-24 sm:py-32 px-6 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Summary */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-sapphire/50" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-sapphire font-semibold">
                Official Results Preview
              </span>
            </div>

            <h2
              id="results-preview-heading"
              className="font-serif text-4xl sm:text-5xl font-medium text-obsidian leading-[1.06]"
            >
              Election Results
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-obsidian/75">
              Official tallies reflect only verified, admin-approved council nominees and actual secret-ballot votes recorded by registered students.
            </p>

            {/* Official Winner Banner (ONLY when Admin publishes results and real votes exist) */}
            {leader && (
              <div className="mt-8 p-6 rounded-2xl bg-[#080D19] text-[#F4EFE5] shadow-[0_20px_48px_rgba(8,11,18,0.16)] flex items-center gap-4">
                <img
                  src={leader.portrait}
                  alt={leader.name}
                  className="w-16 h-16 rounded-xl object-cover object-top border border-[#C8A96B]/50 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#C8A96B] font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    <span>Leading Candidate</span>
                  </div>
                  <p className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#F4EFE5] truncate">
                    {leader.name}
                  </p>
                  <p className="text-xs text-[#A7AFBE]">
                    {leader.position} · {leader.percentage}% ({leader.votes} vote{leader.votes === 1 ? "" : "s"})
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 flex items-start gap-2.5 text-xs text-obsidian/60">
              <Info className="w-4 h-4 text-sapphire shrink-0 mt-0.5" />
              <span>
                Secret-ballot privacy is enforced. Individual student identities and vote choices are never displayed.
              </span>
            </div>
          </motion.div>

          {/* Right Dynamic Results / Guard State Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-white/80 backdrop-blur-sm border border-obsidian/10 rounded-3xl p-7 sm:p-10 shadow-[0_20px_50px_rgba(8,11,18,0.06)]"
          >
            {approvedNominations.length === 0 ? (
              <div className="py-12 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-obsidian/5 border border-obsidian/10 flex items-center justify-center text-sapphire mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <p className="font-serif italic text-2xl sm:text-3xl text-obsidian">
                  No candidates have been announced yet.
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-obsidian/55">
                  Approved nominations will appear here automatically
                </p>
              </div>
            ) : !votingStarted ? (
              <div className="py-12 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-obsidian/5 border border-obsidian/10 flex items-center justify-center text-sapphire mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <p className="font-serif italic text-2xl sm:text-3xl text-obsidian">
                  Voting has not started yet.
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-obsidian/55">
                  {approvedNominations.length} approved candidate{approvedNominations.length === 1 ? "" : "s"} awaiting polls
                </p>
              </div>
            ) : !resultsPublished ? (
              <div className="py-12 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#080D19] border border-[#C8A96B]/40 flex items-center justify-center text-[#C8A96B] mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <p className="font-serif italic text-2xl sm:text-3xl text-obsidian">
                  Official results will be announced soon.
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-obsidian/55">
                  Tallies remain sealed until published by Admin
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-4 pb-6 mb-7 border-b border-obsidian/10">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-obsidian">
                      Published Tally
                    </h3>
                    <p className="text-xs uppercase tracking-[0.18em] text-obsidian/55 mt-1">
                      Verified Actual Vote Counts
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#080D19] text-[#C8A96B] text-[10px] font-semibold uppercase tracking-[0.18em]">
                    {approvedTallies.total} Total Vote{approvedTallies.total === 1 ? "" : "s"}
                  </span>
                </div>

                <div className="space-y-7">
                  {approvedTallies.ranked.map((cand, idx) => (
                    <div key={cand.id}>
                      <div className="flex items-center justify-between gap-4 mb-2.5">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <img
                            src={cand.portrait}
                            alt={cand.name}
                            className="w-11 h-11 rounded-xl object-cover object-top border border-obsidian/15 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-serif text-2xl font-medium text-obsidian truncate">
                              {cand.name}
                            </p>
                            <p className="text-xs text-obsidian/60 truncate">
                              {cand.position} · {cand.department}
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-serif text-2xl font-semibold text-sapphire tabular-nums">
                            {cand.percentage}%
                          </span>
                          <span className="block text-[11px] text-obsidian/55 font-mono">
                            {cand.votes} vote{cand.votes === 1 ? "" : "s"}
                          </span>
                        </div>
                      </div>

                      <div className="h-3 rounded-full bg-obsidian/8 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${cand.percentage}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.9,
                            delay: idx * 0.1,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full rounded-full ${
                            idx === 0 && cand.votes > 0
                              ? "bg-gradient-to-r from-[#080D19] via-sapphire to-[#C8A96B]"
                              : "bg-sapphire/55"
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
