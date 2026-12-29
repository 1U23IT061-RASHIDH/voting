import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import SearchModal from "./components/SearchModal";
import HomePage from "./pages/HomePage";
import CandidatesPage from "./pages/CandidatesPage";
import VotePage from "./pages/VotePage";
import ResultsPage from "./pages/ResultsPage";
import ElectionPage from "./pages/ElectionPage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import StudentPortalPage from "./pages/StudentPortalPage";
import AdminPortalPage from "./pages/AdminPortalPage";
import StudentDashboardPage from "./pages/StudentDashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import VotingListPage from "./pages/VotingListPage";

function AppShell() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-obsidian text-ivory selection:bg-champagne/30">
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/candidates" element={<CandidatesPage />} />
          <Route path="/election" element={<ElectionPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/student-portal" element={<StudentPortalPage />} />
          <Route path="/admin-portal" element={<AdminPortalPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Student-Only Protected Routes */}
          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={["STUDENT"]}>
                <StudentDashboardPage />
              </ProtectedRoute>
            }
          />
          {/* Voting page accessible publicly with one-time Student ID verification */}
          <Route path="/vote" element={<VotePage />} />

          {/* Admin-Only Protected Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/voting-list"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <VotingListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/results"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <ResultsPage />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}
