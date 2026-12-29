import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Vote,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  X,
  IdCard,
  Loader2,
  Award,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function VotePage() {
  const navigate = useNavigate();
  const {
    user,
    isAuthenticated,
    isAdmin,
    candidates,
    verifyVoterIdentity,
    castStudentVote,
  } = useAuth();

  const [selectedId, setSelectedId] = useState("");
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [voterIdentifier, setVoterIdentifier] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState("");

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const selectedCandidate = candidates.find((c) => c.id === selectedId) || null;

  // Admin accounts cannot cast student votes
  if (isAuthenticated && isAdmin) {
    return (
      <main className="min-h-screen bg-[#080D19] text-[#F4EFE5] pt-28 pb-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full rounded-xl bg-[#111C30] border border-[#C8A96B]/40 p-8 text-center">
          <ShieldCheck className="w-10 h-10 text-[#C8A96B] mx-auto mb-4" />
          <h1 className="font-editorial text-3xl text-[#F4EFE5]">
            Admin Accounts Cannot Vote
          </h1>
          <p className="mt-2 text-sm text-[#A7AFBE]">
            Return to the Admin Dashboard to manage nominations, schedules, and election results.
          </p>
          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="mt-6 px-6 py-3 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.18em]"
          >
            Go to Admin Dashboard
          </button>
        </div>
      </main>
    );
  }

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!selectedCandidate) {
      setError("Please select an approved candidate before continuing.");
      return;
    }

    // If not yet verified, prompt one-time voter identity verification
    if (!isAuthenticated || !user) {
      setVerifyError("");
      setVerifyOpen(true);
      return;
    }

    setConfirmOpen(true);
  };

  const handleVerifyVoter = async (e) => {
    e.preventDefault();
    setVerifyError("");
    if (!voterIdentifier.trim()) {
      setVerifyError("Please enter your unique Student ID or registered College Email.");
      return;
    }

    setVerifying(true);
    const res = await verifyVoterIdentity(voterIdentifier.trim());
    setVerifying(false);

    if (!res.ok) {
      setVerifyError(res.error);
      return;
    }

    setVerifyOpen(false);
    setVoterIdentifier("");

    if (res.user.hasVoted) {
      setConfirmation({
        receiptId: res.user.receiptId,
        timestamp: res.user.votedAt,
      });
      return;
    }

    setConfirmOpen(true);
  };

  const handleConfirmVote = async () => {
    if (!selectedCandidate) return;
    setSubmitting(true);
    const res = await castStudentVote(selectedCandidate.id);
    setSubmitting(false);
    setConfirmOpen(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }
    setConfirmation(res);
  };

  // Already voted confirmation screen (prevent duplicate voting)
  if ((user && user.hasVoted) || confirmation) {
    const receipt = confirmation?.receiptId || user?.receiptId;
    const votedTime = confirmation?.timestamp || user?.votedAt;

    return (
      <main className="min-h-screen bg-[#080D19] text-[#F4EFE5] pt-28 pb-16 px-4 sm:px-6 flex items-center justify-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(200,169,107,0.16),rgba(17,28,48,0.45)_45%,transparent_72%)]"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          className="relative z-10 w-full max-w-xl bg-[#111C30]/90 border border-[#C8A96B]/45 rounded-xl p-8 sm:p-10 text-center shadow-[0_32px_90px_rgba(0,0,0,0.7)]"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.12 }}
            className="w-20 h-20 mx-auto rounded-full bg-[#C8A96B]/20 border border-[#C8A96B]/60 flex items-center justify-center text-[#C8A96B]"
          >
            <CheckCircle2 className="w-10 h-10" />
          </motion.div>

          <div className="mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.26em] text-[#C8A96B] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Secret Ballot Confirmed
          </div>

          <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-medium text-[#F4EFE5]">
            Vote Recorded
          </h1>
          <p className="mt-3 text-sm text-[#A7AFBE] leading-relaxed">
            Your single ballot has been recorded securely for Student ID{" "}
            <span className="font-mono text-[#C8A96B] font-semibold">{user?.id}</span>.
          </p>

          <div className="mt-6 p-5 rounded-md bg-[#080D19]/75 border border-[#F4EFE5]/12 text-left space-y-2 text-xs">
            {receipt && (
              <div className="flex items-center justify-between">
                <span className="text-[#A7AFBE] uppercase tracking-[0.16em]">Receipt ID</span>
                <span className="font-mono text-[#C8A96B] font-semibold">{receipt}</span>
              </div>
            )}
            {votedTime && (
              <div className="flex items-center justify-between">
                <span className="text-[#A7AFBE] uppercase tracking-[0.16em]">Submitted At</span>
                <span className="text-[#F4EFE5]">
                  {new Date(votedTime).toLocaleString(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-[#A7AFBE] uppercase tracking-[0.16em]">Status</span>
              <span className="text-[#C8A96B] font-medium">Voted (Locked)</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-8 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.2em]"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080D19] text-[#F4EFE5] pt-28 pb-16 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(17,28,48,0.85),#080D19_62%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1140px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#C8A96B]/20"
        >
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C8A96B] font-semibold">
              Official Secret Ballot
            </span>
            <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-medium text-[#F4EFE5]">
              Cast Your Vote
            </h1>
            <p className="mt-2 text-sm text-[#A7AFBE]">
              Browse approved candidates below. When you submit your vote, you will complete a one-time Student ID verification.
            </p>
          </div>
          {isAuthenticated && user && (
            <div className="px-4 py-2 rounded-md bg-[#111C30] border border-[#C8A96B]/35 text-xs text-[#C8A96B]">
              Verified Voter: <span className="font-mono text-[#F4EFE5] font-semibold">{user.id}</span>
            </div>
          )}
        </motion.div>

        {candidates.length === 0 ? (
          <div className="rounded-lg bg-[#111C30]/75 border border-[#C8A96B]/30 p-14 text-center">
            <Award className="w-10 h-10 text-[#C8A96B] mx-auto mb-4" />
            <h2 className="font-editorial text-3xl text-[#F4EFE5]">
              No candidates have been announced yet.
            </h2>
            <p className="mt-2 text-sm text-[#A7AFBE]">
              Approved student candidates will appear here automatically once verified by the Election Commission.
            </p>
          </div>
        ) : (
          <form onSubmit={handleRequestSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {candidates.map((cand) => {
                const selected = selectedId === cand.id;
                return (
                  <motion.button
                    key={cand.id}
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setSelectedId(cand.id)}
                    className={`text-left rounded-lg overflow-hidden border transition-all flex flex-col ${
                      selected
                        ? "bg-[#111C30] border-[#C8A96B] shadow-[0_0_32px_rgba(200,169,107,0.22)]"
                        : "bg-[#111C30]/70 border-[#F4EFE5]/12 hover:border-[#C8A96B]/55"
                    }`}
                  >
                    <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#080D19]">
                      <img
                        src={cand.portrait}
                        alt={cand.name}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-sm bg-[#080D19]/80 border border-[#C8A96B]/45 text-[10px] uppercase tracking-[0.2em] text-[#C8A96B] font-semibold">
                        {cand.position}
                      </span>
                      <div
                        className={`absolute top-3 right-3 w-7 h-7 rounded-full border flex items-center justify-center ${
                          selected
                            ? "bg-[#C8A96B] border-[#C8A96B] text-[#080D19]"
                            : "bg-[#080D19]/65 border-[#F4EFE5]/35"
                        }`}
                      >
                        {selected && <CheckCircle2 className="w-4 h-4" />}
                      </div>
                    </div>
                    <div className="p-6 flex-1">
                      <h2 className="font-editorial text-2xl font-medium text-[#F4EFE5]">
                        {cand.name}
                      </h2>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8A96B] mt-1">
                        {cand.department}
                      </p>
                      <p className="mt-3 font-editorial italic text-base text-[#F4EFE5]/85 leading-relaxed">
                        &ldquo;{cand.manifesto}&rdquo;
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {error && (
              <div className="p-3.5 rounded-md bg-red-950/55 border border-red-400/35 flex items-center gap-2.5 text-xs text-red-200">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-300" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <span className="text-xs text-[#A7AFBE]">
                Secret ballot: your Student ID is stored separately from your candidate selection.
              </span>
              <motion.button
                type="submit"
                disabled={!selectedId}
                whileHover={selectedId ? { scale: 1.02 } : {}}
                whileTap={selectedId ? { scale: 0.98 } : {}}
                className={`inline-flex items-center gap-2.5 px-8 py-4 rounded-md text-xs font-semibold uppercase tracking-[0.2em] ${
                  selectedId
                    ? "bg-[#C8A96B] hover:bg-[#d6b97e] text-[#080D19]"
                    : "bg-[#111C30] text-[#A7AFBE]/45 border border-[#F4EFE5]/10 cursor-not-allowed"
                }`}
              >
                <Vote className="w-4 h-4" />
                Vote for Selected Candidate
              </motion.button>
            </div>
          </form>
        )}
      </div>

      {/* ONE-TIME VOTER IDENTITY VERIFICATION MODAL */}
      <AnimatePresence>
        {verifyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVerifyOpen(false)}
            className="fixed inset-0 z-[80] bg-[#080D19]/88 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#111C30] border border-[#C8A96B]/45 rounded-lg p-7 relative"
            >
              <button
                type="button"
                onClick={() => setVerifyOpen(false)}
                aria-label="Close verification"
                className="absolute top-5 right-5 w-8 h-8 rounded-md bg-[#080D19]/60 border border-[#F4EFE5]/15 flex items-center justify-center text-[#A7AFBE] hover:text-[#C8A96B]"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="text-[11px] uppercase tracking-[0.24em] text-[#C8A96B] font-semibold">
                One-Time Verification
              </span>
              <h2 className="mt-2 font-editorial text-3xl text-[#F4EFE5]">
                Verify Voter Identity
              </h2>
              <p className="mt-2 text-xs text-[#A7AFBE] leading-relaxed">
                Enter your unique Student ID or approved College Email once to cast your ballot and remember this session.
              </p>

              <form onSubmit={handleVerifyVoter} className="mt-5 space-y-4">
                <div className="relative">
                  <IdCard className="w-4 h-4 text-[#C8A96B] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    autoFocus
                    value={voterIdentifier}
                    onChange={(e) => setVoterIdentifier(e.target.value)}
                    placeholder="e.g., CV-2026-205 or name@college.edu"
                    className="w-full pl-11 pr-4 py-3.5 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/20 focus:border-[#C8A96B] text-sm text-[#F4EFE5] font-mono placeholder-[#A7AFBE]/45 focus:outline-none"
                  />
                </div>

                {verifyError && (
                  <div className="p-3 rounded-md bg-red-950/55 border border-red-400/35 text-xs text-red-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-300" />
                    <span>{verifyError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={verifying}
                  className="w-full py-3.5 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {verifying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <span>Verify &amp; Continue</span>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FINAL BALLOT CONFIRMATION MODAL */}
      <AnimatePresence>
        {confirmOpen && selectedCandidate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmOpen(false)}
            className="fixed inset-0 z-[80] bg-[#080D19]/88 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#111C30] border border-[#C8A96B]/45 rounded-lg p-7 relative"
            >
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                aria-label="Cancel confirmation"
                className="absolute top-5 right-5 w-8 h-8 rounded-md bg-[#080D19]/60 border border-[#F4EFE5]/15 flex items-center justify-center text-[#A7AFBE] hover:text-[#C8A96B]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#C8A96B] font-semibold">
                <ShieldCheck className="w-4 h-4" />
                Confirm Final Ballot
              </div>

              <h2 className="mt-2 font-editorial text-3xl text-[#F4EFE5]">
                Submit Your Vote?
              </h2>
              <p className="mt-2 text-xs text-[#A7AFBE]">
                Once submitted, your ballot cannot be edited or cast again.
              </p>

              <div className="mt-5 p-4 rounded-md bg-[#080D19]/75 border border-[#C8A96B]/30 flex items-center gap-3.5">
                <img
                  src={selectedCandidate.portrait}
                  alt={selectedCandidate.name}
                  className="w-14 h-16 rounded-sm object-cover object-top shrink-0"
                />
                <div>
                  <p className="font-editorial text-2xl text-[#F4EFE5]">
                    {selectedCandidate.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A96B]">
                    {selectedCandidate.position} · {selectedCandidate.department}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  className="flex-1 py-3 rounded-md border border-[#F4EFE5]/20 text-xs uppercase tracking-[0.16em] text-[#A7AFBE] hover:text-[#F4EFE5]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleConfirmVote}
                  className="flex-1 py-3 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.16em] disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Confirm Vote"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
