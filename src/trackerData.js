// ─── POLARIS TRACKER — DATA LAYER ────────────────────────────────────────────

export const TRACKER_PROFILE = {
  currentWeight: 180,
  goalWeight: 170,
  startDate: "2025-07-14",
  timelineWeeks: 16,
  unit: "lbs",
};

// ─── WORKOUT TEMPLATES (from 4-day split) ────────────────────────────────────
export const WORKOUT_TEMPLATES = [
  {
    id: "push",
    label: "Day A — Push",
    short: "Push",
    muscles: ["Chest", "Shoulders", "Triceps"],
    color: "#3b82f6",
    exercises: [
      { id: "incline_db",   name: "Incline DB Press",         muscle: "Chest",     sets: 4, defaultWeight: 30, defaultReps: 9  },
      { id: "cable_fly",    name: "Cable Chest Fly",          muscle: "Chest",     sets: 3, defaultWeight: 22, defaultReps: 13 },
      { id: "db_shoulder",  name: "DB Shoulder Press",        muscle: "Shoulders", sets: 4, defaultWeight: 26, defaultReps: 9  },
      { id: "lateral",      name: "Lateral Raise",            muscle: "Shoulders", sets: 3, defaultWeight: 13, defaultReps: 15 },
      { id: "rope_push",    name: "Tricep Rope Pushdown",     muscle: "Triceps",   sets: 3, defaultWeight: 33, defaultReps: 13 },
      { id: "oh_tri",       name: "Overhead Tricep Ext.",     muscle: "Triceps",   sets: 3, defaultWeight: 22, defaultReps: 12 },
    ],
  },
  {
    id: "legs",
    label: "Day B — Legs",
    short: "Legs",
    muscles: ["Quads", "Hamstrings", "Glutes", "VMO"],
    color: "#a855f7",
    exercises: [
      { id: "leg_press",    name: "Leg Press (Narrow)",       muscle: "Quads",      sets: 4, defaultWeight: 132, defaultReps: 11 },
      { id: "rdl",          name: "Romanian Deadlift",        muscle: "Hamstrings", sets: 3, defaultWeight: 88,  defaultReps: 10 },
      { id: "leg_curl",     name: "Leg Curl (Machine)",       muscle: "Hamstrings", sets: 3, defaultWeight: 55,  defaultReps: 12 },
      { id: "tke",          name: "Terminal Knee Ext. (Band)",muscle: "VMO",        sets: 3, defaultWeight: 0,   defaultReps: 15 },
      { id: "clamshell",    name: "Clamshell (Band)",         muscle: "Glutes",     sets: 3, defaultWeight: 0,   defaultReps: 20 },
      { id: "wall_sit",     name: "Wall Sit",                 muscle: "Quads",      sets: 3, defaultWeight: 0,   defaultReps: 30 },
    ],
  },
  {
    id: "pull",
    label: "Day C — Pull",
    short: "Pull",
    muscles: ["Back", "Biceps"],
    color: "#22d3ee",
    exercises: [
      { id: "lat_pull",     name: "Lat Pulldown",             muscle: "Back",    sets: 4, defaultWeight: 99,  defaultReps: 9  },
      { id: "cable_row",    name: "Seated Cable Row",         muscle: "Back",    sets: 4, defaultWeight: 88,  defaultReps: 11 },
      { id: "db_row",       name: "Single-Arm DB Row",        muscle: "Back",    sets: 3, defaultWeight: 40,  defaultReps: 10 },
      { id: "face_pull",    name: "Face Pull (Cable)",        muscle: "Back",    sets: 3, defaultWeight: 26,  defaultReps: 15 },
      { id: "ez_curl",      name: "EZ-Bar Curl",              muscle: "Biceps",  sets: 3, defaultWeight: 44,  defaultReps: 11 },
      { id: "hammer",       name: "Hammer Curl",              muscle: "Biceps",  sets: 3, defaultWeight: 22,  defaultReps: 12 },
    ],
  },
  {
    id: "legs2",
    label: "Day D — Legs & Core",
    short: "Legs+Core",
    muscles: ["Glutes", "Hamstrings", "Core"],
    color: "#f59e0b",
    exercises: [
      { id: "hip_thrust",   name: "Hip Thrust (Barbell)",     muscle: "Glutes",     sets: 4, defaultWeight: 88,  defaultReps: 11 },
      { id: "bss",          name: "Bulgarian Split Squat",    muscle: "Quads",      sets: 3, defaultWeight: 22,  defaultReps: 8  },
      { id: "abductor",     name: "Abductor Machine",         muscle: "Glutes",     sets: 3, defaultWeight: 66,  defaultReps: 15 },
      { id: "pull_through", name: "Cable Pull-Through",       muscle: "Glutes",     sets: 3, defaultWeight: 44,  defaultReps: 15 },
      { id: "plank",        name: "Plank",                    muscle: "Core",       sets: 3, defaultWeight: 0,   defaultReps: 40 },
      { id: "dead_bug",     name: "Dead Bug",                 muscle: "Core",       sets: 3, defaultWeight: 0,   defaultReps: 10 },
    ],
  },
];

