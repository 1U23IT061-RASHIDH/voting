const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 5000;

const DATA_DIR = path.join(__dirname, "data");
const DB_PATH = path.join(DATA_DIR, "campusvote-db.json");

// Single authorized Admin credentials (NO admin registration allowed)
const AUTHORIZED_ADMIN_ID = (process.env.CAMPUSVOTE_ADMIN_ID || "ADMIN-001").toUpperCase();
const AUTHORIZED_ADMIN_EMAIL = "admin@campusvote.edu";
const AUTHORIZED_ADMIN_PASSWORD = process.env.CAMPUSVOTE_ADMIN_PASSWORD || "password123";

function hashPassword(password) {
  return crypto.createHash("sha256").update(`campusvote::${password}`).digest("hex");
}

const DEFAULT_SCHEDULE = {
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

function createInitialDb() {
  return {
    students: [],
    nominations: [],
    manualCandidates: [],
    votingRecords: [], // ONLY { studentId, votedAt, receiptId } — NO name, email, or candidateId
    tallies: {}, // ONLY { [candidateId]: number } — NO studentId
    electionSchedule: DEFAULT_SCHEDULE,
    resultsPublished: false,
    sessions: {}, // token -> { role, id, createdAt }
  };
}

function readDb() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_PATH)) {
      const initial = createInitialDb();
      fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    const raw = fs.readFileSync(DB_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return { ...createInitialDb(), ...parsed };
  } catch (err) {
    console.error("Failed to read DB:", err);
    return createInitialDb();
  }
}

function writeDb(db) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

function getApprovedCandidates(db) {
  const fromNominations = db.nominations
    .filter((n) => n.status === "Approved")
    .map((n) => ({
      id: `cand-${n.id}`,
      nominationId: n.id,
      studentId: n.studentId,
      name: n.fullName,
      fullName: n.fullName,
      position: n.position,
      department: n.department,
      year: n.year,
      experience: n.experience || "",
      manifesto: n.manifesto,
      vision: n.vision || "",
      portrait: n.portrait,
    }));
  return [...fromNominations, ...(db.manualCandidates || [])];
}

function getToken(req) {
  const header = req.headers.authorization || "";
  if (header.startsWith("Bearer ")) {
    return header.slice(7).trim();
  }
  return null;
}

function getSessionUser(req, db) {
  const token = getToken(req);
  if (!token) return null;
  const sess = db.sessions?.[token];
  if (!sess) return null;

  if (sess.role === "ADMIN") {
    return {
      token,
      user: {
        id: AUTHORIZED_ADMIN_ID,
        role: "ADMIN",
        fullName: "Election Commissioner",
        email: AUTHORIZED_ADMIN_EMAIL,
        department: "Election Commission",
      },
    };
  }

  const student = db.students.find(
    (s) => s.id.toUpperCase() === String(sess.id).toUpperCase()
  );
  if (!student) return null;
  const voteRecord = db.votingRecords.find(
    (v) => v.studentId.toUpperCase() === student.id.toUpperCase()
  );
  return {
    token,
    user: {
      id: student.id,
      role: "STUDENT",
      fullName: student.fullName,
      email: student.email,
      department: student.department,
      year: student.year,
      hasVoted: Boolean(voteRecord),
      votedAt: voteRecord?.votedAt || null,
      receiptId: voteRecord?.receiptId || null,
    },
  };
}

app.use(cors());
app.use(express.json({ limit: "8mb" }));

// Public shared election state
app.get("/api/state", (req, res) => {
  const db = readDb();
  const approvedCandidates = getApprovedCandidates(db);
  const tallies = db.resultsPublished ? db.tallies : {};
  res.json({
    approvedCandidates,
    approvedNominations: db.nominations.filter((n) => n.status === "Approved"),
    electionSchedule: db.electionSchedule,
    resultsPublished: Boolean(db.resultsPublished),
    tallies,
  });
});

// Current session
app.get("/api/auth/me", (req, res) => {
  const db = readDb();
  const auth = getSessionUser(req, db);
  if (!auth) return res.status(401).json({ error: "Not authenticated." });

  const myNominations =
    auth.user.role === "STUDENT"
      ? db.nominations.filter(
          (n) => n.studentId.toUpperCase() === auth.user.id.toUpperCase()
        )
      : [];

  res.json({ user: auth.user, myNominations });
});

