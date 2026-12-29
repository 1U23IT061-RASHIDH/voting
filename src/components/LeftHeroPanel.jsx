import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Activity, ArrowRight } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Secure & Transparent Election Process",
    note: "Simulated demo ballot workflow",
  },
  {
    icon: Users,
    title: "Every Student Counts",
    note: "One demo ballot per student session",
  },
  {
    icon: Activity,
    title: "Real-Time Demo Results",
    note: "Instant local tally visualization",
  },
];

const containerVariants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function LeftHeroPanel() {
  const navigate = useNavigate();

  return (
    <motion.aside
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-9 w-full max-w-[430px] relative overflow-hidden"
    >
      {/* Subtle golden top accent line */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-champagne/70 to-transparent"
      />
      {/* Ambient sapphire corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-56 h-56 rounded-full bg-sapphire/50 blur-3xl"
      />

      {/* Brand Eyebrow */}
      <motion.div variants={itemVariants} className="relative z-10">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-px w-6 bg-champagne" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne">
            CAMPUSVOTE
          </span>
        </div>
        <p className="mt-1.5 text-[11px] uppercase tracking-[0.24em] text-platinum/75 font-medium">
          COLLEGE ELECTION PORTAL
        </p>
      </motion.div>

      {/* Main Luxury Headline */}
      <motion.h1
        variants={itemVariants}
        className="relative z-10 mt-6 font-serif text-4xl sm:text-[44px] lg:text-[48px] font-semibold leading-[1.03] tracking-[0.01em] text-ivory"
      >
        <span className="block">YOUR CAMPUS.</span>
        <span className="block text-gold-gradient">YOUR VOICE.</span>
        <span className="block">YOUR FUTURE.</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={itemVariants}
        className="relative z-10 mt-5 text-sm sm:text-[15px] leading-relaxed text-platinum/85 font-light italic border-l-2 border-champagne/45 pl-4"
      >
        &ldquo;Empowering students to choose the leaders who shape our campus.&rdquo;
      </motion.p>

      {/* Primary CTA with Golden Light Sweep */}
      <motion.div variants={itemVariants} className="relative z-10 mt-7">
        <motion.button
          type="button"
          onClick={() => navigate("/vote")}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 360, damping: 22 }}
          className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full gold-shimmer-btn font-semibold text-xs sm:text-[13px] uppercase tracking-[0.2em] transition-all"
        >
          {/* Light sweep */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />
          <span className="relative z-10">GET STARTED</span>
          <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </motion.button>
      </motion.div>

      {/* Divider */}
      <motion.div
        variants={itemVariants}
        className="relative z-10 my-7 h-px bg-gradient-to-r from-champagne/30 via-platinum/15 to-transparent"
      />

      {/* Three Feature Highlights */}
      <motion.ul variants={itemVariants} className="relative z-10 space-y-4">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.li
              key={item.title}
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="flex items-start gap-3.5 group"
            >
              <div className="w-9 h-9 rounded-xl bg-champagne/10 border border-champagne/30 flex items-center justify-center text-champagne shrink-0 group-hover:bg-champagne/20 group-hover:border-champagne/60 transition-colors">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[13px] font-medium text-ivory leading-snug group-hover:text-champagne transition-colors">
                  {item.title}
                </p>
                <p className="text-[11px] text-platinum/55 mt-0.5">{item.note}</p>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </motion.aside>
  );
}
