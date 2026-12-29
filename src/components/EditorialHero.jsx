import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const HEADLINE_LINES = [
  ["THE", "FUTURE"],
  ["BEGINS", "WITH"],
  ["YOUR", "VOICE."],
];

export default function EditorialHero() {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  const scrollToPhilosophy = () => {
    const el = document.getElementById("philosophy");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  let wordIndex = 0;

  return (
    <section
      ref={containerRef}
      aria-label="CampusVote Hero"
      className="relative min-h-screen w-full overflow-hidden bg-obsidian flex items-center"
    >
      {/* Full-bleed Architectural Photography with Smooth Zoom & Parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 z-0"
      >
        <motion.img
          src="/images/hero-campus.jpg"
          alt="Grand classical international university campus at golden hour"
          initial={{ scale: 1.09, opacity: 0.7 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-center"
        />
        {/* Editorial Dark/Light Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian/88 via-obsidian/55 to-obsidian/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60"
        />
        {/* Subtle Golden Architectural Highlight */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_32%,rgba(217,188,131,0.16),transparent_55%)]"
        />
      </motion.div>

      {/* Editorial Typography & Hierarchy */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14 pt-32 pb-24"
      >
        <div className="max-w-3xl">
          {/* Small Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 mb-7"
          >
            <span className="h-px w-8 bg-champagne" />
            <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.32em] text-champagne">
              CAMPUS ELECTION 2026
            </span>
          </motion.div>

          {/* Word-by-word Main Heading */}
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-[88px] font-medium leading-[0.98] tracking-[-0.015em] text-ivory">
            {HEADLINE_LINES.map((line, lineIdx) => (
              <span key={lineIdx} className="block overflow-hidden pb-1">
                {line.map((word) => {
                  const currentIdx = wordIndex++;
                  const isVoice = word === "VOICE.";
                  return (
                    <motion.span
                      key={`${lineIdx}-${word}`}
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: 0.25 + currentIdx * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block mr-3 sm:mr-5 ${
                        isVoice ? "text-champagne italic font-normal" : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-platinum/85 font-light"
          >
            A new generation of student leadership begins with one meaningful choice. Discover your candidates and shape your campus future.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              onClick={() => navigate("/election")}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-champagne text-obsidian text-xs font-semibold uppercase tracking-[0.22em] shadow-[0_14px_34px_rgba(217,188,131,0.28)] hover:bg-[#e4ca96] transition-colors"
            >
              <span>EXPLORE ELECTION</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              onClick={scrollToPhilosophy}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border border-platinum/30 bg-obsidian/40 backdrop-blur-md text-ivory text-xs font-medium uppercase tracking-[0.22em] hover:border-champagne/60 hover:text-champagne transition-colors"
            >
              DISCOVER MORE
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Minimal Scroll Indicator */}
      <motion.button
        type="button"
        onClick={scrollToPhilosophy}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        aria-label="Scroll to philosophy section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-platinum/70 hover:text-champagne transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4 text-champagne" />
        </motion.div>
      </motion.button>
    </section>
  );
}
