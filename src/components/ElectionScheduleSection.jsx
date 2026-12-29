import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function computeStageStatuses(stages) {
  const now = Date.now();
  const parsedTimes = stages.map((s) =>
    s.dateTime ? new Date(s.dateTime).getTime() : null
  );

  // Find current stage (latest stage whose time <= now) and upcoming stage (first stage whose time > now)
  let currentIdx = -1;
  let upcomingIdx = -1;

  for (let i = 0; i < parsedTimes.length; i++) {
    const t = parsedTimes[i];
    if (t === null || Number.isNaN(t)) continue;
    if (t <= now) {
      currentIdx = i;
    } else if (upcomingIdx === -1) {
      upcomingIdx = i;
    }
  }

  return stages.map((stage, idx) => {
    const t = parsedTimes[idx];
    if (t === null || Number.isNaN(t)) {
      return { ...stage, status: "tba" };
    }
    if (idx === currentIdx) {
      return { ...stage, status: "current" };
    }
    if (idx === upcomingIdx) {
      return { ...stage, status: "upcoming" };
    }
    if (t < now) {
      return { ...stage, status: "completed" };
    }
    return { ...stage, status: "scheduled" };
  });
}

export default function ElectionScheduleSection() {
  const { electionSchedule } = useAuth();

  const hasPublishedDates = useMemo(() => {
    if (!electionSchedule?.isPublished) return false;
    return electionSchedule.stages.some((s) => Boolean(s.dateTime));
  }, [electionSchedule]);

  const stagesWithStatus = useMemo(
    () => computeStageStatuses(electionSchedule?.stages || []),
    [electionSchedule]
  );

  const currentStage = stagesWithStatus.find((s) => s.status === "current");
  const upcomingStage = stagesWithStatus.find((s) => s.status === "upcoming");

  return (
    <section
      id="election-schedule"
      aria-labelledby="election-schedule-heading"
      className="relative bg-[#080D19] text-[#F4EFE5] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#C8A96B]/20 overflow-hidden"
    >
      {/* Subtle Midnight Navy radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(17,28,48,0.85)_0%,#080D19_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-14 border-b border-[#C8A96B]/20"
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C8A96B]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C8A96B] font-semibold">
                About Election · Official Calendar
              </span>
            </div>
            <h2
              id="election-schedule-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F4EFE5]"
            >
              Election Schedule
            </h2>
          </div>

          {hasPublishedDates && (currentStage || upcomingStage) && (
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-[#111C30]/85 border border-[#C8A96B]/40 text-xs">
              <Sparkles className="w-4 h-4 text-[#C8A96B] shrink-0" />
              <span className="text-[#A7AFBE]">
                {currentStage ? "Current Stage:" : "Next Stage:"}{" "}
                <strong className="text-[#C8A96B]">
                  {(currentStage || upcomingStage).title}
                </strong>
              </span>
            </div>
          )}
        </motion.div>

        {/* Unpublished / Unconfigured State */}
        {!hasPublishedDates ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-lg bg-gradient-to-b from-[#111C30]/80 to-[#080D19] border border-[#C8A96B]/30 px-8 py-14 text-center"
          >
            <div className="w-12 h-12 mx-auto rounded-full bg-[#C8A96B]/12 border border-[#C8A96B]/40 flex items-center justify-center text-[#C8A96B] mb-5">
              <Calendar className="w-5 h-5" />
            </div>
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#F4EFE5]">
              Schedule will be announced soon
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[#A7AFBE]">
              Official dates and times will be published by the Electoral Commission
            </p>
          </motion.div>
        ) : (
          /* Luxury Vertical Timeline */
          <div className="relative pl-6 sm:pl-10">
            {/* Gold vertical connector line */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              style={{ originY: 0 }}
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-[#C8A96B]/20 via-[#C8A96B]/75 to-[#C8A96B]/20"
            />

            <div className="space-y-6">
              {stagesWithStatus.map((stage, idx) => {
                const isCompleted = stage.status === "completed";
                const isCurrent = stage.status === "current";
                const isUpcoming = stage.status === "upcoming";

                return (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.05 }}
                    className="relative"
                  >
                    {/* Node Marker */}
                    <div
                      className={`absolute -left-6 sm:-left-10 top-5 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-colors ${
                        isCompleted
                          ? "bg-[#C8A96B] border-[#C8A96B] text-[#080D19]"
                          : isCurrent
                          ? "bg-[#080D19] border-2 border-[#C8A96B] text-[#C8A96B] shadow-[0_0_20px_rgba(200,169,107,0.45)]"
                          : isUpcoming
                          ? "bg-[#111C30] border-2 border-[#C8A96B]/70 text-[#C8A96B]"
                          : "bg-[#080D19] border border-[#F4EFE5]/25 text-[#A7AFBE]"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      ) : isCurrent ? (
                        <span className="w-2 h-2 rounded-full bg-[#C8A96B] animate-pulse" />
                      ) : (
                        <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      )}
                    </div>

                    {/* Stage Card */}
                    <div
                      className={`rounded-md p-5 sm:p-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                        isCurrent
                          ? "bg-[#111C30] border-[#C8A96B] shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                          : isUpcoming
                          ? "bg-[#111C30]/85 border-[#C8A96B]/55"
                          : isCompleted
                          ? "bg-[#111C30]/45 border-[#C8A96B]/20"
                          : "bg-[#111C30]/40 border-[#F4EFE5]/10"
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-editorial italic text-2xl sm:text-3xl text-[#C8A96B] shrink-0">
                          {stage.step}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-editorial text-2xl text-[#F4EFE5]">
                              {stage.title}
                            </h3>
                            {isCompleted && (
                              <span className="px-2.5 py-0.5 rounded-sm bg-[#C8A96B]/15 border border-[#C8A96B]/40 text-[10px] uppercase tracking-[0.16em] text-[#C8A96B] font-semibold">
                                Completed
                              </span>
                            )}
                            {isCurrent && (
                              <span className="px-2.5 py-0.5 rounded-sm bg-[#C8A96B] text-[#080D19] text-[10px] uppercase tracking-[0.16em] font-semibold">
                                Current Stage
                              </span>
                            )}
                            {isUpcoming && (
                              <span className="px-2.5 py-0.5 rounded-sm bg-sapphire/70 border border-[#C8A96B]/50 text-[10px] uppercase tracking-[0.16em] text-[#C8A96B] font-semibold">
                                Upcoming
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="sm:text-right font-mono text-xs sm:text-sm text-[#C8A96B] shrink-0">
                        {stage.dateTime ? (
                          <span>
                            {new Date(stage.dateTime).toLocaleString(undefined, {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </span>
                        ) : (
                          <span className="text-[#A7AFBE] italic font-sans text-xs">
                            Date TBA
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
