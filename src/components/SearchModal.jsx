import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, User, FileText, Calendar, BarChart3 } from "lucide-react";
import { DEMO_CANDIDATES, DEMO_ELECTION_INFO } from "../data/demoElectionData";

const QUICK_LINKS = [
  { title: "Cast Demo Ballot", subtitle: "Select candidates in the interactive demo booth", path: "/vote", type: "Action" },
  { title: "Live Demo Results", subtitle: "View simulated vote counts stored in LocalStorage", path: "/results", type: "Results" },
  { title: "Election Schedule & Rules", subtitle: "Phases, eligibility, and demo guidelines", path: "/election", type: "Info" },
  { title: "Student Login (Demo)", subtitle: "Sign in with a demo campus ID", path: "/login", type: "Account" },
];

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      return;
    }
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return QUICK_LINKS.map((item) => ({ ...item, icon: BarChart3 }));
    }

    const candidateMatches = DEMO_CANDIDATES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.position.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q) ||
        c.slogan.toLowerCase().includes(q) ||
        c.manifesto.some((m) => m.toLowerCase().includes(q))
    ).map((c) => ({
      title: c.name,
      subtitle: `${c.position} · ${c.department}`,
      path: `/candidates?highlight=${c.id}`,
      type: "Candidate",
      icon: User,
    }));

    const infoMatches = DEMO_ELECTION_INFO.filter(
      (info) =>
        info.phase.toLowerCase().includes(q) ||
        info.detail.toLowerCase().includes(q)
    ).map((info) => ({
      title: info.phase,
      subtitle: info.detail,
      path: "/election",
      type: "Schedule",
      icon: Calendar,
    }));

    const linkMatches = QUICK_LINKS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q)
    ).map((l) => ({ ...l, icon: FileText }));

    return [...candidateMatches, ...infoMatches, ...linkMatches];
  }, [query]);

  const handleSelect = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] bg-obsidian/80 backdrop-blur-md flex items-start justify-center pt-24 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-panel rounded-3xl overflow-hidden border border-champagne/30"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-platinum/10">
              <Search className="w-5 h-5 text-champagne shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search candidates, manifestos, positions, or election schedule..."
                className="w-full bg-transparent text-ivory placeholder-platinum/45 text-sm sm:text-base focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 rounded-full bg-sapphire/50 border border-platinum/15 flex items-center justify-center text-platinum hover:text-champagne hover:border-champagne/40 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[380px] overflow-y-auto p-3 space-y-1.5">
              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-platinum/60">
                  No demo results found for &ldquo;{query}&rdquo;. Try searching &ldquo;President&rdquo;, &ldquo;Elena&rdquo;, or &ldquo;Budget&rdquo;.
                </div>
              ) : (
                results.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={`${item.title}-${idx}`}
                      type="button"
                      whileHover={{ x: 4 }}
                      onClick={() => handleSelect(item.path)}
                      className="w-full text-left px-4 py-3 rounded-2xl hover:bg-sapphire/45 border border-transparent hover:border-champagne/25 flex items-center justify-between gap-3 transition-colors group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-champagne/10 border border-champagne/30 flex items-center justify-center text-champagne shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-ivory truncate group-hover:text-champagne transition-colors">
                              {item.title}
                            </span>
                            <span className="text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-full bg-platinum/10 text-platinum/75">
                              {item.type}
                            </span>
                          </div>
                          <p className="text-xs text-platinum/65 truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-platinum/40 group-hover:text-champagne shrink-0 transition-colors" />
                    </motion.button>
                  );
                })
              )}
            </div>

            <div className="px-5 py-2.5 border-t border-platinum/10 bg-obsidian/50 flex items-center justify-between text-[11px] text-platinum/50">
              <span>Demo Search Index · Local Frontend Data</span>
              <span>Press ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
