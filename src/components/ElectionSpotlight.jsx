import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ArrowRight, Sparkles } from "lucide-react";
import { getDemoElectionTargetDate } from "../data/demoElectionData";

function computeBreakdown(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

function LargeCountdownDigit({ value, label }) {
  return (
    <div className="glass-capsule rounded-3xl px-5 py-6 sm:py-8 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="h-14 sm:h-20 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-ivory tabular-nums leading-none"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-champagne font-medium">
        {label}
      </span>
    </div>
  );
}

export default function ElectionSpotlight() {
  const navigate = useNavigate();
  const [targetMs] = useState(() => getDemoElectionTargetDate());
  const [timeLeft, setTimeLeft] = useState(() => computeBreakdown(targetMs));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(computeBreakdown(targetMs));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetMs]);

  const formattedDate = new Date(targetMs).toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section
      id="election-spotlight"
      aria-labelledby="spotlight-heading"
      className="relative bg-obsidian text-ivory py-24 sm:py-32 px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      {/* Subtle Royal Sapphire Radial Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(23,43,80,0.52),transparent_58%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-platinum/12"
        >
          <div>
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="h-px w-7 bg-champagne" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-champagne font-semibold">
                Election Spotlight
              </span>
            </div>
            <h2
              id="spotlight-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-ivory leading-[1.05]"
            >
              The 2026 General Election
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sapphire/50 border border-platinum/15 text-xs text-platinum">
              <span className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
              Demo Polls Open · Sample Cycle
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-champagne/10 border border-champagne/30 text-[11px] uppercase tracking-[0.16em] text-champagne">
              <Sparkles className="w-3 h-3" />
              Configurable Demo Date
            </span>
          </div>
        </motion.div>

        {/* Large Countdown Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          <LargeCountdownDigit value={timeLeft.days} label="Days" />
          <LargeCountdownDigit value={timeLeft.hours} label="Hours" />
          <LargeCountdownDigit value={timeLeft.minutes} label="Minutes" />
          <LargeCountdownDigit value={timeLeft.seconds} label="Seconds" />
        </motion.div>

        {/* Election Information Minimal Glass Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-platinum/12 pb-6 lg:pb-0 lg:pr-8">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-champagne">
              <Calendar className="w-4 h-4" />
              <span>Demo Election Date</span>
            </div>
            <p className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-ivory">
              {formattedDate}
            </p>
            <p className="mt-1 text-xs text-platinum/60">
              Polls simulated locally in browser storage
            </p>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-sm uppercase tracking-[0.18em] text-platinum/90 font-semibold">
              Election Information
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-platinum/75">
              All full-time undergraduate and graduate scholars may review candidate manifestos, inspect the electoral schedule, and test the interactive demo ballot booth.
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
            <button
              type="button"
              onClick={() => navigate("/vote")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-champagne text-obsidian text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#e4ca96] transition-colors"
            >
              <span>Cast Demo Vote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => navigate("/election")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-platinum/25 text-ivory text-xs uppercase tracking-[0.18em] hover:border-champagne/55 hover:text-champagne transition-colors"
            >
              Full Schedule
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