// Student Registration (ONLY role allowed to register)
app.post("/api/auth/student/register", (req, res) => {
  const db = readDb();
  const { fullName, studentId, department, year, email, password } = req.body || {};

  const normalizedId = String(studentId || "").trim().toUpperCase();
  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (!fullName || String(fullName).trim().length < 2) {
    return res.status(400).json({ error: "Please enter your full name." });
  }
  if (!/^[A-Z0-9-_]{4,24}$/.test(normalizedId)) {
    return res.status(400).json({ error: "Student ID must be 4–24 characters." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({ error: "Please enter a valid College Email Address." });
  }
  if (!password || String(password).length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters long." });
  }

  if (normalizedId === AUTHORIZED_ADMIN_ID || db.students.some((s) => s.id.toUpperCase() === normalizedId)) {
    return res.status(409).json({ error: `Student ID "${normalizedId}" is already registered.` });
  }
  if (normalizedEmail === AUTHORIZED_ADMIN_EMAIL || db.students.some((s) => s.email.toLowerCase() === normalizedEmail)) {
    return res.status(409).json({ error: `College Email "${normalizedEmail}" is already registered.` });
  }

  const newStudent = {
    id: normalizedId,
    role: "STUDENT",
    fullName: String(fullName).trim(),
    department: String(department || "Computer Science").trim(),
    year: String(year || "1st Year").trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  db.students.unshift(newStudent);
  writeDb(db);

  res.status(201).json({
    ok: true,
    student: {
      id: newStudent.id,
      role: "STUDENT",
      fullName: newStudent.fullName,
      email: newStudent.email,
      department: newStudent.department,
      year: newStudent.year,
    },
  });
});

// Student Login (Email + Password)
app.post("/api/auth/student/login", (req, res) => {
  const db = readDb();
  const { email, password } = req.body || {};
  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({ error: "Please enter a valid College Email Address." });
  }
  if (!password) {
    return res.status(400).json({ error: "Please enter your password." });
  }

  const student = db.students.find((s) => s.email.toLowerCase() === normalizedEmail);
  if (!student) {
    return res.status(401).json({ error: `No student account found for "${normalizedEmail}".` });
  }
  if (student.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ error: "Incorrect password. Please try again." });
  }

  const token = crypto.randomBytes(24).toString("hex");
  db.sessions[token] = {
    role: "STUDENT",
    id: student.id,
    createdAt: new Date().toISOString(),
  };
  writeDb(db);

  const voteRecord = db.votingRecords.find(
    (v) => v.studentId.toUpperCase() === student.id.toUpperCase()
  );

  res.json({
    ok: true,
    token,
    user: {
      id: student.id,
      role: "STUDENT",
      fullName: student.fullName,
      email: student.email,
      department: student.department,
      year: student.year,
      hasVoted: Boolean(voteRecord),
      votedAt: voteRecord?.votedAt || null,
      receiptId: voteRecord?.receiptId || null,
    },
  });
});

// One-time Voter Identity Verification by Student ID or College Email (remembers session)
app.post("/api/auth/student/verify-voter", (req, res) => {
  const db = readDb();
  const { identifier } = req.body || {};
  const cleaned = String(identifier || "").trim();

  if (!cleaned) {
    return res.status(400).json({ error: "Please enter your unique Student ID or College Email." });
  }

  const lower = cleaned.toLowerCase();
  const upper = cleaned.toUpperCase();

  if (upper === AUTHORIZED_ADMIN_ID || lower === AUTHORIZED_ADMIN_EMAIL) {
    return res.status(403).json({ error: "Admin accounts cannot participate in student voting." });
  }

  // Match registered student by Student ID or College Email
  let student = db.students.find(
    (s) => s.id.toUpperCase() === upper || s.email.toLowerCase() === lower
  );

  // Allow valid unique Student ID format even if not pre-registered yet (persisted centrally)
  if (!student) {
    if (!/^[A-Za-z0-9-_]{4,24}$/.test(cleaned)) {
      return res.status(400).json({
        error: "No registered account found for that email. Please enter a valid Student ID (4–24 characters).",
      });
    }
    student = {
      id: upper,
      role: "STUDENT",
      fullName: `Student ${upper}`,
      department: "Verified Voter",
      year: "Student",
      email: "",
      passwordHash: null,
      verifiedOnly: true,
      createdAt: new Date().toISOString(),
    };
    db.students.unshift(student);
  }

  const token = crypto.randomBytes(24).toString("hex");
  db.sessions[token] = {
    role: "STUDENT",
    id: student.id,
    createdAt: new Date().toISOString(),
  };
  writeDb(db);

  const voteRecord = db.votingRecords.find(
    (v) => v.studentId.toUpperCase() === student.id.toUpperCase()
  );

  res.json({
    ok: true,
    token,
    user: {
      id: student.id,
      role: "STUDENT",
      fullName: student.fullName,
      email: student.email,
      department: student.department,
      year: student.year,
      hasVoted: Boolean(voteRecord),
      votedAt: voteRecord?.votedAt || null,
      receiptId: voteRecord?.receiptId || null,
    },
  });
});

