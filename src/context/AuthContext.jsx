import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const AuthContext = createContext(null);

const TOKEN_KEY = "campusvote_session_token";
const REMEMBER_EMAIL_KEY = "campusvote_remember_email";

const EMPTY_SCHEDULE = {
  isPublished: false,
  updatedAt: null,
  stages: [
    { id: "stage-1", step: "01", title: "Nomination Registration", dateTime: "" },
    { id: "stage-2", step: "02", title: "Nomination Verification", dateTime: "" },
    { id: "stage-3", step: "03", title: "Official Candidate Announcement", dateTime: "" },
    { id: "stage-4", step: "04", title: "Campaign Begins", dateTime: "" },
    { id: "stage-5", step: "05", title: "Campaign Ends", dateTime: "" },
    { id: "stage-6", step: "06", title: "Voting Day", dateTime: "" },
    { id: "stage-7", step: "07", title: "Election Results Announcement", dateTime: "" },
  ],
};

function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || null;
  } catch {
    return null;
  }
}

function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage errors
  }
}

async function apiFetch(url, { method = "GET", body, token } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    return { ok: false, status: response.status, error: data.error || "Request failed." };
  }
  return { ok: true, data };
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // Shared public state from central backend
  const [approvedCandidates, setApprovedCandidates] = useState([]);
  const [approvedNominations, setApprovedNominations] = useState([]);
  const [electionSchedule, setElectionSchedule] = useState(EMPTY_SCHEDULE);
  const [resultsPublished, setResultsPublished] = useState(false);
  const [publicTallies, setPublicTallies] = useState({});

  // Student-specific nominations
  const [myNominations, setMyNominations] = useState([]);

  // Admin-specific data (ONLY fetched when logged in as ADMIN)
  const [adminNominations, setAdminNominations] = useState([]);
  const [votingRecords, setVotingRecords] = useState([]); // ONLY { studentId, votedAt }
  const [adminTallies, setAdminTallies] = useState({});
  const [totalRegisteredStudents, setTotalRegisteredStudents] = useState(0);
  const [totalVotesSubmitted, setTotalVotesSubmitted] = useState(0);

  const refreshPublicState = useCallback(async () => {
    const res = await apiFetch("/api/state");
    if (res.ok) {
      setApprovedCandidates(res.data.approvedCandidates || []);
      setApprovedNominations(res.data.approvedNominations || []);
      setElectionSchedule(res.data.electionSchedule || EMPTY_SCHEDULE);
      setResultsPublished(Boolean(res.data.resultsPublished));
      setPublicTallies(res.data.tallies || {});
    }
  }, []);

  const refreshAdminOverview = useCallback(
    async (activeToken) => {
      const t = activeToken || token;
      if (!t) return;
      const res = await apiFetch("/api/admin/overview", { token: t });
      if (res.ok) {
        setAdminNominations(res.data.nominations || []);
        setVotingRecords(res.data.votingRecords || []);
        setAdminTallies(res.data.tallies || {});
        setTotalRegisteredStudents(res.data.totalRegisteredStudents || 0);
        setTotalVotesSubmitted(res.data.totalVotesSubmitted || 0);
        setElectionSchedule(res.data.electionSchedule || EMPTY_SCHEDULE);
        setResultsPublished(Boolean(res.data.resultsPublished));
        setApprovedCandidates(res.data.approvedCandidates || []);
      }
    },
    [token]
  );

  const refreshSession = useCallback(
    async (activeToken) => {
      const t = activeToken ?? token;
      if (!t) {
        setUser(null);
        setMyNominations([]);
        setAuthReady(true);
        return;
      }
      const res = await apiFetch("/api/auth/me", { token: t });
      if (res.ok) {
        setUser(res.data.user);
        setMyNominations(res.data.myNominations || []);
        if (res.data.user.role === "ADMIN") {
          await refreshAdminOverview(t);
        }
      } else {
        setStoredToken(null);
        setToken(null);
        setUser(null);
        setMyNominations([]);
      }
      setAuthReady(true);
    },
    [token, refreshAdminOverview]
  );

  useEffect(() => {
    refreshPublicState();
  }, [refreshPublicState]);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  // Unified nominations list depending on role:
  // - Admin sees ALL submitted nominations
  // - Public / Students see ONLY Approved nominations (plus their own in myNominations)
  const nominations = useMemo(() => {
    if (user?.role === "ADMIN") return adminNominations;
    const map = new Map();
    approvedNominations.forEach((n) => map.set(n.id, n));
    myNominations.forEach((n) => map.set(n.id, n));
    return Array.from(map.values());
  }, [user, adminNominations, approvedNominations, myNominations]);

  // Student Registration (ONLY role allowed to register)
  const registerStudent = async ({
    fullName,
    studentId,
    department,
    year,
    email,
    password,
  }) => {
    const res = await apiFetch("/api/auth/student/register", {
      method: "POST",
      body: { fullName, studentId, department, year, email, password },
    });
    if (!res.ok) return { ok: false, error: res.error };
    return { ok: true, user: res.data.student };
  };

  // Student Login (Email + Password)
  const loginStudent = async ({ email, password, rememberMe }) => {
    const res = await apiFetch("/api/auth/student/login", {
      method: "POST",
      body: { email, password },
    });
    if (!res.ok) return { ok: false, error: res.error };

    try {
      if (rememberMe) localStorage.setItem(REMEMBER_EMAIL_KEY, email.trim());
      else localStorage.removeItem(REMEMBER_EMAIL_KEY);
    } catch {
      // Ignore storage errors
    }

    setStoredToken(res.data.token);
    setToken(res.data.token);
    setUser(res.data.user);
    await refreshSession(res.data.token);
    await refreshPublicState();
    return { ok: true, user: res.data.user };
  };

  // One-time voter identity verification (Student ID or College Email)
  const verifyVoterIdentity = async (identifier) => {
    const res = await apiFetch("/api/auth/student/verify-voter", {
      method: "POST",
      body: { identifier },
    });
    if (!res.ok) return { ok: false, error: res.error };

    setStoredToken(res.data.token);
    setToken(res.data.token);
    setUser(res.data.user);
    await refreshPublicState();
    return { ok: true, user: res.data.user };
  };

  // Single Authorized Admin Login (NO registration)
  const loginAdmin = async ({ adminId, password }) => {
    const res = await apiFetch("/api/auth/admin/login", {
      method: "POST",
      body: { adminId, password },
    });
    if (!res.ok) return { ok: false, error: res.error };

    setStoredToken(res.data.token);
    setToken(res.data.token);
    setUser(res.data.user);
    await refreshAdminOverview(res.data.token);
    await refreshPublicState();
    return { ok: true, user: res.data.user };
  };

  const logout = async () => {
    if (token) {
      await apiFetch("/api/auth/logout", { method: "POST", token });
    }
    setStoredToken(null);
    setToken(null);
    setUser(null);
    setMyNominations([]);
    setAdminNominations([]);
    setVotingRecords([]);
    setAdminTallies({});
    await refreshPublicState();
  };

  const submitNomination = async ({
    position,
    experience,
    manifesto,
    vision,
    photoDataUrl,
  }) => {
    const res = await apiFetch("/api/nominations", {
      method: "POST",
      token,
      body: { position, experience, manifesto, vision, photoDataUrl },
    });
    if (!res.ok) return { ok: false, error: res.error };
    setMyNominations((prev) => [res.data.nomination, ...prev]);
    return { ok: true, nomination: res.data.nomination };
  };

  const castStudentVote = async (candidateId) => {
    const res = await apiFetch("/api/vote", {
      method: "POST",
      token,
      body: { candidateId },
    });
    if (!res.ok) return { ok: false, error: res.error };
    setUser((prev) =>
      prev
        ? {
            ...prev,
            hasVoted: true,
            votedAt: res.data.timestamp,
            receiptId: res.data.receiptId,
          }
        : prev
    );
    await refreshPublicState();
    return {
      ok: true,
      receiptId: res.data.receiptId,
      timestamp: res.data.timestamp,
    };
  };

  const reviewNomination = async (nominationId, decision) => {
    const res = await apiFetch(`/api/admin/nominations/${nominationId}`, {
      method: "PATCH",
      token,
      body: { status: decision },
    });
    if (!res.ok) return { ok: false, error: res.error };
    await refreshAdminOverview(token);
    await refreshPublicState();
    return { ok: true, nomination: res.data.nomination };
  };

  const saveElectionSchedule = async ({ stages, isPublished }) => {
    const res = await apiFetch("/api/admin/schedule", {
      method: "PUT",
      token,
      body: { stages, isPublished },
    });
    if (!res.ok) return { ok: false, error: res.error };
    setElectionSchedule(res.data.electionSchedule);
    return { ok: true, schedule: res.data.electionSchedule };
  };

  const toggleResultsPublished = async (published) => {
    const res = await apiFetch("/api/admin/results/publish", {
      method: "PATCH",
      token,
      body: { resultsPublished: Boolean(published) },
    });
    if (!res.ok) return { ok: false, error: res.error };
    setResultsPublished(Boolean(res.data.resultsPublished));
    await refreshPublicState();
    return { ok: true, resultsPublished: Boolean(res.data.resultsPublished) };
  };

  const getResultsSummary = () => {
    const activeTallies = user?.role === "ADMIN" ? adminTallies : publicTallies;
    const enriched = approvedCandidates
      .map((c) => ({
        ...c,
        votes: activeTallies[c.id] || 0,
      }))
      .sort((a, b) => b.votes - a.votes);

    const totalVotes = enriched.reduce((sum, c) => sum + c.votes, 0);
    const pendingStudents = Math.max(0, totalRegisteredStudents - totalVotesSubmitted);
    const turnoutPct =
      totalRegisteredStudents > 0
        ? Math.round((totalVotesSubmitted / totalRegisteredStudents) * 100)
        : 0;

    return {
      candidates: enriched.map((c) => ({
        ...c,
        percentage: totalVotes > 0 ? Math.round((c.votes / totalVotes) * 100) : 0,
      })),
      winner: enriched[0] && enriched[0].votes > 0 ? enriched[0] : null,
      totalVotes,
      totalStudents: totalRegisteredStudents,
      votedStudents: totalVotesSubmitted,
      pendingStudents,
      turnoutPct,
    };
  };

  const getRememberedLogin = () => {
    try {
      return localStorage.getItem(REMEMBER_EMAIL_KEY) || "";
    } catch {
      return "";
    }
  };

  // Derive electionDates list for ElectionPage timeline compatibility
  const electionDates = useMemo(
    () =>
      electionSchedule.stages.map((s) => ({
        id: s.id,
        label: s.title,
        date: s.dateTime || "",
        detail: "",
      })),
    [electionSchedule]
  );

  // Derive students array strictly with voted IDs for VotingRecords compatibility
  const students = useMemo(
    () =>
      votingRecords.map((v) => ({
        id: v.studentId,
        hasVoted: true,
        votedAt: v.votedAt,
      })),
    [votingRecords]
  );

  const value = {
    user,
    authReady,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === "ADMIN",
    isStudent: user?.role === "STUDENT",
    candidates: approvedCandidates,
    approvedCandidates,
    nominations,
    myNominations,
    votingRecords,
    students,
    totalRegisteredStudents,
    totalVotesSubmitted,
    electionSchedule,
    electionDates,
    resultsPublished,
    registerStudent,
    loginStudent,
    verifyVoterIdentity,
    loginAdmin,
    logout,
    submitNomination,
    castStudentVote,
    reviewNomination,
    saveElectionSchedule,
    toggleResultsPublished,
    refreshPublicState,
    refreshAdminOverview,
    getResultsSummary,
    getRememberedLogin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
