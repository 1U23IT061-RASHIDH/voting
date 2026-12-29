import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FileText,
  ListChecks,
  Calendar,
  BarChart3,
  LogOut,
  ShieldCheck,
  Search,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  Vote,
  X,
  Shield,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const SIDEBAR_ITEMS = [
  { id: "overview", label: "Dashboard Summary", icon: LayoutDashboard },
  { id: "nominations", label: "Nomination Management", icon: FileText },
  { id: "voting-records", label: "Voting Records", icon: ListChecks },
  { id: "schedule", label: "Election Schedule Manager", icon: Calendar },
];

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const {
    user,
    nominations,
    votingRecords,
    totalVotesSubmitted,
    electionSchedule,
    resultsPublished,
    reviewNomination,
    saveElectionSchedule,
    toggleResultsPublished,
    refreshAdminOverview,
    logout,
  } = useAuth();

  const [activeSection, setActiveSection] = useState("overview");

  React.useEffect(() => {
    if (user?.role === "ADMIN") {
      refreshAdminOverview();
    }
  }, [user, refreshAdminOverview]);

  // Nomination Management state
  const [nomSearch, setNomSearch] = useState("");
  const [nomStatusFilter, setNomStatusFilter] = useState("all"); // all | Pending | Approved | Rejected
  const [selectedNom, setSelectedNom] = useState(null);

  // Voting Records state (Student ID only)
  const [voteIdSearch, setVoteIdSearch] = useState("");

  // Election Schedule Manager state
  const [draftStages, setDraftStages] = useState(() => electionSchedule.stages);
  const [scheduleFeedback, setScheduleFeedback] = useState("");

  React.useEffect(() => {
    if (Array.isArray(electionSchedule?.stages)) {
      setDraftStages(electionSchedule.stages);
    }
  }, [electionSchedule]);

  const summary = useMemo(() => {
    const totalNominations = nominations.length;
    const pendingCount = nominations.filter((n) => n.status === "Pending").length;
    const approvedCount = nominations.filter((n) => n.status === "Approved").length;
    const rejectedCount = nominations.filter((n) => n.status === "Rejected").length;
    return {
      totalNominations,
      pendingCount,
      approvedCount,
      rejectedCount,
      totalVotesSubmitted,
    };
  }, [nominations, totalVotesSubmitted]);

  const filteredNominations = useMemo(() => {
    const q = nomSearch.trim().toLowerCase();
    return nominations.filter((n) => {
      const matchesStatus =
        nomStatusFilter === "all" || n.status === nomStatusFilter;
      const matchesQuery =
        !q ||
        n.fullName.toLowerCase().includes(q) ||
        n.studentId.toLowerCase().includes(q) ||
        n.email.toLowerCase().includes(q) ||
        n.position.toLowerCase().includes(q) ||
        n.department.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [nominations, nomSearch, nomStatusFilter]);

  // Strict privacy: only Student IDs of students who actually voted
  const votedStudentIds = useMemo(() => {
    const q = voteIdSearch.trim().toLowerCase();
    return votingRecords
      .filter((v) => !q || v.studentId.toLowerCase().includes(q))
      .map((v) => ({ id: v.studentId, votedAt: v.votedAt }));
  }, [votingRecords, voteIdSearch]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const statCards = [
    { label: "Total Nominations", value: summary.totalNominations, icon: FileText },
    { label: "Pending Applications", value: summary.pendingCount, icon: Clock },
    { label: "Approved Candidates", value: summary.approvedCount, icon: CheckCircle2 },
    { label: "Rejected Applications", value: summary.rejectedCount, icon: XCircle },
    { label: "Total Votes Submitted", value: summary.totalVotesSubmitted, icon: Vote },
  ];

  return (
    <main className="min-h-screen bg-[#080D19] text-[#F4EFE5] pt-28 pb-16 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(17,28,48,0.85),#080D19_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] flex flex-col lg:flex-row gap-8">
        {/* ELEGANT SIDEBAR NAVIGATION */}
        <aside className="lg:w-72 shrink-0">
          <div className="lg:sticky lg:top-28 rounded-lg bg-[#111C30]/80 border border-[#C8A96B]/25 p-5 flex flex-col justify-between gap-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <div>
              <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#F4EFE5]/10">
                <div className="w-9 h-9 rounded-md bg-[#C8A96B]/15 border border-[#C8A96B]/45 flex items-center justify-center text-[#C8A96B]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8A96B] font-semibold">
                    Admin Control
                  </p>
                  <p className="text-xs font-medium text-[#F4EFE5] truncate">
                    {user.fullName}
                  </p>
                </div>
              </div>

              <nav aria-label="Admin Sections" className="space-y-1.5">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-md text-xs font-medium tracking-wide transition-all ${
                        active
                          ? "bg-[#C8A96B] text-[#080D19] font-semibold shadow-[0_6px_20px_rgba(200,169,107,0.22)]"
                          : "text-[#A7AFBE] hover:text-[#F4EFE5] hover:bg-[#080D19]/50"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      {item.id === "nominations" && summary.pendingCount > 0 && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                            active
                              ? "bg-[#080D19]/20 text-[#080D19]"
                              : "bg-[#C8A96B]/20 text-[#C8A96B]"
                          }`}
                        >
                          {summary.pendingCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-[#F4EFE5]/10 space-y-2">
              <button
                type="button"
                onClick={() => navigate("/results")}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-md border border-[#C8A96B]/40 text-xs text-[#C8A96B] hover:bg-[#C8A96B]/10 transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Election Results</span>
              </button>
              <button
                type="button"
                onClick={() => toggleResultsPublished(!resultsPublished)}
                className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  resultsPublished
                    ? "bg-emerald-950/70 border border-emerald-400/45 text-emerald-300"
                    : "bg-[#C8A96B] text-[#080D19]"
                }`}
              >
                <span>{resultsPublished ? "Results Published ✓" : "Publish Results"}</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-md border border-[#F4EFE5]/15 text-xs text-[#A7AFBE] hover:text-[#F4EFE5] hover:border-[#C8A96B]/40 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 min-w-0 space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#C8A96B]/20">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#C8A96B] font-semibold">
                Electoral Commission · Admin Only
              </span>
              <h1 className="mt-1.5 font-editorial text-4xl sm:text-5xl font-medium text-[#F4EFE5]">
                {SIDEBAR_ITEMS.find((i) => i.id === activeSection)?.label}
              </h1>
            </div>
            <span className="text-xs font-mono text-[#A7AFBE]">
              Admin ID: <strong className="text-[#C8A96B]">{user.id}</strong>
            </span>
          </div>

          {/* 3. DASHBOARD SUMMARY STATS (Always visible in Overview, compactly shown) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
            {statCards.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="rounded-lg bg-[#111C30]/75 border border-[#C8A96B]/20 p-5"
                >
                  <Icon className="w-4 h-4 text-[#C8A96B]" />
                  <p className="mt-3 font-editorial text-3xl sm:text-4xl text-[#F4EFE5] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#A7AFBE]">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* SECTION VIEWS */}
          <AnimatePresence mode="wait">
            {activeSection === "overview" && (
              <motion.section
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="rounded-lg bg-[#111C30]/70 border border-[#C8A96B]/25 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#C8A96B] font-semibold">
                      Section I
                    </span>
                    <h2 className="mt-2 font-editorial text-2xl sm:text-3xl text-[#F4EFE5]">
                      Nomination Management
                    </h2>
                    <p className="mt-2 text-sm text-[#A7AFBE] leading-relaxed">
                      Review submitted student applications, inspect uploaded portraits and manifestos, and approve or reject candidates for the public ballot.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSection("nominations")}
                    className="mt-6 self-start px-6 py-2.5 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    Open Nominations ({summary.totalNominations})
                  </button>
                </div>

                <div className="rounded-lg bg-[#111C30]/70 border border-[#C8A96B]/25 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#C8A96B] font-semibold">
                      Section II · Secret Ballot
                    </span>
                    <h2 className="mt-2 font-editorial text-2xl sm:text-3xl text-[#F4EFE5]">
                      Voting Records
                    </h2>
                    <p className="mt-2 text-sm text-[#A7AFBE] leading-relaxed">
                      Audit participating Student IDs who have submitted their ballot. Personal profiles and candidate choices are never exposed.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSection("voting-records")}
                    className="mt-6 self-start px-6 py-2.5 rounded-md border border-[#C8A96B] text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#080D19] text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                  >
                    View Voting Records ({summary.totalVotesSubmitted})
                  </button>
                </div>
              </motion.section>
            )}

            {/* 1. NOMINATION MANAGEMENT */}
            {activeSection === "nominations" && (
              <motion.section
                key="nominations"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-lg bg-[#111C30]/75 border border-[#C8A96B]/25 p-6 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-[#C8A96B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={nomSearch}
                      onChange={(e) => setNomSearch(e.target.value)}
                      placeholder="Search applicant name, ID, email, or position..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/15 focus:border-[#C8A96B] text-sm text-[#F4EFE5] placeholder-[#A7AFBE]/50 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {["all", "Pending", "Approved", "Rejected"].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setNomStatusFilter(status)}
                        className={`px-4 py-2 rounded-md text-xs uppercase tracking-[0.14em] border transition-colors ${
                          nomStatusFilter === status
                            ? "bg-[#C8A96B] text-[#080D19] border-[#C8A96B] font-semibold"
                            : "bg-[#080D19]/60 border-[#F4EFE5]/15 text-[#A7AFBE] hover:text-[#F4EFE5]"
                        }`}
                      >
                        {status === "all" ? "All" : status}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredNominations.length === 0 ? (
                  <div className="py-12 text-center border border-dashed border-[#F4EFE5]/15 rounded-md">
                    <Users className="w-8 h-8 text-[#C8A96B]/60 mx-auto mb-3" />
                    <p className="text-sm text-[#A7AFBE]">
                      No submitted nomination applications match the current filter.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm min-w-[920px]">
                      <thead>
                        <tr className="border-b border-[#C8A96B]/25 text-[11px] uppercase tracking-[0.16em] text-[#C8A96B]">
                          <th className="py-3 pr-4">Applicant</th>
                          <th className="py-3 pr-4">Student ID</th>
                          <th className="py-3 pr-4">College Email</th>
                          <th className="py-3 pr-4">Department</th>
                          <th className="py-3 pr-4">Position</th>
                          <th className="py-3 pr-4">Applied</th>
                          <th className="py-3 pr-4">Status</th>
                          <th className="py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F4EFE5]/10">
                        {filteredNominations.map((nom) => (
                          <tr key={nom.id} className="text-[#F4EFE5]/85">
                            <td className="py-3.5 pr-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={nom.portrait}
                                  alt={nom.fullName}
                                  className="w-10 h-12 rounded-sm object-cover object-top border border-[#C8A96B]/40 shrink-0"
                                />
                                <span className="font-medium text-[#F4EFE5]">
                                  {nom.fullName}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 pr-4 font-mono text-[#C8A96B]">
                              {nom.studentId}
                            </td>
                            <td className="py-3.5 pr-4 text-[#A7AFBE]">{nom.email}</td>
                            <td className="py-3.5 pr-4">{nom.department}</td>
                            <td className="py-3.5 pr-4 font-medium">{nom.position}</td>
                            <td className="py-3.5 pr-4 text-xs text-[#A7AFBE]">
                              {new Date(nom.submittedAt).toLocaleDateString()}
                            </td>
                            <td className="py-3.5 pr-4">
                              <span
                                className={`inline-flex px-2.5 py-1 rounded-sm text-[10px] uppercase tracking-[0.14em] font-semibold border ${
                                  nom.status === "Approved"
                                    ? "bg-emerald-950/60 border-emerald-400/40 text-emerald-300"
                                    : nom.status === "Rejected"
                                    ? "bg-red-950/60 border-red-400/40 text-red-300"
                                    : "bg-[#C8A96B]/15 border-[#C8A96B]/45 text-[#C8A96B]"
                                }`}
                              >
                                {nom.status}
                              </span>
                            </td>
                            <td className="py-3.5 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setSelectedNom(nom)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#F4EFE5]/20 text-xs text-[#F4EFE5] hover:border-[#C8A96B]"
                                >
                                  <Eye className="w-3.5 h-3.5 text-[#C8A96B]" />
                                  View
                                </button>
                                <button
                                  type="button"
                                  onClick={() => reviewNomination(nom.id, "Approved")}
                                  disabled={nom.status === "Approved"}
                                  className="px-3 py-1.5 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold disabled:opacity-35"
                                >
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => reviewNomination(nom.id, "Rejected")}
                                  disabled={nom.status === "Rejected"}
                                  className="px-3 py-1.5 rounded-md border border-red-400/40 text-red-200 hover:bg-red-950/40 text-xs disabled:opacity-35"
                                >
                                  Reject
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.section>
            )}

            {/* 2. VOTING RECORDS (Strict Student ID Only) */}
            {activeSection === "voting-records" && (
              <motion.section
                key="voting-records"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-lg bg-[#111C30]/75 border border-[#C8A96B]/25 p-6 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="relative max-w-sm flex-1">
                    <Search className="w-4 h-4 text-[#C8A96B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={voteIdSearch}
                      onChange={(e) => setVoteIdSearch(e.target.value)}
                      placeholder="Filter by Student ID..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/15 focus:border-[#C8A96B] text-sm text-[#F4EFE5] font-mono placeholder-[#A7AFBE]/50 focus:outline-none"
                    />
                  </div>
                  <div className="px-4 py-2 rounded-md bg-[#080D19]/80 border border-[#C8A96B]/35 text-xs text-[#C8A96B] font-semibold uppercase tracking-[0.16em]">
                    Total Votes Submitted: {summary.totalVotesSubmitted}
                  </div>
                </div>

                {votedStudentIds.length === 0 ? (
                  <div className="py-12 text-center border border-dashed border-[#F4EFE5]/15 rounded-md">
                    <Vote className="w-8 h-8 text-[#C8A96B]/60 mx-auto mb-3" />
                    <p className="text-sm text-[#A7AFBE]">
                      No votes have been submitted yet. Actual student votes will appear here by Student ID only.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-[#C8A96B]/25 text-[11px] uppercase tracking-[0.16em] text-[#C8A96B]">
                          <th className="py-3 pr-4">#</th>
                          <th className="py-3 pr-4">Student ID</th>
                          <th className="py-3">Ballot Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F4EFE5]/10">
                        {votedStudentIds.map((s, idx) => (
                          <tr key={s.id}>
                            <td className="py-3.5 pr-4 text-[#A7AFBE] font-mono">
                              {String(idx + 1).padStart(2, "0")}
                            </td>
                            <td className="py-3.5 pr-4 font-mono text-[#F4EFE5] font-medium">
                              {s.id}
                            </td>
                            <td className="py-3.5">
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#C8A96B]/15 border border-[#C8A96B]/40 text-[#C8A96B] text-[10px] uppercase tracking-[0.14em] font-semibold">
                                <CheckCircle2 className="w-3 h-3" />
                                Vote Recorded
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="p-4 rounded-md bg-[#080D19]/70 border border-[#F4EFE5]/10 flex items-center gap-3 text-xs text-[#A7AFBE]">
                  <Shield className="w-4 h-4 text-[#C8A96B] shrink-0" />
                  <span>
                    Secret-Ballot Enforcement: Student names, emails, departments, profile photos, and individual candidate selections are strictly hidden from Voting Records.
                  </span>
                </div>
              </motion.section>
            )}

            {/* ELECTION SCHEDULE MANAGER */}
            {activeSection === "schedule" && (
              <motion.section
                key="schedule"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-lg bg-[#111C30]/75 border border-[#C8A96B]/25 p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#F4EFE5]/10">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="font-editorial text-2xl sm:text-3xl text-[#F4EFE5]">
                        Election Schedule Manager
                      </h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-sm text-[10px] uppercase tracking-[0.16em] font-semibold border ${
                          electionSchedule.isPublished
                            ? "bg-emerald-950/60 border-emerald-400/40 text-emerald-300"
                            : "bg-[#C8A96B]/15 border-[#C8A96B]/40 text-[#C8A96B]"
                        }`}
                      >
                        {electionSchedule.isPublished ? "Published" : "Not Published"}
                      </span>
                    </div>
                    <p className="text-xs text-[#A7AFBE] mt-1">
                      Configure the date and time for each stage. Published schedules appear automatically on the Home Page.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        saveElectionSchedule({ stages: draftStages, isPublished: false });
                        setScheduleFeedback("Draft saved (hidden from Home Page).");
                        setTimeout(() => setScheduleFeedback(""), 3000);
                      }}
                      className="px-4 py-2.5 rounded-md border border-[#F4EFE5]/20 text-xs uppercase tracking-[0.14em] text-[#A7AFBE] hover:text-[#F4EFE5]"
                    >
                      Save Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        saveElectionSchedule({ stages: draftStages, isPublished: true });
                        setScheduleFeedback("Schedule published to Home Page!");
                        setTimeout(() => setScheduleFeedback(""), 3000);
                      }}
                      className="px-5 py-2.5 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.14em]"
                    >
                      Save &amp; Publish
                    </button>
                  </div>
                </div>

                {scheduleFeedback && (
                  <div className="p-3.5 rounded-md bg-[#C8A96B]/12 border border-[#C8A96B]/40 text-xs text-[#F4EFE5]">
                    {scheduleFeedback}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {draftStages.map((stage, idx) => (
                    <div
                      key={stage.id}
                      className="p-4 rounded-md bg-[#080D19]/70 border border-[#F4EFE5]/12 space-y-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-editorial italic text-lg text-[#C8A96B]">
                          {stage.step}
                        </span>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4EFE5]">
                          {stage.title}
                        </p>
                      </div>
                      <input
                        type="datetime-local"
                        value={stage.dateTime || ""}
                        onChange={(e) => {
                          const next = [...draftStages];
                          next[idx] = { ...next[idx], dateTime: e.target.value };
                          setDraftStages(next);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#080D19] border border-[#F4EFE5]/20 text-xs text-[#F4EFE5] font-mono focus:outline-none focus:border-[#C8A96B]"
                      />
                    </div>
                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* COMPLETE APPLICATION REVIEW MODAL */}
      <AnimatePresence>
        {selectedNom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNom(null)}
            className="fixed inset-0 z-[80] bg-[#080D19]/88 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#111C30] border border-[#C8A96B]/45 rounded-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedNom(null)}
                aria-label="Close application"
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/20 flex items-center justify-center text-[#A7AFBE] hover:text-[#C8A96B]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="sm:col-span-5 bg-[#080D19]">
                <img
                  src={selectedNom.portrait}
                  alt={selectedNom.fullName}
                  className="w-full h-full object-cover object-top min-h-[260px]"
                />
              </div>

              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[#080D19]/90">
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C8A96B] font-semibold">
                    {selectedNom.position}
                  </span>
                  <h2 className="font-editorial text-3xl text-[#F4EFE5]">
                    {selectedNom.fullName}
                  </h2>
                  <p className="text-xs font-mono text-[#A7AFBE]">
                    {selectedNom.studentId} · {selectedNom.department}
                  </p>
                  <p className="text-xs text-[#A7AFBE]">{selectedNom.email}</p>

                  {selectedNom.experience && (
                    <div className="pt-2 text-xs text-[#F4EFE5]/85">
                      <strong className="text-[#C8A96B]">Experience:</strong>{" "}
                      {selectedNom.experience}
                    </div>
                  )}

                  <div className="pt-2">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A96B]">
                      Manifesto
                    </p>
                    <p className="mt-1 font-editorial italic text-base text-[#F4EFE5]">
                      &ldquo;{selectedNom.manifesto}&rdquo;
                    </p>
                  </div>

                  {selectedNom.vision && (
                    <p className="text-xs text-[#A7AFBE] leading-relaxed">
                      {selectedNom.vision}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#F4EFE5]/10 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      reviewNomination(selectedNom.id, "Approved");
                      setSelectedNom(null);
                    }}
                    className="flex-1 py-2.5 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    Approve Candidate
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      reviewNomination(selectedNom.id, "Rejected");
                      setSelectedNom(null);
                    }}
                    className="flex-1 py-2.5 rounded-md border border-red-400/40 text-red-200 hover:bg-red-950/40 text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
