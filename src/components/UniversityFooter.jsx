import React from "react";
import { NavLink } from "react-router-dom";

const FOOTER_NAV = [
  { label: "Home", path: "/" },
  { label: "Candidates", path: "/candidates" },
  { label: "Cast Vote", path: "/vote" },
  { label: "Results", path: "/results" },
  { label: "Election", path: "/election" },
  { label: "About", path: "/about" },
  { label: "Login", path: "/login" },
];

export default function UniversityFooter() {
  return (
    <footer className="bg-obsidian text-ivory border-t border-platinum/12 pt-16 pb-12 px-6 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-platinum/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <svg
                width="30"
                height="30"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle
                  cx="18"
                  cy="18"
                  r="16.5"
                  stroke="#D9BC83"
                  strokeWidth="1"
                  strokeOpacity="0.5"
                />
                <path
                  d="M8.5 14L18 8.5L27.5 14H8.5Z"
                  stroke="#D9BC83"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <line x1="12" y1="16.5" x2="12" y2="25" stroke="#D9BC83" strokeWidth="1.5" />
                <line x1="16" y1="16.5" x2="16" y2="25" stroke="#F5F0E6" strokeWidth="1.5" />
                <line x1="20" y1="16.5" x2="20" y2="25" stroke="#F5F0E6" strokeWidth="1.5" />
                <line x1="24" y1="16.5" x2="24" y2="25" stroke="#D9BC83" strokeWidth="1.5" />
                <path d="M8 26H28" stroke="#D9BC83" strokeWidth="1.4" />
              </svg>
              <div>
                <span className="font-serif text-xl font-semibold tracking-[0.14em] text-ivory">
                  CAMPUSVOTE
                </span>
                <p className="text-[10px] uppercase tracking-[0.24em] text-champagne/80">
                  University Election Portal
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-platinum/65 max-w-sm leading-relaxed">
              The future begins with your voice. A refined academic portal for exploring student leadership, manifestos, and demo ballots.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-champagne font-semibold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className="text-sm text-platinum/75 hover:text-champagne transition-colors"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Election Information & About */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-champagne font-semibold mb-2">
                Election Information
              </h3>
              <p className="text-sm text-platinum/70 leading-relaxed">
                Campus Election 2026 operates as a frontend demonstration using sample schedules and browser LocalStorage.
              </p>
            </div>
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-champagne font-semibold mb-2">
                About
              </h3>
              <p className="text-sm text-platinum/70 leading-relaxed">
                Designed by the Student Electoral Commission UI Initiative to elevate campus civic engagement.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-platinum/50">
          <p>&copy; {new Date().getFullYear()} CAMPUSVOTE. All rights reserved.</p>
          <p>Frontend Demo Platform · No Backend · LocalStorage Only</p>
        </div>
      </div>
    </footer>
  );
}
