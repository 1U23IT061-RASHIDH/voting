import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  GraduationCap,
  Sparkles,
  Award,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const AMBIENT_PARTICLES = [
  { id: 1, left: "14%", top: "24%", size: 3, duration: 7, delay: 0 },
  { id: 2, left: "26%", top: "62%", size: 2, duration: 9, delay: 1.2 },
  { id: 3, left: "44%", top: "18%", size: 3, duration: 8, delay: 0.6 },
  { id: 4, left: "58%", top: "30%", size: 2, duration: 10, delay: 2.0 },
  { id: 5, left: "74%", top: "22%", size: 3, duration: 7.5, delay: 0.9 },
  { id: 6, left: "82%", top: "66%", size: 2, duration: 8.5, delay: 1.5 },
];

function SpotlightCandidateCard({ candidate, role, onSelect, onExplore }) {
  const isCenter = role === "center";
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (!isCenter || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 8,
      rotateY: x * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      onClick={!isCenter ? onSelect : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        isCenter
          ? {
              y: [0, -8, 0],
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }
          : { y: 0, rotateX: 0, rotateY: 0 }
      }
      transition={
        isCenter
          ? {
              y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
              rotateX: { type: "spring", stiffness: 250, damping: 24 },
              rotateY: { type: "spring", stiffness: 250, damping: 24 },
            }
          : { type: "spring", stiffness: 280, damping: 26 }
      }
      style={{ transformStyle: "preserve-3d", perspective: 1100 }}
      className={`relative rounded-3xl overflow-hidden flex flex-col transition-all duration-500 ${
        isCenter
          ? "w-full max-w-[400px] z-20 glass-card-gold shadow-[0_36px_95px_rgba(0,0,0,0.9),0_0_55px_rgba(217,188,131,0.24)]"
          : "w-full max-w-[300px] z-10 glass-panel opacity-55 blur-[2px] brightness-75 scale-[0.86] hover:opacity-80 hover:blur-[0.5px] hover:brightness-95 cursor-pointer"
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 top-0 h-px z-30 bg-gradient-to-r from-transparent ${
          isCenter ? "via-champagne/85" : "via-platinum/40"
        } to-transparent`}
      />

      <div
        className={`relative w-full overflow-hidden bg-obsidian ${
          isCenter ? "aspect-[4/4.4]" : "aspect-[4/4.5]"
        }`}
      >
        <img
          src={candidate.portrait}
          alt={`${candidate.name} — ${candidate.position}`}
          className="w-full h-full object-cover object-top transition-transform duration-700"
        />
        {isCenter && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(217,188,131,0.24),transparent_60%)]"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12] via-[#080B12]/25 to-transparent"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-obsidian/75 backdrop-blur-md border border-champagne/50 text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
            {candidate.position}
          </span>
        </div>
      </div>

      <div
        className={`relative z-10 flex-1 flex flex-col justify-between bg-gradient-to-b from-[#080B12]/95 to-[#0f1a31]/95 ${
          isCenter ? "px-6 sm:px-7 pb-7 pt-3" : "px-5 pb-5 pt-2.5"
        }`}
      >
        <div>
          <h2
            className={`font-serif font-medium text-ivory tracking-wide ${
              isCenter ? "text-3xl sm:text-[34px]" : "text-2xl"
            }`}
          >
            {candidate.name}
          </h2>

          {isCenter ? (
            <>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-platinum/70">
                {candidate.department}
              </p>
              <div className="my-4 h-px bg-gradient-to-r from-champagne/45 via-platinum/15 to-transparent" />
              <p className="font-serif italic text-base sm:text-[17px] leading-relaxed text-ivory/90">
                &ldquo;{candidate.manifesto}&rdquo;
              </p>
            </>
          ) : (
            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-champagne/80">
              Click to Spotlight
            </p>
          )}
        </div>

        {isCenter && (
          <div className="mt-6">
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExplore(candidate);
              }}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="group w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-champagne/65 bg-gradient-to-r from-champagne/20 via-sapphire/50 to-champagne/20 hover:from-champagne hover:to-[#e5ca93] text-champagne hover:text-obsidian text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-300"
            >
              <span>EXPLORE PROFILE</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function CandidatesPage() {
  const navigate = useNavigate();
  const { candidates } = useAuth();
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailCandidate, setDetailCandidate] = useState(null);

  const total = candidates.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const leftIndex = total > 1 ? (safeIndex - 1 + total) % total : 0;
  const rightIndex = total > 1 ? (safeIndex + 1) % total : 0;

  const handlePrev = () => total > 0 && setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => total > 0 && setActiveIndex((prev) => (prev + 1) % total);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (detailCandidate) {
        if (e.key === "Escape") setDetailCandidate(null);
        return;
      }
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <main className="min-h-screen w-full bg-obsidian text-ivory pt-28 pb-16 px-4 sm:px-8 lg:px-12 relative overflow-hidden flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,43,80,0.56)_0%,rgba(8,11,18,0.98)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[560px] sm:w-[820px] h-[640px] bg-[radial-gradient(ellipse_at_top,rgba(217,188,131,0.24)_0%,rgba(217,188,131,0.06)_40%,transparent_72%)] blur-2xl"
      />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {AMBIENT_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [-10, 12, -10], opacity: [0.2, 0.65, 0.2] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
            className="absolute rounded-full bg-champagne shadow-[0_0_8px_rgba(217,188,131,0.8)]"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-7 bg-champagne/70" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-champagne font-semibold">
              Approved Council Nominees
            </span>
            <span className="h-px w-7 bg-champagne/70" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-ivory leading-[1.04]">
            Candidate Spotlight
          </h1>
        </motion.div>

        {total === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-xl glass-panel rounded-3xl p-8 sm:p-10 text-center"
          >
            <Award className="w-10 h-10 text-champagne mx-auto mb-4" />
            <h2 className="font-serif text-3xl font-medium text-ivory">
              Awaiting Approved Nominees
            </h2>
            <p className="mt-3 text-sm text-platinum/75 leading-relaxed">
              No fake candidates are displayed. Submit a student nomination on the Election page and approve it in the Admin Dashboard to publish official candidates here.
            </p>
            <button
              type="button"
              onClick={() => navigate("/election")}
              className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full gold-shimmer-btn text-xs font-semibold uppercase tracking-[0.2em]"
            >
              <span>Apply on Election Page</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <>
            <div className="relative flex items-center justify-center gap-4 lg:gap-8 min-h-[560px]">
              {total >= 3 && (
                <div className="hidden lg:flex items-center justify-end flex-1">
                  <SpotlightCandidateCard
                    key={`left-${candidates[leftIndex].id}`}
                    candidate={candidates[leftIndex]}
                    role="side"
                    onSelect={() => setActiveIndex(leftIndex)}
                    onExplore={setDetailCandidate}
                  />
                </div>
              )}

              <motion.div
                key={`center-${candidates[safeIndex].id}`}
                initial={{ opacity: 0.45, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className="flex items-center justify-center w-full max-w-[400px] shrink-0"
              >
                <SpotlightCandidateCard
                  candidate={candidates[safeIndex]}
                  role="center"
                  onSelect={() => {}}
                  onExplore={setDetailCandidate}
                />
              </motion.div>

              {total >= 2 && (
                <div className="hidden lg:flex items-center justify-start flex-1">
                  <SpotlightCandidateCard
                    key={`right-${candidates[rightIndex].id}`}
                    candidate={candidates[rightIndex]}
                    role="side"
                    onSelect={() => setActiveIndex(rightIndex)}
                    onExplore={setDetailCandidate}
                  />
                </div>
              )}
            </div>

            {total > 1 && (
              <div className="mt-8 sm:mt-10 flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous candidate"
                  className="w-11 h-11 rounded-full glass-capsule flex items-center justify-center text-platinum hover:text-champagne"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2.5">
                  {candidates.map((cand, idx) => (
                    <button
                      key={cand.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${cand.name}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === safeIndex
                          ? "w-9 bg-champagne shadow-[0_0_12px_rgba(217,188,131,0.65)]"
                          : "w-2.5 bg-platinum/30 hover:bg-platinum/60"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next candidate"
                  className="w-11 h-11 rounded-full glass-capsule flex items-center justify-center text-platinum hover:text-champagne"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <AnimatePresence>
        {detailCandidate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailCandidate(null)}
            className="fixed inset-0 z-[80] bg-obsidian/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl glass-card-gold rounded-3xl overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 relative aspect-[3/4] sm:aspect-auto bg-obsidian">
                <img
                  src={detailCandidate.portrait}
                  alt={detailCandidate.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-obsidian/90">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne/15 border border-champagne/40 text-[10px] uppercase tracking-[0.2em] text-champagne font-semibold">
                      <Sparkles className="w-3 h-3" />
                      {detailCandidate.position}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDetailCandidate(null)}
                      aria-label="Close profile"
                      className="w-8 h-8 rounded-full bg-sapphire/50 border border-platinum/20 flex items-center justify-center text-platinum hover:text-champagne"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-medium text-ivory">
                    {detailCandidate.name}
                  </h2>
                  <div className="mt-1.5 flex items-center gap-2 text-xs text-platinum/70">
                    <GraduationCap className="w-4 h-4 text-champagne" />
                    <span>
                      {detailCandidate.department} · {detailCandidate.year}
                    </span>
                  </div>

                  <p className="mt-4 font-serif italic text-lg text-champagne/95">
                    &ldquo;{detailCandidate.manifesto}&rdquo;
                  </p>
                  {detailCandidate.vision && (
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-platinum/75">
                      {detailCandidate.vision}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-platinum/12 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setDetailCandidate(null)}
                    className="text-xs uppercase tracking-[0.16em] text-platinum/65 hover:text-ivory"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDetailCandidate(null);
                      navigate("/vote");
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full gold-shimmer-btn text-xs font-semibold uppercase tracking-[0.18em]"
                  >
                    <span>Go to Ballot</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