export const ALL_EXERCISES = WORKOUT_TEMPLATES.flatMap(t => t.exercises);

export const MUSCLE_COLORS = {
  Chest: "#3b82f6", Shoulders: "#8b5cf6", Triceps: "#6366f1",
  Back: "#22d3ee",  Biceps: "#06b6d4",
  Quads: "#f59e0b", Hamstrings: "#f97316", Glutes: "#ec4899",
  VMO: "#a855f7",   Core: "#22c55e",
};

export const WARMUP = [
  "5 min light cardio (treadmill / bike)",
  "Leg swings — 10 each side",
  "Arm circles — 10 forward, 10 back",
  "Hip circles — 10 each side",
  "Bodyweight squats — 10 reps",
];

export const COOLDOWN = [
  "Chest doorway stretch — 30s each side",
  "Lat stretch (overhead reach) — 30s each side",
  "Hip flexor lunge stretch — 30s each side",
  "Hamstring seated stretch — 30s each side",
  "Child's pose — 60s",
];

// ─── SEED HISTORY ─────────────────────────────────────────────────────────────
const SEED_HISTORY = [
  {
    id: "h1",
    templateId: "push",
    label: "Day A — Push",
    date: "2025-07-07",
    duration: 52,
    exercises: [
      { id: "incline_db",  name: "Incline DB Press",     muscle: "Chest",     sets: [{ w: 28, r: 9 }, { w: 28, r: 9 }, { w: 30, r: 8 }, { w: 30, r: 8 }] },
      { id: "cable_fly",   name: "Cable Chest Fly",      muscle: "Chest",     sets: [{ w: 20, r: 13 }, { w: 20, r: 13 }, { w: 22, r: 12 }] },
      { id: "db_shoulder", name: "DB Shoulder Press",    muscle: "Shoulders", sets: [{ w: 24, r: 9 }, { w: 24, r: 9 }, { w: 26, r: 8 }, { w: 26, r: 8 }] },
      { id: "lateral",     name: "Lateral Raise",        muscle: "Shoulders", sets: [{ w: 12, r: 15 }, { w: 12, r: 15 }, { w: 13, r: 12 }] },
      { id: "rope_push",   name: "Tricep Rope Pushdown", muscle: "Triceps",   sets: [{ w: 30, r: 13 }, { w: 30, r: 13 }, { w: 33, r: 11 }] },
      { id: "oh_tri",      name: "Overhead Tricep Ext.", muscle: "Triceps",   sets: [{ w: 20, r: 12 }, { w: 20, r: 12 }, { w: 22, r: 10 }] },
    ],
  },
  {
    id: "h2",
    templateId: "legs",
    label: "Day B — Legs",
    date: "2025-07-08",
    duration: 58,
    exercises: [
      { id: "leg_press", name: "Leg Press (Narrow)",        muscle: "Quads",      sets: [{ w: 120, r: 11 }, { w: 120, r: 11 }, { w: 132, r: 10 }, { w: 132, r: 9 }] },
      { id: "rdl",       name: "Romanian Deadlift",         muscle: "Hamstrings", sets: [{ w: 80, r: 10 }, { w: 80, r: 10 }, { w: 88, r: 9 }] },
      { id: "leg_curl",  name: "Leg Curl (Machine)",        muscle: "Hamstrings", sets: [{ w: 50, r: 12 }, { w: 50, r: 12 }, { w: 55, r: 10 }] },
      { id: "tke",       name: "Terminal Knee Ext. (Band)", muscle: "VMO",        sets: [{ w: 0, r: 15 }, { w: 0, r: 15 }, { w: 0, r: 15 }] },
      { id: "clamshell", name: "Clamshell (Band)",          muscle: "Glutes",     sets: [{ w: 0, r: 20 }, { w: 0, r: 20 }, { w: 0, r: 20 }] },
    ],
  },
  {
    id: "h3",
    templateId: "pull",
    label: "Day C — Pull",
    date: "2025-07-10",
    duration: 55,
    exercises: [
      { id: "lat_pull",  name: "Lat Pulldown",       muscle: "Back",   sets: [{ w: 90, r: 9 }, { w: 90, r: 9 }, { w: 99, r: 8 }, { w: 99, r: 8 }] },
      { id: "cable_row", name: "Seated Cable Row",   muscle: "Back",   sets: [{ w: 80, r: 11 }, { w: 80, r: 11 }, { w: 88, r: 10 }, { w: 88, r: 9 }] },
      { id: "db_row",    name: "Single-Arm DB Row",  muscle: "Back",   sets: [{ w: 36, r: 10 }, { w: 36, r: 10 }, { w: 40, r: 9 }] },
      { id: "face_pull", name: "Face Pull (Cable)",  muscle: "Back",   sets: [{ w: 24, r: 15 }, { w: 24, r: 15 }, { w: 26, r: 13 }] },
      { id: "ez_curl",   name: "EZ-Bar Curl",        muscle: "Biceps", sets: [{ w: 40, r: 11 }, { w: 40, r: 11 }, { w: 44, r: 9 }] },
      { id: "hammer",    name: "Hammer Curl",        muscle: "Biceps", sets: [{ w: 20, r: 12 }, { w: 20, r: 12 }, { w: 22, r: 10 }] },
    ],
  },
  {
    id: "h4",
    templateId: "legs2",
    label: "Day D — Legs & Core",
    date: "2025-07-11",
    duration: 60,
    exercises: [
      { id: "hip_thrust",   name: "Hip Thrust (Barbell)",  muscle: "Glutes",     sets: [{ w: 80, r: 11 }, { w: 80, r: 11 }, { w: 88, r: 10 }, { w: 88, r: 9 }] },
      { id: "bss",          name: "Bulgarian Split Squat", muscle: "Quads",      sets: [{ w: 20, r: 8 }, { w: 20, r: 8 }, { w: 22, r: 7 }] },
      { id: "abductor",     name: "Abductor Machine",      muscle: "Glutes",     sets: [{ w: 60, r: 15 }, { w: 60, r: 15 }, { w: 66, r: 13 }] },
      { id: "pull_through", name: "Cable Pull-Through",    muscle: "Glutes",     sets: [{ w: 40, r: 15 }, { w: 40, r: 15 }, { w: 44, r: 13 }] },
      { id: "plank",        name: "Plank",                 muscle: "Core",       sets: [{ w: 0, r: 40 }, { w: 0, r: 40 }, { w: 0, r: 45 }] },
    ],
  },
  {
    id: "h5",
    templateId: "push",
    label: "Day A — Push",
    date: "2025-07-14",
    duration: 54,
    exercises: [
      { id: "incline_db",  name: "Incline DB Press",     muscle: "Chest",     sets: [{ w: 30, r: 9 }, { w: 30, r: 9 }, { w: 30, r: 9 }, { w: 32, r: 8 }] },
      { id: "cable_fly",   name: "Cable Chest Fly",      muscle: "Chest",     sets: [{ w: 22, r: 13 }, { w: 22, r: 13 }, { w: 22, r: 13 }] },
      { id: "db_shoulder", name: "DB Shoulder Press",    muscle: "Shoulders", sets: [{ w: 26, r: 9 }, { w: 26, r: 9 }, { w: 26, r: 9 }, { w: 28, r: 7 }] },
      { id: "lateral",     name: "Lateral Raise",        muscle: "Shoulders", sets: [{ w: 13, r: 15 }, { w: 13, r: 15 }, { w: 13, r: 15 }] },
      { id: "rope_push",   name: "Tricep Rope Pushdown", muscle: "Triceps",   sets: [{ w: 33, r: 13 }, { w: 33, r: 13 }, { w: 33, r: 13 }] },
      { id: "oh_tri",      name: "Overhead Tricep Ext.", muscle: "Triceps",   sets: [{ w: 22, r: 12 }, { w: 22, r: 12 }, { w: 22, r: 12 }] },
    ],
  },
];

