import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, LogIn, LogOut, Menu, X, ShieldCheck, UserCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const PUBLIC_NAV = [
  { label: "Home", path: "/" },
  { label: "Candidates", path: "/candidates" },
  { label: "Election", path: "/election" },
  { label: "About", path: "/about" },
  { label: "Student Portal", path: "/student-portal" },
  { label: "Admin Portal", path: "/admin-portal" },
];

const STUDENT_NAV = [
  { label: "Home", path: "/" },
  { label: "Candidates", path: "/candidates" },
  { label: "Cast Vote", path: "/vote" },
  { label: "My Status", path: "/student" },
];

const ADMIN_NAV = [
  { label: "Home", path: "/" },
  { label: "Admin", path: "/admin" },
  { label: "Candidates", path: "/candidates" },
  { label: "Voting List", path: "/voting-list" },
  { label: "Results", path: "/results" },
];

function UniversityCrestLogo() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="18"
        cy="18"
        r="16.5"
        stroke="url(#goldGrad)"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M8.5 14L18 8.5L27.5 14H8.5Z"
        stroke="#D9BC83"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="rgba(217, 188, 131, 0.14)"
      />
      <line x1="9.5" y1="16" x2="26.5" y2="16" stroke="#F5F0E6" strokeWidth="1.2" />
      <line x1="12" y1="16.5" x2="12" y2="25" stroke="#D9BC83" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="16.5" x2="16" y2="25" stroke="#F5F0E6" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="20" y1="16.5" x2="20" y2="25" stroke="#F5F0E6" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="24" y1="16.5" x2="24" y2="25" stroke="#D9BC83" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 26H28" stroke="#D9BC83" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6.5 28H29.5" stroke="rgba(217,222,232,0.55)" strokeWidth="1.1" strokeLinecap="round" />
      <defs>
        <linearGradient id="goldGrad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D9BC83" />
          <stop offset="0.5" stopColor="#F5F0E6" stopOpacity="0.4" />
          <stop offset="1" stopColor="#D9BC83" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Navbar({ onOpenSearch }) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = !isAuthenticated
    ? PUBLIC_NAV
    : isAdmin
    ? ADMIN_NAV
    : STUDENT_NAV;

  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    navigate("/login");
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-3 sm:px-6 lg:px-10 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        className="pointer-events-auto mx-auto max-w-[1380px] glass-capsule rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between relative overflow-hidden"
      >
        {/* Subtle top specular reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-ivory/40 to-transparent"
        />

        {/* Brand */}
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <motion.div
            whileHover={{ scale: 1.06, rotate: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
          >
            <UniversityCrestLogo />
          </motion.div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-[0.14em] text-ivory group-hover:text-champagne transition-colors">
              CAMPUSVOTE
            </span>
            <span className="hidden sm:block text-[9px] uppercase tracking-[0.26em] text-champagne/80 mt-0.5">
              {isAuthenticated
                ? isAdmin
                  ? "Admin Control"
                  : "Student Portal"
                : "University Portal"}
            </span>
          </div>
        </NavLink>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.path);

            return (
              <li key={item.path} className="relative">
                <NavLink
                  to={item.path}
                  className="relative px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-colors flex items-center"
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-champagne/15 border border-champagne/45 shadow-[0_0_20px_rgba(217,188,131,0.2)]"
                    />
                  )}
                  <motion.span
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    className={`relative z-10 ${
                      isActive
                        ? "text-champagne font-semibold"
                        : "text-platinum/85 hover:text-ivory"
                    }`}
                  >
                    {item.label}
                  </motion.span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {onOpenSearch && (
            <motion.button
              type="button"
              onClick={onOpenSearch}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              aria-label="Search portal"
              title="Search candidates or election info"
              className="w-9 h-9 rounded-full border border-platinum/20 bg-sapphire/40 hover:border-champagne/60 hover:bg-sapphire/70 flex items-center justify-center text-platinum hover:text-champagne transition-colors"
            >
              <Search className="w-4 h-4" />
            </motion.button>
          )}

          {isAuthenticated && user ? (
            <>
              <motion.button
                type="button"
                onClick={() => navigate(isAdmin ? "/admin" : "/student")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-champagne/45 bg-sapphire/50 text-xs text-ivory"
              >
                {isAdmin ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-champagne" />
                ) : (
                  <UserCheck className="w-3.5 h-3.5 text-champagne" />
                )}
                <span className="max-w-[96px] truncate">{user.fullName.split(" ")[0]}</span>
                <span className="text-[9px] uppercase tracking-[0.14em] text-champagne font-semibold">
                  {user.role}
                </span>
              </motion.button>

              <motion.button
                type="button"
                onClick={handleLogout}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-platinum/20 bg-obsidian/60 hover:border-champagne/50 text-xs font-medium uppercase tracking-[0.12em] text-platinum hover:text-champagne transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </motion.button>
            </>
          ) : (
            <>
              <motion.button
                type="button"
                onClick={() => navigate("/register")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-full border border-platinum/20 bg-sapphire/35 hover:border-champagne/45 text-xs font-medium tracking-[0.12em] uppercase text-platinum hover:text-ivory transition-colors"
              >
                Register
              </motion.button>
              <motion.button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/login");
                }}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-champagne/55 bg-gradient-to-r from-champagne/20 to-sapphire/60 hover:from-champagne/30 hover:to-sapphire/80 text-ivory text-xs font-semibold tracking-[0.14em] uppercase transition-all shadow-[0_0_22px_rgba(217,188,131,0.16)]"
              >
                <LogIn className="w-3.5 h-3.5 text-champagne" />
                <span>Login</span>
              </motion.button>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <motion.button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            whileTap={{ scale: 0.92 }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden w-9 h-9 rounded-full border border-platinum/20 bg-sapphire/50 flex items-center justify-center text-ivory hover:border-champagne/50"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="pointer-events-auto lg:hidden mx-auto max-w-[1380px] mt-2.5 glass-panel rounded-2xl p-4"
          >
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const isActive =
                  item.path === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors border ${
                      isActive
                        ? "bg-champagne/15 border-champagne/45 text-champagne"
                        : "bg-obsidian/40 border-platinum/10 text-platinum hover:text-ivory hover:border-platinum/25"
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-platinum/10 flex items-center justify-between gap-2">
              {isAuthenticated && user ? (
                <>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-champagne">
                    {user.fullName.split(" ")[0]} · {user.role}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-champagne/45 text-xs font-semibold uppercase tracking-[0.14em] text-ivory"
                  >
                    <LogOut className="w-3.5 h-3.5 text-champagne" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate("/register");
                    }}
                    className="px-4 py-2 rounded-full border border-platinum/25 text-xs uppercase tracking-[0.14em] text-platinum"
                  >
                    Register
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate("/login");
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full gold-shimmer-btn text-xs font-semibold tracking-[0.14em] uppercase"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    Login
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
