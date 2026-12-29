import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap, Sparkles, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function CandidatePreview() {
  const navigate = useNavigate();
  const { nominations } = useAuth();
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  // Strictly display ONLY Admin-approved nominations (no hardcoded candidates)
  const approvedCandidates = useMemo(
    () => nominations.filter((n) => n.status === "Approved"),
    [nominations]
  );

  return (
    <section
      id="meet-the-candidates"
      aria-labelledby="candidate-preview-heading"
      className="relative bg-[#080D19] text-[#F4EFE5] py-24 sm:py-32 px-4 sm:px-8 lg:px-14 overflow-hidden"
    >
      {/* Royal Midnight Navy Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(17,28,48,0.78)_0%,#080D19_74%)]"
      />

      {/* Dramatic Golden Spotlight from Above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[540px] sm:w-[760px] h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(200,169,107,0.2)_0%,rgba(200,169,107,0.05)_42%,transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#C8A96B]/70" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C8A96B] font-semibold">
              Official Council Nominees
            </span>
            <span className="h-px w-8 bg-[#C8A96B]/70" />
          </div>
          <h2
            id="candidate-preview-heading"
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F4EFE5] leading-[1.05]"
          >
            Meet the Candidates
          </h2>
          {approvedCandidates.length > 0 && (
            <p className="mt-3 text-sm sm:text-base text-[#A7AFBE] font-light">
              Approved student leaders stepping forward for the 2026 Student Council.
            </p>
          )}
        </motion.div>

        {/* Empty State OR All Approved Candidates */}
        {approvedCandidates.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-2xl rounded-lg bg-gradient-to-b from-[#111C30]/85 to-[#080D19]/90 border border-[#C8A96B]/30 px-8 py-14 sm:py-16 text-center shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
          >
            <div className="w-14 h-14 mx-auto rounded-full bg-[#C8A96B]/12 border border-[#C8A96B]/40 flex items-center justify-center text-[#C8A96B] mb-6">
              <Award className="w-6 h-6" />
            </div>
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#F4EFE5] leading-snug">
              &ldquo;The next generation of student leaders will be announced soon.&rdquo;
            </p>
            <div className="mt-6 h-px w-20 mx-auto bg-gradient-to-r from-transparent via-[#C8A96B]/70 to-transparent" />
            <p className="mt-5 text-xs uppercase tracking-[0.22em] text-[#A7AFBE]">
              Nominations are reviewed by the Electoral Commission
            </p>
            <button
              type="button"
              onClick={() => navigate("/election")}
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-md border border-[#C8A96B]/55 text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#080D19] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
            >
              <span>Explore Election</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            <AnimatePresence>
              {approvedCandidates.map((cand, idx) => (
                <motion.article
                  key={cand.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative rounded-lg overflow-hidden bg-gradient-to-b from-[#111C30]/90 to-[#080D19] border border-[#C8A96B]/30 hover:border-[#C8A96B]/75 flex flex-col justify-between transition-colors shadow-[0_24px_65px_rgba(0,0,0,0.65)]"
                >
                  {/* Top gold hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/75 to-transparent z-20"
                  />

                  {/* Uploaded Portrait */}
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#080D19]">
                    <img
                      src={cand.portrait}
                      alt={`${cand.fullName} — ${cand.position}`}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-[#080D19]/20 to-transparent"
                    />
                    <span className="absolute top-4 left-4 z-10 inline-flex items-center px-3 py-1 rounded-sm bg-[#080D19]/80 backdrop-blur-md border border-[#C8A96B]/50 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                      {cand.position}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#F4EFE5]">
                        {cand.fullName}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#C8A96B]/90">
                        {cand.department}
                      </p>
                      {cand.studentId && (
                        <p className="mt-1 text-[11px] font-mono text-[#A7AFBE]">
                          ID: {cand.studentId}
                        </p>
                      )}
                      <div className="my-4 h-px bg-gradient-to-r from-[#C8A96B]/35 to-transparent" />
                      <p className="font-editorial italic text-base text-[#F4EFE5]/90 leading-relaxed line-clamp-3">
                        &ldquo;{cand.manifesto}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => setSelectedCandidate(cand)}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#C8A96B]/55 bg-[#C8A96B]/12 hover:bg-[#C8A96B] text-[#C8A96B] hover:text-[#080D19] text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors"
                      >
                        <span>View Profile</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Candidate Profile Modal */}
      <AnimatePresence>
        {selectedCandidate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCandidate(null)}
            className="fixed inset-0 z-[80] bg-[#080D19]/88 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#111C30] border border-[#C8A96B]/45 rounded-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                aria-label="Close profile"
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/20 flex items-center justify-center text-[#A7AFBE] hover:text-[#C8A96B]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="sm:col-span-5 bg-[#080D19]">
                <img
                  src={selectedCandidate.portrait}
                  alt={selectedCandidate.fullName}
                  className="w-full h-full object-cover object-top min-h-[260px]"
                />
              </div>

              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[#080D19]/92">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#C8A96B]/15 border border-[#C8A96B]/45 text-[10px] uppercase tracking-[0.2em] text-[#C8A96B] font-semibold">
                    <Sparkles className="w-3 h-3" />
                    {selectedCandidate.position}
                  </span>
                  <h3 className="mt-4 font-editorial text-3xl text-[#F4EFE5]">
                    {selectedCandidate.fullName}
                  </h3>
                  <div className="mt-1.5 flex items-center gap-2 text-xs text-[#A7AFBE]">
                    <GraduationCap className="w-4 h-4 text-[#C8A96B]" />
                    <span>
                      {selectedCandidate.department}
                      {selectedCandidate.studentId ? ` · ${selectedCandidate.studentId}` : ""}
                    </span>
                  </div>

                  {selectedCandidate.experience && (
                    <p className="mt-4 text-xs text-[#F4EFE5]/80">
                      <strong className="text-[#C8A96B]">Experience:</strong>{" "}
                      {selectedCandidate.experience}
                    </p>
                  )}

                  <p className="mt-4 font-editorial italic text-lg text-[#F4EFE5] leading-relaxed">
                    &ldquo;{selectedCandidate.manifesto}&rdquo;
                  </p>
                  {selectedCandidate.vision && (
                    <p className="mt-3 text-xs sm:text-sm text-[#A7AFBE] leading-relaxed">
                      {selectedCandidate.vision}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#F4EFE5]/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCandidate(null)}
                    className="text-xs uppercase tracking-[0.16em] text-[#A7AFBE] hover:text-[#F4EFE5]"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCandidate(null);
                      navigate("/candidates");
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    <span>All Candidates</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
