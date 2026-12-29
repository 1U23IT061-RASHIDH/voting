import React from "react";
import { motion } from "framer-motion";
import UniversityScene from "./UniversityScene";
import LeftHeroPanel from "./LeftHeroPanel";
import ElectionCountdown from "./ElectionCountdown";
import UniversityServices from "./UniversityServices";

export default function HeroSection() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-obsidian">
      {/* Center 3D University Hero Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none lg:pointer-events-auto">
        <UniversityScene />
      </div>

      {/* Foreground Content Layer */}
      <main className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-12 flex flex-col justify-between min-h-screen">
        {/* Top / Main Hero Row: Left Sidebar + Center Space + Upper-Right Countdown */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-8 pt-2 sm:pt-4">
          {/* Left Sidebar Hero Panel */}
          <div className="w-full lg:w-auto flex justify-center lg:justify-start">
            <LeftHeroPanel />
          </div>

          {/* Center spacer on desktop so the 3D University building commands the center stage */}
          <div className="hidden lg:flex flex-1 min-h-[420px] items-end justify-center pb-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="px-4 py-1.5 rounded-full bg-obsidian/55 backdrop-blur-md border border-champagne/25 text-[10px] uppercase tracking-[0.28em] text-champagne/85"
            >
              Interactive 3D Campus · Move Cursor to Explore
            </motion.div>
          </div>

          {/* Upper-Right Upcoming Election Card */}
          <div className="w-full lg:w-auto flex justify-center lg:justify-end">
            <ElectionCountdown />
          </div>
        </div>

        {/* Bottom University Services Panel */}
        <div className="mt-10 sm:mt-14 lg:mt-16">
          <UniversityServices />
        </div>

        {/* Subtle Demo Footer Disclaimer */}
        <footer className="mt-6 text-center text-[11px] text-platinum/50 tracking-wide">
          CAMPUSVOTE · Interactive Frontend Demo Portal · Sample election dates &amp; local browser storage only.
        </footer>
      </main>
    </div>
  );
}