// ─── PERSISTENCE ─────────────────────────────────────────────────────────────
const LS_KEY = "polaris_tracker_v1";

export function loadTrackerState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { history: SEED_HISTORY };
}

export function saveTrackerState(state) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch {}
}

// ─── DERIVED HELPERS ─────────────────────────────────────────────────────────

// Best set per exercise across all history: { exerciseId: { weight, reps, date, label } }
export function computePRs(history) {
  const prs = {};
  for (const session of history) {
    for (const ex of session.exercises) {
      for (const set of ex.sets) {
        const score = set.w * set.r; // volume as proxy
        if (!prs[ex.id] || score > prs[ex.id].score) {
          prs[ex.id] = { weight: set.w, reps: set.r, score, date: session.date, name: ex.name, muscle: ex.muscle };
        }
      }
    }
  }
  return prs;
}

// Flag which exercises hit a PR in a given session
export function flagPRsInSession(session, allPRs) {
  const flags = new Set();
  for (const ex of session.exercises) {
    const pr = allPRs[ex.id];
    if (!pr) continue;
    const sessionBest = Math.max(...ex.sets.map(s => s.w * s.r));
    if (sessionBest >= pr.score) flags.add(ex.id);
  }
  return flags;
}

// Weekly volume by muscle group for the last 8 weeks
export function computeWeeklyVolume(history) {
  const weeks = {};
  for (const session of history) {
    const d = new Date(session.date);
    // ISO week key
    const jan1 = new Date(d.getFullYear(), 0, 1);
    const wk = Math.ceil(((d - jan1) / 86400000 + jan1.getDay() + 1) / 7);
    const key = `${d.getFullYear()}-W${String(wk).padStart(2, "0")}`;
    if (!weeks[key]) weeks[key] = {};
    for (const ex of session.exercises) {
      const vol = ex.sets.reduce((a, s) => a + s.w * s.r, 0);
      weeks[key][ex.muscle] = (weeks[key][ex.muscle] || 0) + vol;
    }
  }
  return weeks;
}

