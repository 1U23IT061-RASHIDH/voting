import React from "react";
import { motion } from "framer-motion";
import EditorialHero from "../components/EditorialHero";
import PhilosophySection from "../components/PhilosophySection";
import ElectionSpotlight from "../components/ElectionSpotlight";
import ElectionScheduleSection from "../components/ElectionScheduleSection";
import CandidatePreview from "../components/CandidatePreview";
import ElectionProcess from "../components/ElectionProcess";
import ResultsPreview from "../components/ResultsPreview";
import UniversityFooter from "../components/UniversityFooter";

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="w-full overflow-x-hidden"
    >
      <EditorialHero />
      <PhilosophySection />
      <ElectionSpotlight />
      <ElectionScheduleSection />
      <CandidatePreview />
      <ElectionProcess />
      <ResultsPreview />
      <UniversityFooter />
    </motion.main>
  );
}
