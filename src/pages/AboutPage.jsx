import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Landmark,
  Sparkles,
  Compass,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const JOURNEY_METADATA = [
  {
    title: "Nomination Registration Opens",
    description:
      "The student council nomination portal opens for eligible scholars across all departments.",
  },
  {
    title: "Nomination Registration Closes",
    description:
      "Final deadline for submitting candidacy profiles, portraits, and leadership manifestos.",
  },
  {
    title: "Candidate Announcement",
    description:
      "Officially verified and approved nominees are unveiled to the university community.",
  },
  {
    title: "Campaign Begins",
    description:
      "Candidates share their vision through debates, town halls, and approved campus outreach.",
  },
  {
    title: "Campaign Ends",
    description:
      "All official campaigning concludes ahead of the quiet reflection period before polls open.",
  },
  {
    title: "Voting Day",
    description:
      "Registered students cast their single secret ballot for the next Student Council.",
  },
  {
    title: "Election Results Announcement",
    description:
      "Official certification and announcement of the newly elected university student leaders.",
  },
];

function computeCountdown(dateTime) {
  const targetMs = new Date(dateTime).getTime();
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

export default function AboutPage() {
  const navigate = useNavigate();
  const { electionSchedule } = useAuth();

  const isPublished = useMemo(() => {
    if (!electionSchedule?.isPublished) return false;
    return electionSchedule.stages.some((s) => Boolean(s.dateTime));
  }, [electionSchedule]);

  const milestones = useMemo(() => {
    const rawStages = electionSchedule?.stages || [];
    const now = Date.now();
    const parsedTimes = JOURNEY_METADATA.map((_, idx) => {
      const dt = rawStages[idx]?.dateTime;
      return dt ? new Date(dt).getTime() : null;
    });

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

    return JOURNEY_METADATA.map((meta, idx) => {
      const dt = rawStages[idx]?.dateTime || "";
      const t = parsedTimes[idx];
      let status = "tba";
      if (t !== null && !Number.isNaN(t)) {
        if (idx === currentIdx) status = "current";
        else if (idx === upcomingIdx) status = "upcoming";
        else if (t < now) status = "completed";
        else status = "scheduled";
      }
      return {
        step: String(idx + 1).padStart(2, "0"),
        title: meta.title,
        description: meta.description,
        dateTime: dt,
        status,
      };
    });
  }, [electionSchedule]);

  const nextUpcoming = useMemo(
    () => milestones.find((m) => m.status === "upcoming" && m.dateTime) || null,
    [milestones]
  );

  const [countdown, setCountdown] = useState(() =>
    nextUpcoming ? computeCountdown(nextUpcoming.dateTime) : null
  );

  useEffect(() => {
    if (!nextUpcoming) {
      setCountdown(null);
      return;
    }
    setCountdown(computeCountdown(nextUpcoming.dateTime));
    const timer = setInterval(() => {
      setCountdown(computeCountdown(nextUpcoming.dateTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [nextUpcoming]);

  return (
    <div className="min-h-screen bg-obsidian pt-28 pb-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(23,43,80,0.45),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-[980px] space-y-12">
        {/* EXISTING ABOUT CAMPUSVOTE PANEL (Preserved Untouched) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-3xl p-8 sm:p-10"
        >
          <span className="text-[11px] uppercase tracking-[0.26em] text-champagne font-semibold">
            About The Portal
          </span>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            CAMPUSVOTE
          </h1>
          <p className="mt-4 text-base text-platinum/80 leading-relaxed">
            CAMPUSVOTE is a cinematic university election portal designed to pair classical academic heritage with modern interactive web technology.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="glass-service-card rounded-2xl p-5">
              <Landmark className="w-6 h-6 text-champagne mb-3" />
              <h2 className="font-serif text-xl font-semibold text-ivory">Architectural Vision</h2>
              <p className="mt-1.5 text-xs text-platinum/70 leading-relaxed">
                Built around a real-time Three.js &amp; React Three Fiber classical university courtyard bathed in golden twilight.
              </p>
            </div>
            <div className="glass-service-card rounded-2xl p-5">
              <Sparkles className="w-6 h-6 text-champagne mb-3" />
              <h2 className="font-serif text-xl font-semibold text-ivory">Luxury Glassmorphism</h2>
              <p className="mt-1.5 text-xs text-platinum/70 leading-relaxed">
                Crafted with Obsidian Black, Royal Sapphire, Champagne Gold, Pearl Ivory, and Platinum Silver tokens.
              </p>
            </div>
            <div className="glass-service-card rounded-2xl p-5">
              <Compass className="w-6 h-6 text-champagne mb-3" />
              <h2 className="font-serif text-xl font-semibold text-ivory">Frontend Demo Scope</h2>
              <p className="mt-1.5 text-xs text-platinum/70 leading-relaxed">
                All ballots, profiles, countdowns, and tallies operate purely in the browser via LocalStorage for demonstration.
              </p>
            </div>
          </div>
        </motion.div>

        {/* NEW PREMIUM SECTION: THE ELECTION JOURNEY */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          aria-labelledby="about-journey-heading"
          className="glass-panel rounded-3xl p-8 sm:p-10 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-champagne/65 to-transparent"
          />

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-platinum/12">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="h-px w-6 bg-champagne" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-champagne font-semibold">
                  THE ELECTION JOURNEY
                </span>
              </div>
              <h2
                id="about-journey-heading"
                className="font-serif text-3xl sm:text-5xl font-semibold text-ivory leading-tight"
              >
                A Timeline of Leadership.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-platinum/75 max-w-xl leading-relaxed">
                Every important milestone leading to the next chapter of student leadership.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/election")}
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-champagne/45 bg-champagne/10 hover:bg-champagne hover:text-obsidian text-xs font-semibold uppercase tracking-[0.16em] text-champagne transition-colors shrink-0"
            >
              <span>View Full Election Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {!isPublished ? (
            /* Unpublished State */
            <div className="rounded-2xl bg-obsidian/55 border border-champagne/25 px-6 py-12 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-champagne/12 border border-champagne/40 flex items-center justify-center text-champagne mb-4">
                <Calendar className="w-5 h-5" />
              </div>
              <p className="font-serif italic text-2xl sm:text-3xl text-ivory">
                Official Election Schedule Coming Soon
              </p>
              <p className="mt-2.5 text-xs uppercase tracking-[0.2em] text-platinum/60">
                Dates will appear here automatically once published by Admin
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Countdown to Next Upcoming Event */}
              {nextUpcoming && countdown && (
                <div className="glass-card-gold rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-champagne font-semibold">
                      <Clock className="w-3.5 h-3.5" />
                      Countdown to Next Event
                    </span>
                    <h3 className="mt-1 font-serif text-2xl text-ivory">
                      {nextUpcoming.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-4 gap-2.5 shrink-0">
                    {[
                      { val: countdown.days, label: "Days" },
                      { val: countdown.hours, label: "Hrs" },
                      { val: countdown.minutes, label: "Min" },
                      { val: countdown.seconds, label: "Sec" },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="w-14 sm:w-16 py-2.5 rounded-xl bg-obsidian/70 border border-champagne/30 text-center"
                      >
                        <span className="font-serif text-xl sm:text-2xl text-ivory tabular-nums block leading-none">
                          {unit.val}
                        </span>
                        <span className="text-[9px] uppercase tracking-[0.16em] text-champagne mt-1 block">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Elegant Vertical Timeline */}
              <div className="relative pl-8 sm:pl-12">
                {/* Thin Gold Connecting Line */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originY: 0 }}
                  aria-hidden="true"
                  className="absolute left-[13px] sm:left-[17px] top-3 bottom-3 w-px bg-gradient-to-b from-champagne/20 via-champagne/75 to-champagne/20"
                />

                <div className="space-y-5">
                  {milestones.map((item, idx) => {
                    const isCompleted = item.status === "completed";
                    const isCurrent = item.status === "current";
                    const isUpcoming = item.status === "upcoming";

                    return (
                      <motion.div
                        key={item.step}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: idx * 0.05 }}
                        className="relative"
                      >
                        {/* Numbered / Status Indicator */}
                        <div
                          className={`absolute -left-8 sm:-left-12 top-5 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border text-[11px] font-mono font-semibold transition-all ${
                            isCompleted
                              ? "bg-champagne border-champagne text-obsidian"
                              : isCurrent
                              ? "bg-obsidian border-2 border-champagne text-champagne shadow-[0_0_22px_rgba(217,188,131,0.5)]"
                              : isUpcoming
                              ? "bg-sapphire/70 border border-champagne/65 text-champagne"
                              : "bg-obsidian/90 border border-platinum/25 text-platinum/70"
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            item.step
                          )}
                        </div>

                        {/* Milestone Card */}
                        <div
                          className={`rounded-2xl p-5 sm:p-6 border transition-all duration-300 hover:border-champagne/55 ${
                            isCurrent
                              ? "bg-sapphire/40 border-champagne shadow-[0_0_32px_rgba(217,188,131,0.16)]"
                              : isUpcoming
                              ? "bg-obsidian/65 border-champagne/40"
                              : "bg-obsidian/45 border-platinum/12"
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ivory">
                                {item.title}
                              </h3>
                              {isCompleted && (
                                <span className="px-2.5 py-0.5 rounded-full bg-champagne/18 border border-champagne/40 text-[10px] uppercase tracking-[0.14em] text-champagne font-semibold">
                                  Completed
                                </span>
                              )}
                              {isCurrent && (
                                <span className="px-2.5 py-0.5 rounded-full bg-champagne text-obsidian text-[10px] uppercase tracking-[0.14em] font-semibold">
                                  Current Stage
                                </span>
                              )}
                              {isUpcoming && (
                                <span className="px-2.5 py-0.5 rounded-full bg-sapphire/65 border border-champagne/45 text-[10px] uppercase tracking-[0.14em] text-champagne font-semibold">
                                  Upcoming
                                </span>
                              )}
                            </div>

                            <span className="font-mono text-xs text-champagne shrink-0">
                              {item.dateTime
                                ? new Date(item.dateTime).toLocaleString(undefined, {
                                    dateStyle: "medium",
                                    timeStyle: "short",
                                  })
                                : "Date TBA"}
                            </span>
                          </div>

                          <p className="mt-2 text-xs sm:text-sm text-platinum/72 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </motion.section>
      </div>
    </div>
  );
}