// Single Authorized Admin Login (NO registration)
app.post("/api/auth/admin/login", (req, res) => {
  const db = readDb();
  const { adminId, password } = req.body || {};
  const normalizedId = String(adminId || "").trim().toUpperCase();

  if (normalizedId !== AUTHORIZED_ADMIN_ID || password !== AUTHORIZED_ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Invalid Admin ID or Password. Authorized access only." });
  }

  const token = crypto.randomBytes(24).toString("hex");
  db.sessions[token] = {
    role: "ADMIN",
    id: AUTHORIZED_ADMIN_ID,
    createdAt: new Date().toISOString(),
  };
  writeDb(db);

  res.json({
    ok: true,
    token,
    user: {
      id: AUTHORIZED_ADMIN_ID,
      role: "ADMIN",
      fullName: "Election Commissioner",
      email: AUTHORIZED_ADMIN_EMAIL,
      department: "Election Commission",
    },
  });
});

app.post("/api/auth/logout", (req, res) => {
  const db = readDb();
  const token = getToken(req);
  if (token && db.sessions[token]) {
    delete db.sessions[token];
    writeDb(db);
  }
  res.json({ ok: true });
});

// Submit Nomination (STUDENT only)
app.post("/api/nominations", (req, res) => {
  const db = readDb();
  const auth = getSessionUser(req, db);
  if (!auth || auth.user.role !== "STUDENT") {
    return res.status(403).json({ error: "Student sign-in required to submit a nomination." });
  }

  const { position, experience, manifesto, vision, photoDataUrl } = req.body || {};
  const existingPending = db.nominations.find(
    (n) =>
      n.studentId.toUpperCase() === auth.user.id.toUpperCase() &&
      n.status === "Pending"
  );
  if (existingPending) {
    return res.status(409).json({
      error: `You already have a Pending nomination for ${existingPending.position}.`,
    });
  }
  if (!photoDataUrl) {
    return res.status(400).json({ error: "Please upload your profile picture." });
  }
  if (!manifesto || String(manifesto).trim().length < 10) {
    return res.status(400).json({ error: "Please enter a leadership manifesto (at least 10 characters)." });
  }

  const newNom = {
    id: `nom-${Date.now()}`,
    studentId: auth.user.id,
    fullName: auth.user.fullName,
    email: auth.user.email,
    department: auth.user.department,
    year: auth.user.year,
    position: String(position || "President").trim(),
    experience: String(experience || "").trim(),
    manifesto: String(manifesto).trim(),
    vision: String(vision || "").trim(),
    portrait: photoDataUrl,
    status: "Pending",
    submittedAt: new Date().toISOString(),
  };

  db.nominations.unshift(newNom);
  writeDb(db);

  res.status(201).json({ ok: true, nomination: newNom });
});

