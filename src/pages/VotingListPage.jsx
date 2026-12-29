import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ListChecks,
  Search,
  ArrowLeft,
  CheckCircle2,
  Vote,
  Shield,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function VotingListPage() {
  const navigate = useNavigate();
  const { students } = useAuth();
  const [query, setQuery] = useState("");

  // Strict privacy: display ONLY Student IDs of students who have successfully voted
  const votedStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students
      .filter((s) => s.hasVoted)
      .filter((s) => !q || s.id.toLowerCase().includes(q));
  }, [students, query]);

  const totalVotes = students.filter((s) => s.hasVoted).length;

  return (
    <main className="min-h-screen bg-[#080D19] text-[#F4EFE5] pt-28 pb-16 px-4 sm:px-8 lg:px-12 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(17,28,48,0.8),#080D19_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1040px]">
        <button
          type="button"
          onClick={() => navigate("/admin")}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#A7AFBE] hover:text-[#C8A96B] mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Admin Dashboard
        </button>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#C8A96B] font-semibold">
              <ListChecks className="w-4 h-4" />
              Admin Only · Secret Ballot
            </span>
            <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-medium text-[#F4EFE5]">
              Voting Records
            </h1>
            <p className="mt-1.5 text-sm text-[#A7AFBE]">
              Displays only the Student ID of students who have successfully submitted a ballot.
            </p>
          </div>

          <div className="px-5 py-2.5 rounded-md bg-[#111C30] border border-[#C8A96B]/40 text-xs text-[#C8A96B] font-semibold uppercase tracking-[0.16em]">
            Total Votes Submitted: {totalVotes}
          </div>
        </motion.div>

        <div className="relative max-w-md mb-6">
          <Search className="w-4 h-4 text-[#C8A96B] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Student ID..."
            className="w-full pl-11 pr-4 py-2.5 rounded-md bg-[#111C30]/80 border border-[#F4EFE5]/15 focus:border-[#C8A96B] text-sm text-[#F4EFE5] font-mono placeholder-[#A7AFBE]/50 focus:outline-none"
          />
        </div>

        <div className="rounded-lg bg-[#111C30]/75 border border-[#C8A96B]/25 p-6">
          {votedStudents.length === 0 ? (
            <div className="py-12 text-center">
              <Vote className="w-8 h-8 text-[#C8A96B]/60 mx-auto mb-3" />
              <p className="text-sm text-[#A7AFBE]">
                No voting records yet. Actual submitted votes will appear here by Student ID.
              </p>
            </div>
          ) : (
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#C8A96B]/25 text-[11px] uppercase tracking-[0.16em] text-[#C8A96B]">
                  <th className="py-3 pr-4">#</th>
                  <th className="py-3 pr-4">Student ID</th>
                  <th className="py-3">Ballot Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4EFE5]/10">
                {votedStudents.map((s, idx) => (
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
          )}
        </div>

        <div className="mt-6 rounded-md bg-[#111C30]/60 border border-[#F4EFE5]/10 p-4 flex items-center gap-3 text-xs text-[#A7AFBE]">
          <Shield className="w-4 h-4 text-[#C8A96B] shrink-0" />
          <span>
            Privacy Policy: Names, emails, departments, photos, and candidate choices are never displayed in Voting Records.
          </span>
        </div>
      </div>
    </main>
  );
}
