import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Sparkles } from "lucide-react";
import { getDemoElectionTargetDate } from "../data/demoElectionData";

function computeRemaining(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
  };
}

function CountdownUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 sm:w-[70px] h-16 sm:h-[72px] rounded-2xl bg-obsidian/70 border border-champagne/30 flex items-center justify-center overflow-hidden shadow-[inset_0_1px_0_rgba(245,240,230,0.1)]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl sm:text-[34px] font-semibold text-ivory tabular-nums"
          >
            {value}
          </motion.span>
        </AnimatePresence>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-0 h-px bg-gradient-to-r from-transparent via-champagne/50 to-transparent"
        />
      </div>
      <span className="mt-2 text-[10px] uppercase tracking-[0.22em] text-platinum/75 font-medium">
        {label}
      </span>
    </div>
  );
}

export default function ElectionCountdown() {
  const [targetMs] = useState(() => getDemoElectionTargetDate());
  const [timeLeft, setTimeLeft] = useState(() => computeRemaining(targetMs));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeRemaining(targetMs));
    }, 10000);
    return () => clearInterval(timer);
  }, [targetMs]);

  return (
    <motion.section
      initial={{ opacity: 0, x: 32, y: -10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Upcoming Election Countdown"
      className="glass-card-gold rounded-3xl p-5 sm:p-6 w-full max-w-[320px] relative overflow-hidden"
    >
      {/* Subtle animated gold shimmer border glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-champagne/15 blur-2xl"
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-champagne" />
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne">
            UPCOMING ELECTION
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-champagne/15 border border-champagne/35 text-[9px] uppercase tracking-[0.16em] text-champagne">
          <Sparkles className="w-2.5 h-2.5" />
          Demo
        </span>
      </div>

      {/* Countdown Digits */}
      <div className="relative z-10 mt-5 flex items-center justify-between gap-2.5">
        <CountdownUnit value={timeLeft.days} label="Days" />
        <span className="font-serif text-2xl text-champagne/60 -mt-5">:</span>
        <CountdownUnit value={timeLeft.hours} label="Hours" />
        <span className="font-serif text-2xl text-champagne/60 -mt-5">:</span>
        <CountdownUnit value={timeLeft.minutes} label="Minutes" />
      </div>

      {/* Demo Date Caption */}
      <div className="relative z-10 mt-5 pt-3.5 border-t border-platinum/10 flex items-center justify-between text-[11px] text-platinum/70">
        <span>Sample Election Cycle</span>
        <span className="text-champagne/90 font-medium">
          {new Date(targetMs).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>
    </motion.section>
  );
}
