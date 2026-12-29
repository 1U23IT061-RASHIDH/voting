import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  GraduationCap,
  LogIn,
  UserPlus,
  Users,
  FileText,
  Vote,
  CheckCircle2,
  ArrowRight,
  Shield,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function StudentPortalPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isStudent, user } = useAuth();

  const actions = [
    {
      title: "Student Login",
      description: "Sign in with your registered College Email and password.",
      icon: LogIn,
      path: "/login",
      show: !(isAuthenticated && isStudent),
    },
    {
      title: "Student Registration",
      description: "Create your official student account to nominate or vote.",
      icon: UserPlus,
      path: "/register",
      show: !(isAuthenticated && isStudent),
    },
    {
      title: "View Approved Candidates",
      description: "Explore verified student leaders approved by the Election Commission.",
      icon: Users,
      path: "/candidates",
      show: true,
    },
    {
      title: "Submit Nomination",
      description: "Apply for a Student Council office with your portrait and manifesto.",
      icon: FileText,
      path: "/election",
      show: true,
    },
    {
      title: "Cast Vote",
      description: "Cast your single secret ballot for an approved council candidate.",
      icon: Vote,
      path: "/vote",
      show: true,
    },
    {
      title: "My Voting Status",
      description: "Check whether your ballot has been recorded and view your receipt.",
      icon: CheckCircle2,
      path: "/student",
      show: true,
    },
  ].filter((a) => a.show);

  return (
    <main className="min-h-screen bg-[#080D19] text-[#F4EFE5] pt-28 pb-20 px-4 sm:px-8 lg:px-14 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(17,28,48,0.88),#080D19_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-10 border-b border-[#C8A96B]/20"
        >
          <div>
            <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.28em] text-[#C8A96B] font-semibold">
              <GraduationCap className="w-4 h-4" />
              <span>Dedicated Student Portal</span>
            </div>
            <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F4EFE5]">
              Student Access
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#A7AFBE] max-w-2xl">
              Register, sign in, submit nominations, explore approved candidates, and cast your secret ballot.
            </p>
          </div>

          {isAuthenticated && isStudent && user ? (
            <button
              type="button"
              onClick={() => navigate("/student")}
              className="self-start md:self-auto px-6 py-3 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.18em]"
            >
              Open My Dashboard ({user.id})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/admin-portal")}
              className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#F4EFE5]/15 text-xs uppercase tracking-[0.16em] text-[#A7AFBE] hover:text-[#C8A96B] hover:border-[#C8A96B]/45 transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              Admin Portal
            </button>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {actions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.title}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => navigate(item.path)}
                className="group text-left rounded-lg bg-[#111C30]/75 border border-[#F4EFE5]/12 hover:border-[#C8A96B]/65 p-7 flex flex-col justify-between transition-colors shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <div className="w-11 h-11 rounded-md bg-[#080D19]/75 border border-[#C8A96B]/35 flex items-center justify-center text-[#C8A96B]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="mt-6 font-editorial text-2xl text-[#F4EFE5] group-hover:text-[#C8A96B] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#A7AFBE] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#F4EFE5]/10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C8A96B] font-semibold">
                  <span>Open</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
