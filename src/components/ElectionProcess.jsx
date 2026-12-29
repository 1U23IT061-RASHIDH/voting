import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Vote, Landmark, ArrowRight, Info } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function ElectionProcess() {
  const navigate = useNavigate();
  const { electionSchedule, resultsPublished, getResultsSummary, isAdmin } =
    useAuth();
  const [notice, setNotice] = useState(null); // { step: "02"|"03", text: string }

  const summary = getResultsSummary();

  const votingStarted = useMemo(() => {
    if (summary.totalVotes > 0) return true;
    if (electionSchedule?.isPublished) {
      const votingStage = electionSchedule.stages.find((s) => s.id === "stage-6");
      if (votingStage?.dateTime) {
        return new Date(votingStage.dateTime).getTime() <= Date.now();
      }
    }
    return false;
  }, [summary.totalVotes, electionSchedule]);

  const handleAction = (stepNumber) => {
    setNotice(null);
    if (stepNumber === "01") {
      navigate("/candidates");
      return;
    }
    if (stepNumber === "02") {
      if (!votingStarted) {
        setNotice({
          step: "02",
          text: "Voting will open soon.",
        });
        return;
      }
      navigate("/vote");
      return;
    }
    if (stepNumber === "03") {
      if (!resultsPublished) {
        setNotice({
          step: "03",
          text: "Official results will be announced soon.",
        });
        return;
      }
      if (isAdmin) {
        navigate("/results");
      } else {
        const el = document.getElementById("results-preview-heading");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  const steps = [
    {
      number: "01",
      title: "Discover Candidates",
      description:
        "Explore officially approved student candidates, their profiles, departments, leadership goals and manifestos.",
      icon: Compass,
      cta: "EXPLORE CANDIDATES",
    },
    {
      number: "02",
      title: "Cast Your Vote",
      description:
        "Login using your registered student account and securely cast your vote for your preferred approved candidate.",
      icon: Vote,
      cta: "GO TO VOTING",
    },
    {
      number: "03",
      title: "Follow Election Results",
      description:
        "Stay updated with official election announcements and view the final results after the admin publishes them.",
      icon: Landmark,
      cta: "VIEW RESULTS",
    },
  ];

  return (
    <section
      aria-labelledby="process-heading"
      className="relative bg-[#080D19] text-[#F4EFE5] py-24 sm:py-32 px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(17,28,48,0.85),transparent_58%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#C8A96B]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C8A96B] font-semibold">
              The Electoral Journey
            </span>
          </div>
          <h2
            id="process-heading"
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F4EFE5] leading-[1.05]"
          >
            Three Steps to Participation
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const stepNotice = notice?.step === step.number ? notice.text : null;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="rounded-lg bg-gradient-to-b from-[#111C30]/85 to-[#080D19] border border-[#F4EFE5]/12 hover:border-[#C8A96B]/60 p-7 sm:p-9 flex flex-col justify-between group transition-colors shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-editorial italic text-4xl text-[#C8A96B]/90">
                      {step.number}
                    </span>
                    <div className="w-11 h-11 rounded-md bg-[#080D19]/75 border border-[#C8A96B]/30 flex items-center justify-center text-[#C8A96B] group-hover:bg-[#C8A96B]/15 transition-colors">
                      <Icon className="w-5 h-5 stroke-[1.6]" />
                    </div>
                  </div>

                  <h3 className="mt-8 font-editorial text-2xl sm:text-3xl font-medium text-[#F4EFE5] group-hover:text-[#C8A96B] transition-colors">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A7AFBE]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#F4EFE5]/10 space-y-3">
                  <button
                    type="button"
                    onClick={() => handleAction(step.number)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B] hover:text-[#F4EFE5] transition-colors"
                  >
                    <span>{step.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <AnimatePresence>
                    {stepNotice && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-xs text-[#F4EFE5]/90 bg-[#080D19]/80 border border-[#C8A96B]/35 rounded-md px-3 py-2"
                      >
                        <Info className="w-3.5 h-3.5 text-[#C8A96B] shrink-0" />
                        <span>{stepNotice}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
