import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Crown,
  Award,
  ScrollText,
  Feather,
  Landmark,
  Sparkles,
  Trophy,
  ArrowRight,
  ChevronDown,
  Clock,
  CheckCircle2,
  XCircle,
  Calendar,
  Settings2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import NominationModal from "../components/NominationModal";

const COUNCIL_POSITIONS = [
  {
    roman: "I",
    title: "President",
    icon: Crown,
    description:
      "Presides over the Student Council Executive Board and represents the entire student body before the University Senate.",
    responsibilities: [
      "Chairs weekly Student Council executive sessions and general assemblies.",
      "Represents student interests in academic senate and trustee briefings.",
      "Coordinates inter-council policy initiatives and annual campus priorities.",
    ],
  },
  {
    roman: "II",
    title: "Vice President",
    icon: Award,
    description:
      "Champions academic policy, scholarly research access, and cross-departmental student welfare initiatives.",
    responsibilities: [
      "Leads academic affairs committees and library/commons accessibility drives.",
      "Acts as Deputy Chair of the Student Council and presides in the President's absence.",
      "Oversees student mentorship, wellness fellowships, and faculty liaison boards.",
    ],
  },
  {
    roman: "III",
    title: "General Secretary",
    icon: ScrollText,
    description:
      "Directs official council proceedings, institutional communications, and student assembly resolutions.",
    responsibilities: [
      "Maintains official council minutes, charters, and policy archives.",
      "Issues campus-wide student assembly notices and governance updates.",
      "Coordinates constitutional compliance across all standing committees.",
    ],
  },
  {
    roman: "IV",
    title: "Joint Secretary",
    icon: Feather,
    description:
      "Coordinates inter-club governance, committee documentation, and campus-wide student outreach.",
    responsibilities: [
      "Supports the General Secretary with committee scheduling and record-keeping.",
      "Manages charter renewals and onboarding for student societies.",
      "Facilitates inter-departmental student town halls and feedback loops.",
    ],
  },
  {
    roman: "V",
    title: "Treasurer",
    icon: Landmark,
    description:
      "Stewards the Student Activities Endowment, society grants, and transparent financial reporting.",
    responsibilities: [
      "Prepares the annual Student Council budget and club allocation tiers.",
      "Audits event reimbursements and publishes quarterly financial statements.",
      "Advises student organizations on grant applications and fiscal stewardship.",
    ],
  },
  {
    roman: "VI",
    title: "Cultural Secretary",
    icon: Sparkles,
    description:
      "Curates annual arts festivals, heritage showcases, and creative societies across campus.",
    responsibilities: [
      "Directs flagship cultural festivals, concerts, and performing arts showcases.",
      "Coordinates rehearsal spaces and equipment grants for arts & music clubs.",
      "Promotes inclusive cultural heritage weeks across residential halls.",
    ],
  },
  {
    roman: "VII",
    title: "Sports Secretary",
    icon: Trophy,
    description:
      "Leads intramural athletics, inter-university tournaments, and campus recreational facilities.",
    responsibilities: [
      "Organizes annual intramural leagues and inter-collegiate athletic meets.",
      "Advocates for fitness center hours, field maintenance, and sports gear.",
      "Supports varsity and club-level student athletes with travel logistics.",
    ],
  },
];

const CAMPAIGN_RULES = [
  {
    num: "01",
    title: "Academic Integrity & Respect",
    text: "All campaign statements must uphold university honor standards, focusing on constructive policy proposals rather than personal attacks.",
  },
  {
    num: "02",
    title: "Approved Manifesto Publication",
    text: "Only official manifestos verified by the Electoral Commission may be distributed during the designated campaign window.",
  },
  {
    num: "03",
    title: "Equitable Campus Outreach",
    text: "Digital and physical campaigning must conclude strictly at the close of the campaign window prior to Voting Day.",
  },
];