// Secret-Ballot Vote Submission (STUDENT only)
app.post("/api/vote", (req, res) => {
  const db = readDb();
  const auth = getSessionUser(req, db);
  if (!auth || auth.user.role !== "STUDENT") {
    return res.status(403).json({ error: "Only registered Student accounts can vote." });
  }

  const alreadyVoted = db.votingRecords.some(
    (v) => v.studentId.toUpperCase() === auth.user.id.toUpperCase()
  );
  if (alreadyVoted) {
    return res.status(409).json({ error: "Duplicate vote blocked. You have already voted." });
  }

  const { candidateId } = req.body || {};
  const approved = getApprovedCandidates(db);
  const candidate = approved.find((c) => c.id === candidateId);
  if (!candidate) {
    return res.status(400).json({ error: "Selected candidate is not approved or does not exist." });
  }

  const receiptId = `VOTE-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const votedAt = new Date().toISOString();

  // Separate voter identity (ONLY Student ID) from candidate choice (ONLY tally count)
  db.votingRecords.unshift({
    studentId: auth.user.id,
    votedAt,
    receiptId,
  });
  db.tallies[candidate.id] = (db.tallies[candidate.id] || 0) + 1;
  writeDb(db);

  res.json({ ok: true, receiptId, timestamp: votedAt });
});

// ADMIN-ONLY Overview
app.get("/api/admin/overview", (req, res) => {
  const db = readDb();
  const auth = getSessionUser(req, db);
  if (!auth || auth.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Authorized Admin access required." });
  }

  const approvedCandidates = getApprovedCandidates(db);
  const votingRecordsOnlyIds = db.votingRecords.map((v) => ({
    studentId: v.studentId,
    votedAt: v.votedAt,
  }));

  res.json({
    nominations: db.nominations,
    votingRecords: votingRecordsOnlyIds, // ONLY Student IDs + timestamp — NO name, email, or candidate choice
    approvedCandidates,
    tallies: db.tallies,
    totalRegisteredStudents: db.students.length,
    totalVotesSubmitted: db.votingRecords.length,
    electionSchedule: db.electionSchedule,
    resultsPublished: Boolean(db.resultsPublished),
  });
});

// ADMIN-ONLY Approve/Reject Nomination
app.patch("/api/admin/nominations/:id", (req, res) => {
  const db = readDb();
  const auth = getSessionUser(req, db);
  if (!auth || auth.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Authorized Admin access required." });
  }

  const nomId = req.params.id;
  const { status } = req.body || {};
  const nextStatus = status === "Approved" ? "Approved" : "Rejected";

  const idx = db.nominations.findIndex((n) => n.id === nomId);
  if (idx === -1) {
    return res.status(404).json({ error: "Nomination not found." });
  }

  db.nominations[idx].status = nextStatus;
  db.nominations[idx].reviewedAt = new Date().toISOString();

  const candId = `cand-${nomId}`;
  if (nextStatus === "Approved" && typeof db.tallies[candId] !== "number") {
    db.tallies[candId] = 0;
  }

  writeDb(db);
  res.json({
    ok: true,
    nomination: db.nominations[idx],
    approvedCandidates: getApprovedCandidates(db),
  });
});

// ADMIN-ONLY Update Election Schedule
app.put("/api/admin/schedule", (req, res) => {
  const db = readDb();
  const auth = getSessionUser(req, db);
  if (!auth || auth.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Authorized Admin access required." });
  }

  const { stages, isPublished } = req.body || {};
  if (!Array.isArray(stages) || stages.length !== 7) {
    return res.status(400).json({ error: "Schedule must contain 7 election stages." });
  }

  db.electionSchedule = {
    isPublished: Boolean(isPublished),
    updatedAt: new Date().toISOString(),
    stages,
  };
  writeDb(db);
  res.json({ ok: true, electionSchedule: db.electionSchedule });
});

// ADMIN-ONLY Publish / Unpublish Results
app.patch("/api/admin/results/publish", (req, res) => {
  const db = readDb();
  const auth = getSessionUser(req, db);
  if (!auth || auth.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Authorized Admin access required." });
  }
  db.resultsPublished = Boolean(req.body?.resultsPublished);
  writeDb(db);
  res.json({ ok: true, resultsPublished: db.resultsPublished });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "campusvote-backend", time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`CAMPUSVOTE backend running on http://localhost:${PORT}`);
  console.log(`Authorized Admin ID: ${AUTHORIZED_ADMIN_ID}`);
  console.log(`Persistent DB: ${DB_PATH}`);
});
