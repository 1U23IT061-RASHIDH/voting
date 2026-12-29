// Demo-only frontend data & LocalStorage helpers for CAMPUSVOTE.
// Note: All election dates, candidates, ballots, and results are strictly demo data.

export const STORAGE_KEYS = {
  ELECTION_DATE: "campusvote_demo_election_date_v1",
  USER: "campusvote_demo_user_v1",
  BALLOT: "campusvote_demo_ballot_v1",
  VOTES: "campusvote_demo_votes_v1",
};

export function getDemoElectionTargetDate() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.ELECTION_DATE);
    if (saved) {
      const parsed = Number(saved);
      if (!Number.isNaN(parsed) && parsed > Date.now() + 60 * 1000) {
        return parsed;
      }
    }
    // Default: 14 days, 8 hours, 42 minutes from initial visit
    const target =
      Date.now() + ((14 * 24 + 8) * 60 + 42) * 60 * 1000;
    localStorage.setItem(STORAGE_KEYS.ELECTION_DATE, String(target));
    return target;
  } catch {
    return Date.now() + ((14 * 24 + 8) * 60 + 42) * 60 * 1000;
  }
}

export function setDemoElectionTargetDate(timestampMs) {
  try {
    localStorage.setItem(STORAGE_KEYS.ELECTION_DATE, String(timestampMs));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export const DEMO_POSITIONS = [
  {
    id: "president",
    title: "Student Body President",
    description: "Leads the Student Government Executive Council and represents all students before the University Senate.",
  },
  {
    id: "vice-president",
    title: "Vice President of Academic Affairs",
    description: "Chairs academic policy committees, library access initiatives, and faculty-student research grants.",
  },
  {
    id: "treasurer",
    title: "University Treasurer",
    description: "Oversees the Student Activities Endowment, club allocations, and transparent quarterly budget reports.",
  },
];

export const DEMO_CANDIDATES = [
  {
    id: "cand-elena-vance",
    name: "Elena Vance",
    positionId: "president",
    position: "Student Body President",
    department: "School of Public Policy",
    year: "Senior '27",
    initials: "EV",
    slogan: "Principled Governance. Shared Heritage.",
    summary:
      "Advocating 24-hour graduate & undergraduate commons, transparent endowment dashboards, and expanded mental health fellowships.",
    manifesto: [
      "Establish an open-ledger student budget portal updated monthly (demo governance model).",
      "Extend West Quad Library and Innovation Commons hours to 24/7 during midterms and finals.",
      "Double micro-grants for student-led sustainability and civic research projects.",
    ],
    baseVotes: 1420,
  },
  {
    id: "cand-marcus-thorne",
    name: "Marcus Thorne",
    positionId: "president",
    position: "Student Body President",
    department: "Computer Science & Economics",
    year: "Senior '27",
    initials: "MT",
    slogan: "Modernizing Campus Infrastructure.",
    summary:
      "Focused on unified campus transit, subsidized career-prep fellowships, and modernizing student research labs.",
    manifesto: [
      "Launch a unified campus shuttle tracker and late-night safe-ride expansion.",
      "Create a $150k alumni-matched internship stipend for unpaid public-sector placements.",
      "Upgrade interdisciplinary computing and maker studios across all residence halls.",
    ],
    baseVotes: 1285,
  },
  {
    id: "cand-sora-takahashi",
    name: "Sora Takahashi",
    positionId: "vice-president",
    position: "Vice President of Academic Affairs",
    department: "Biomedical Engineering",
    year: "Junior '28",
    initials: "ST",
    slogan: "Research Access for Every Scholar.",
    summary:
      "Expanding first-year research placements, open-access textbook reserves, and cross-departmental mentorship.",
    manifesto: [
      "Guarantee paid summer research stipends for at least 120 additional undergraduates.",
      "Eliminate hidden course-material fees via a central digital textbook reserve.",
      "Host bi-weekly faculty-student colloquia in the Grand Rotunda.",
    ],
    baseVotes: 1190,
  },
  {
    id: "cand-julian-mercer",
    name: "Julian Mercer",
    positionId: "vice-president",
    position: "Vice President of Academic Affairs",
    department: "Classical Humanities & Law",
    year: "Junior '28",
    initials: "JM",
    slogan: "Academic Rigor & Fair Evaluation.",
    summary:
      "Championing standardized syllabus transparency, pass/fail flexibility, and writing center expansion.",
    manifesto: [
      "Publish comprehensive syllabus archives two weeks before course registration.",
      "Expand peer writing and quantitative tutoring hours in every residential college.",
      "Introduce a midterm academic wellness break each semester.",
    ],
    baseVotes: 1045,
  },
  {
    id: "cand-amara-osei",
    name: "Amara Osei",
    positionId: "treasurer",
    position: "University Treasurer",
    department: "Wharton-Style Finance & Ethics",
    year: "Senior '27",
    initials: "AO",
    slogan: "Stewardship with Precision.",
    summary:
      "Streamlining student organization reimbursements and dedicating 15% of surplus funds to cultural & arts societies.",
    manifesto: [
      "Cut club reimbursement turnaround from 21 days to 5 business days.",
      "Ring-fence dedicated seed funding for newly chartered student societies.",
      "Publish plain-language quarterly treasury briefings for the student body.",
    ],
    baseVotes: 1360,
  },
  {
    id: "cand-lucas-sterling",
    name: "Lucas Sterling",
    positionId: "treasurer",
    position: "University Treasurer",
    department: "Applied Mathematics",
    year: "Junior '28",
    initials: "LS",
    slogan: "Equitable Funding Across Campus.",
    summary:
      "Introducing participatory budgeting tiers so smaller academic and athletic clubs receive predictable annual support.",
    manifesto: [
      "Implement tiered baseline grants so emerging clubs can operate from day one.",
      "Audit unused equipment inventories for campus-wide student borrowing.",
      "Sponsor annual inter-collegiate debate and arts travel fellowships.",
    ],
    baseVotes: 980,
  },
];

export const DEMO_ELECTION_INFO = [
  {
    phase: "Phase I — Nominations & Verification",
    date: "Demo Schedule · Days 1–5",
    detail: "Candidate petitions verified by the Demo Electoral Commission.",
  },
  {
    phase: "Phase II — Campus Debates & Manifestos",
    date: "Demo Schedule · Days 6–13",
    detail: "Town halls in the Grand Hall and publication of full policy manifestos.",
  },
  {
    phase: "Phase III — Demo Voting Window",
    date: "Demo Schedule · Election Day",
    detail: "Interactive frontend ballot simulation stored locally in your browser.",
  },
  {
    phase: "Phase IV — Demo Tally Display",
    date: "Demo Schedule · Post-Poll",
    detail: "Simulated results dashboard reflecting local demo votes cast in this browser.",
  },
];

export function getDemoVotes() {
  const base = {};
  DEMO_CANDIDATES.forEach((c) => {
    base[c.id] = c.baseVotes;
  });
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.VOTES);
    if (!saved) return base;
    const parsed = JSON.parse(saved);
    return { ...base, ...parsed };
  } catch {
    return base;
  }
}

export function getDemoBallot() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.BALLOT);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function submitDemoBallot(selections) {
  // selections: { [positionId]: candidateId }
  const currentVotes = getDemoVotes();
  const previousBallot = getDemoBallot();

  // If user re-submits in demo mode, adjust previous demo vote cleanly
  if (previousBallot && previousBallot.selections) {
    Object.values(previousBallot.selections).forEach((candId) => {
      if (typeof currentVotes[candId] === "number" && currentVotes[candId] > 0) {
        currentVotes[candId] -= 1;
      }
    });
  }

  Object.values(selections).forEach((candId) => {
    if (typeof currentVotes[candId] === "number") {
      currentVotes[candId] += 1;
    }
  });

  const ballotRecord = {
    selections,
    submittedAt: new Date().toISOString(),
    receiptId: `DEMO-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
  };

  try {
    localStorage.setItem(STORAGE_KEYS.VOTES, JSON.stringify(currentVotes));
    localStorage.setItem(STORAGE_KEYS.BALLOT, JSON.stringify(ballotRecord));
  } catch {
    // Ignore storage errors
  }

  return ballotRecord;
}

export function getDemoUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function setDemoUser(user) {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  } catch {
    // Ignore storage errors
  }
}