function computeCountdown(targetIso) {
  const targetMs = new Date(targetIso).getTime();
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

export default function ElectionPage() {
  const navigate = useNavigate();
  const { user, isStudent, isAdmin, nominations, electionDates } = useAuth();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState("President");
  const [expandedCard, setExpandedCard] = useState(null);
  const [openAccordion, setOpenAccordion] = useState("President");

  // Parallax for hero image
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  // Find next upcoming milestone for Campaign Experience countdown
  const nextEvent = useMemo(() => {
    const now = Date.now();
    const upcoming = electionDates.find(
      (ev) => new Date(ev.date).getTime() > now
    );
    return upcoming || electionDates[electionDates.length - 1];
  }, [electionDates]);

  const [countdown, setCountdown] = useState(() =>
    computeCountdown(nextEvent?.date || Date.now())
  );

  useEffect(() => {
    const timer = setInterval(() => {
      if (nextEvent?.date) {
        setCountdown(computeCountdown(nextEvent.date));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [nextEvent]);

  const myNominations =
    isStudent && user
      ? nominations.filter(
          (n) => n.studentId.toUpperCase() === user.id.toUpperCase()
        )
      : [];

  const openNominationFor = (posTitle) => {
    setSelectedPosition(posTitle);
    setModalOpen(true);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#080D19] text-[#F4EFE5] overflow-x-hidden">
      {/* 1. CINEMATIC HERO */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center pt-32 pb-24 px-6 sm:px-10 lg:px-16 overflow-hidden border-b border-[#C8A96B]/20"
      >
        <motion.div style={{ y: heroImgY }} className="absolute inset-0 z-0">
          <motion.img
            src="/images/hero-campus.jpg"
            alt="University architecture at golden hour"
            initial={{ scale: 1.08, opacity: 0.65 }}
            animate={{ scale: 1.0, opacity: 0.85 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080D19]/95 via-[#080D19]/75 to-[#111C30]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-[#080D19]/65" />
        </motion.div>

        {/* Subtle Animated Gold Lighting */}
        <motion.div
          animate={{ opacity: [0.3, 0.58, 0.3], scale: [1, 1.06, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(200,169,107,0.18)_0%,transparent_70%)] blur-3xl z-0"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-3 mb-7">
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: 44 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="h-px bg-[#C8A96B]"
              />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#C8A96B] font-medium">
                The Presidential Election · 2026
              </span>
            </div>

            <h1 className="font-editorial text-5xl sm:text-7xl lg:text-[90px] font-medium leading-[0.97] tracking-[-0.015em] text-[#F4EFE5]">
              A NEW ERA OF
              <span className="block italic font-normal text-[#C8A96B] mt-1">
                STUDENT LEADERSHIP.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-[#A7AFBE] font-light">
              Where enduring academic heritage meets purposeful governance. Explore the seven offices of the Student Council, understand their constitutional mandate, and step forward to lead.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                onClick={() => scrollToSection("leadership-collection")}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-md bg-[#C8A96B] hover:bg-[#d6b97e] text-[#080D19] text-xs font-semibold uppercase tracking-[0.22em] transition-colors shadow-[0_14px_34px_rgba(200,169,107,0.22)]"
              >
                <span>Explore Positions</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToSection("election-journey")}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-md border border-[#C8A96B]/45 bg-[#111C30]/55 hover:border-[#C8A96B] text-[#F4EFE5] text-xs font-medium uppercase tracking-[0.22em] transition-colors"
              >
                Election Journey
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STUDENT'S SUBMITTED NOMINATIONS STATUS BAR */}
      {myNominations.length > 0 && (
        <section className="bg-[#111C30]/85 border-b border-[#C8A96B]/25 py-8 px-6 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-[1280px]">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#C8A96B] font-semibold mb-4">
              Your Submitted Nominations
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myNominations.map((nom) => (
                <div
                  key={nom.id}
                  className="bg-[#080D19]/80 border border-[#C8A96B]/30 rounded-md p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={nom.portrait}
                      alt={nom.fullName}
                      className="w-12 h-14 rounded-sm object-cover object-top border border-[#C8A96B]/40"
                    />
                    <div>
                      <p className="font-editorial text-xl text-[#F4EFE5]">{nom.position}</p>
                      <p className="text-xs text-[#A7AFBE]">
                        Submitted {new Date(nom.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] uppercase tracking-[0.18em] font-semibold border ${
                      nom.status === "Approved"
                        ? "bg-emerald-950/60 border-emerald-400/40 text-emerald-300"
                        : nom.status === "Rejected"
                        ? "bg-red-950/60 border-red-400/40 text-red-300"
                        : "bg-[#C8A96B]/15 border-[#C8A96B]/45 text-[#C8A96B]"
                    }`}
                  >
                    {nom.status === "Approved" && <CheckCircle2 className="w-3 h-3" />}
                    {nom.status === "Rejected" && <XCircle className="w-3 h-3" />}
                    {nom.status === "Pending" && <Clock className="w-3 h-3" />}
                    {nom.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. THE LEADERSHIP COLLECTION */}
      <section
        id="leadership-collection"
        className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#080D19]"
      >
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-14 border-b border-[#C8A96B]/20"
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C8A96B] font-medium">
                The Leadership Collection
              </span>
              <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F4EFE5]">
                Seven Council Offices
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#A7AFBE] leading-relaxed">
              Inspect each executive role, expand its core responsibilities, and apply directly when you are ready to stand for election.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COUNCIL_POSITIONS.map((pos, idx) => {
              const Icon = pos.icon;
              const isExpanded = expandedCard === pos.title;
              return (
                <motion.article
                  key={pos.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  className={`group rounded-md bg-gradient-to-b from-[#111C30]/85 to-[#080D19] border border-[#F4EFE5]/12 hover:border-[#C8A96B]/75 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    idx === 0 ? "md:col-span-2 lg:col-span-1 border-[#C8A96B]/30" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <span className="font-editorial text-5xl italic text-[#C8A96B]/90 leading-none">
                        {pos.roman}
                      </span>
                      <div className="w-10 h-10 rounded-md border border-[#C8A96B]/30 bg-[#080D19]/75 flex items-center justify-center text-[#C8A96B] group-hover:bg-[#C8A96B]/15 transition-colors">
                        <Icon className="w-4 h-4 stroke-[1.6]" />
                      </div>
                    </div>

                    <h3 className="mt-7 font-editorial text-2xl sm:text-3xl font-medium text-[#F4EFE5] group-hover:text-[#C8A96B] transition-colors">
                      {pos.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#A7AFBE] leading-relaxed">
                      {pos.description}
                    </p>

                    {/* Expandable Responsibilities */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCard(isExpanded ? null : pos.title)
                      }
                      className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F4EFE5]/70 hover:text-[#C8A96B] transition-colors"
                    >
                      <span>{isExpanded ? "Hide Responsibilities" : "View Responsibilities"}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden mt-3 space-y-2 border-l border-[#C8A96B]/40 pl-3.5 text-xs text-[#A7AFBE]"
                        >
                          {pos.responsibilities.map((r, rIdx) => (
                            <li key={rIdx}>{r}</li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#F4EFE5]/10">
                    <button
                      type="button"
                      onClick={() => openNominationFor(pos.title)}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B] group-hover:text-[#F4EFE5] transition-colors"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. UNDERSTAND THE RESPONSIBILITY (Editorial Split + Accordions) */}
      <section className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#111C30] border-y border-[#C8A96B]/20">
        <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C8A96B] font-medium">
              Constitutional Mandate
            </span>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-medium text-[#F4EFE5] leading-[1.06]">
              Understand the Responsibility
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A7AFBE] leading-relaxed">
              Serving on the Student Council is a commitment to institutional stewardship, fiscal transparency, and daily advocacy for your peers.
            </p>

            <div className="mt-8 rounded-md overflow-hidden border border-[#C8A96B]/25 aspect-[4/3] group">
              <img
                src="/images/philosophy-quad.jpg"
                alt="Historic university cloister"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Expandable Panels */}
          <div className="lg:col-span-7 divide-y divide-[#F4EFE5]/12 border-y border-[#F4EFE5]/12">
            {COUNCIL_POSITIONS.map((pos) => {
              const isOpen = openAccordion === pos.title;
              return (
                <div key={pos.title} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? null : pos.title)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-editorial italic text-xl text-[#C8A96B]">
                        {pos.roman}
                      </span>
                      <span className="font-editorial text-2xl sm:text-3xl text-[#F4EFE5] group-hover:text-[#C8A96B] transition-colors">
                        {pos.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C8A96B] transition-transform duration-300 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pl-8 sm:pl-10 space-y-3">
                          <p className="text-sm text-[#F4EFE5]/80 leading-relaxed">
                            {pos.description}
                          </p>
                          <ul className="space-y-2 text-xs sm:text-sm text-[#A7AFBE]">
                            {pos.responsibilities.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B] mt-2 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. THE ELECTION JOURNEY (Horizontal Animated Timeline) */}
      <section
        id="election-journey"
        className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#080D19]"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#C8A96B]/20">
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C8A96B] font-medium">
                Electoral Calendar
              </span>
              <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-medium text-[#F4EFE5]">
                The Election Journey
              </h2>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate("/admin")}
                className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#C8A96B]/50 text-xs uppercase tracking-[0.16em] text-[#C8A96B] hover:bg-[#C8A96B]/10 transition-colors"
              >
                <Settings2 className="w-3.5 h-3.5" />
                Configure Dates in Admin
              </button>
            )}
          </div>

          <div className="overflow-x-auto pb-4">
            <div className="min-w-[920px] grid grid-cols-7 gap-4 relative pt-3">
              {/* Animated Gold Timeline Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
                aria-hidden="true"
                className="absolute top-[22px] left-4 right-4 h-px bg-gradient-to-r from-[#C8A96B]/30 via-[#C8A96B] to-[#C8A96B]/30"
              />

              {electionDates.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.06 }}
                  className="relative z-10 flex flex-col"
                >
                  <div className="w-5 h-5 rounded-full bg-[#080D19] border-2 border-[#C8A96B] mb-5" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C8A96B]">
                    {new Date(item.date).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                    {item.endDate &&
                      ` – ${new Date(item.endDate).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })}`}
                  </span>
                  <h3 className="mt-2 font-editorial text-xl text-[#F4EFE5] leading-snug">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-xs text-[#A7AFBE] leading-relaxed">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CAMPAIGN EXPERIENCE (Countdown + Schedule + Rules) */}
      <section className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#111C30] border-y border-[#C8A96B]/20">
        <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Countdown & Next Event */}
          <div className="lg:col-span-5 bg-[#080D19]/85 border border-[#C8A96B]/35 rounded-md p-7 sm:p-9">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#C8A96B] font-semibold">
              <Calendar className="w-4 h-4" />
              <span>Next Election Milestone</span>
            </div>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl text-[#F4EFE5]">
              {nextEvent?.label}
            </h2>
            <p className="mt-2 text-xs text-[#A7AFBE] leading-relaxed">
              {nextEvent?.detail}
            </p>

            <div className="mt-7 grid grid-cols-4 gap-3">
              {[
                { val: countdown.days, label: "Days" },
                { val: countdown.hours, label: "Hours" },
                { val: countdown.minutes, label: "Mins" },
                { val: countdown.seconds, label: "Secs" },
              ].map((u) => (
                <div
                  key={u.label}
                  className="bg-[#111C30]/80 border border-[#F4EFE5]/10 rounded-md py-4 text-center"
                >
                  <span className="font-editorial text-3xl sm:text-4xl text-[#F4EFE5] tabular-nums block">
                    {u.val}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#C8A96B] mt-1 block">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Campaign Rules & Manifesto Info */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C8A96B] font-medium">
                Campaign Experience
              </span>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#F4EFE5]">
                Charter, Rules &amp; Manifestos
              </h2>
            </div>

            <div className="space-y-4">
              {CAMPAIGN_RULES.map((rule) => (
                <div
                  key={rule.num}
                  className="p-5 rounded-md bg-[#080D19]/60 border border-[#F4EFE5]/10 flex items-start gap-5"
                >
                  <span className="font-editorial italic text-2xl text-[#C8A96B] shrink-0">
                    {rule.num}
                  </span>
                  <div>
                    <h3 className="font-editorial text-xl text-[#F4EFE5]">
                      {rule.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#A7AFBE] leading-relaxed">
                      {rule.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. NOMINATION EXPERIENCE (Launchpad) */}
      <section className="py-20 sm:py-24 px-6 sm:px-10 lg:px-16 bg-[#080D19] border-b border-[#C8A96B]/15">
        <div className="mx-auto max-w-[1280px] bg-gradient-to-r from-[#111C30] via-[#0d1628] to-[#111C30] border border-[#C8A96B]/30 rounded-md p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C8A96B] font-medium">
              Multi-Step Application
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#F4EFE5]">
              Ready to Declare Your Candidacy?
            </h2>
            <p className="mt-2 text-sm text-[#A7AFBE] leading-relaxed">
              Complete our four-step nomination experience: verify your student details, upload your portrait photograph, articulate your manifesto, and review before submission.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openNominationFor("President")}
            className="self-start lg:self-auto inline-flex items-center gap-3 px-8 py-4 rounded-md border border-[#C8A96B] text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#080D19] text-xs font-semibold uppercase tracking-[0.2em] transition-colors shrink-0"
          >
            <span>Begin Application</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 7. FINAL EDITORIAL CTA */}
      <section className="py-28 sm:py-36 px-6 sm:px-10 lg:px-16 bg-[#080D19] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,169,107,0.12)_0%,transparent_60%)]"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto max-w-3xl text-center"
        >
          <span className="text-[11px] uppercase tracking-[0.34em] text-[#C8A96B] font-medium">
            CampusVote · Student Council 2026
          </span>
          <h2 className="mt-4 font-editorial text-5xl sm:text-6xl lg:text-7xl font-medium text-[#F4EFE5] leading-[1.02]">
            YOUR VOICE. YOUR LEGACY.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#A7AFBE] font-light">
            Step forward to represent your peers and shape the next chapter of university life.
          </p>

          <motion.button
            type="button"
            onClick={() => openNominationFor("President")}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 inline-flex items-center gap-3 px-10 py-4 rounded-md bg-[#C8A96B] hover:bg-[#d6b97e] text-[#080D19] text-xs font-semibold uppercase tracking-[0.24em] transition-colors shadow-[0_16px_40px_rgba(200,169,107,0.24)]"
          >
            <span>Submit Nomination</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </section>

      {/* Multi-Step Nomination Modal */}
      <NominationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialPosition={selectedPosition}
        positions={COUNCIL_POSITIONS}
      />
    </main>
  );
}