// Per-exercise weight trend: { exerciseId: [{date, weight}] }
export function computeExerciseTrends(history) {
  const trends = {};
  const sorted = [...history].sort((a, b) => a.date.localeCompare(b.date));
  for (const session of sorted) {
    for (const ex of session.exercises) {
      if (!trends[ex.id]) trends[ex.id] = { name: ex.name, muscle: ex.muscle, points: [] };
      const best = Math.max(...ex.sets.map(s => s.w));
      trends[ex.id].points.push({ date: session.date, weight: best });
    }
  }
  return trends;
}

// Streak: consecutive days with at least one workout (counting back from today)
export function computeStreak(history) {
  if (!history.length) return 0;
  const dates = new Set(history.map(h => h.date));
  let streak = 0;
  const d = new Date();
  // allow today or yesterday as starting point
  const todayStr = d.toISOString().slice(0, 10);
  d.setDate(d.getDate() - 1);
  const yestStr = d.toISOString().slice(0, 10);
  let cur = dates.has(todayStr) ? new Date(todayStr) : dates.has(yestStr) ? new Date(yestStr) : null;
  if (!cur) return 0;
  while (true) {
    const s = cur.toISOString().slice(0, 10);
    if (!dates.has(s)) break;
    streak++;
    cur.setDate(cur.getDate() - 1);
  }
  return streak;
}

// Last session for a given templateId
export function getLastSession(history, templateId) {
  return [...history].reverse().find(h => h.templateId === templateId) ?? null;
}

// Previous set data for an exercise in the last session of that template
export function getPrevSets(history, templateId, exerciseId) {
  const last = getLastSession(history, templateId);
  if (!last) return null;
  return last.exercises.find(e => e.id === exerciseId)?.sets ?? null;
}

// Adherence rate based on check-in data
// SCHEDULE maps day-of-week (0=Mon) to workout id or null (rest)
const SCHEDULE_MAP = ['push', 'legs', null, 'pull', 'legs2', null, null];

export function computeAdherence(checkins, numWeeks = 4) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - numWeeks * 7);
  const cutoffStr = cutoff.toISOString().slice(0, 10);

  let scheduled = 0, went = 0, skipped = 0;
  for (const ci of checkins) {
    if (ci.date < cutoffStr) continue;
    const dow = new Date(ci.date + 'T12:00:00').getDay();
    const mon0 = dow === 0 ? 6 : dow - 1;
    if (SCHEDULE_MAP[mon0] !== null) {
      scheduled++;
      if (ci.status === 'went') went++;
      else if (ci.status === 'skipped') skipped++;
    }
  }
  const rate = scheduled > 0 ? Math.round((went / scheduled) * 100) : null;
  return { rate, went, skipped, scheduled };
}

// Streak using check-in records (went/rest = continue, skipped = break)
export function computeCheckinStreak(checkins, history) {
  if (!checkins.length && !history.length) return 0;
  const ciMap = {};
  for (const ci of checkins) ciMap[ci.date] = ci.status;

  let streak = 0;
  const d = new Date();
  const todayStr = d.toISOString().slice(0, 10);
  d.setDate(d.getDate() - 1);
  const yestStr = d.toISOString().slice(0, 10);

  // Start from today or yesterday
  let startDate = ciMap[todayStr] ? new Date(todayStr) : ciMap[yestStr] ? new Date(yestStr) : null;
  if (!startDate) return computeStreak(history); // fallback to workout history

  const cur = new Date(startDate);
  while (true) {
    const s = cur.toISOString().slice(0, 10);
    const dow = cur.getDay();
    const mon0 = dow === 0 ? 6 : dow - 1;
    const isScheduled = SCHEDULE_MAP[mon0] !== null;
    const status = ciMap[s];

    if (isScheduled) {
      if (status === 'went') streak++;
      else if (status === 'rest') streak++; // manually logged rest
      else if (status === 'skipped') break;
      else break; // no record = unknown, stop streak
    } else {
      // rest day always continues streak
      streak++;
    }
    cur.setDate(cur.getDate() - 1);
    if (streak > 365) break; // safety
  }
  return streak;
}
