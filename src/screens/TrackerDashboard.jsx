import { WORKOUT_TEMPLATES, TRACKER_PROFILE, computePRs, computeStreak, MUSCLE_COLORS } from "../trackerData";
const C = {
  bg: "#0a0f1e", card: "#0f172a", border: "#1e2d45",
  accent: "#3b82f6", text: "#e2e8f0", muted: "#64748b",
  green: "#22c55e", gold: "#f59e0b",
};

const QUOTES = [
  { text: "The body achieves what the mind believes.", author: "Napoleon Hill" },
  { text: "No pain, no gain. Shut up and train.", author: "Martina Navratilova" },
  { text: "Your only limit is you.", author: "Unknown" },
  { text: "Push harder than yesterday if you want a different tomorrow.", author: "Vincent Williams Jr." },
  { text: "Sweat is just fat crying.", author: "Unknown" },
  { text: "Train insane or remain the same.", author: "Jillian Michaels" },
  { text: "The pain you feel today will be the strength you feel tomorrow.", author: "Arnold Schwarzenegger" },
  { text: "Don't wish for it. Work for it.", author: "Unknown" },
  { text: "Strive for progress, not perfection.", author: "Unknown" },
  { text: "It never gets easier. You just get stronger.", author: "Unknown" },
  { text: "Fall down seven times, get up eight.", author: "Japanese Proverb" },
  { text: "Champions aren't made in gyms. They're made from something inside.", author: "Muhammad Ali" },
  { text: "The difference between try and triumph is a little umph.", author: "Marvin Phillips" },
  { text: "Success starts with self-discipline.", author: "Unknown" },
  { text: "Be stronger than your excuses.", author: "Unknown" },
  { text: "One rep at a time. One day at a time.", author: "Unknown" },
];

function getWeeklyQuote() {
  const d = new Date();
  const jan1 = new Date(d.getFullYear(), 0, 1);
  const wk = Math.ceil(((d - jan1) / 86400000 + jan1.getDay() + 1) / 7);
  return QUOTES[wk % QUOTES.length];
}

function MusclePill({ muscle }) {
  const color = MUSCLE_COLORS[muscle] ?? C.accent;
  return (
    <span style={{
      fontSize: 10, padding: "2px 6px", borderRadius: 99,
      background: `${color}20`, color, border: `1px solid ${color}40`,
      fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600,
      whiteSpace: "nowrap",
    }}>
      {muscle}
    </span>
  );
}

export default function TrackerDashboard({ history, onStartWorkout }) {
  const prs = computePRs(history);
  const streak = computeStreak(history);
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const weekStr = weekStart.toISOString().slice(0, 10);
  const thisWeek = history.filter(h => h.date >= weekStr).length;

  const topPRs = Object.values(prs)
    .filter(p => p.weight > 0)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3);

  const { currentWeight, goalWeight, startDate, timelineWeeks } = TRACKER_PROFILE;
  const startW = 180;
  const lost = +(startW - currentWeight).toFixed(1);
  const toGo = +(currentWeight - goalWeight).toFixed(1);
  const pct = Math.min(100, Math.max(0, Math.round((lost / (startW - goalWeight)) * 100)));
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + timelineWeeks * 7);
  const quote = getWeeklyQuote();

  return (
    <div style={{ padding: "12px 14px 80px", maxWidth: 480, margin: "0 auto" }}>

      {/* Weekly Quote */}
      <div style={{
        background: `linear-gradient(135deg, #0f1f3d, #0f172a)`,
        border: `1px solid ${C.accent}30`,
        borderLeft: `3px solid ${C.accent}`,
        borderRadius: 10, padding: "10px 14px", marginBottom: 12,
      }}>
        <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontStyle: "italic", fontSize: 15, color: C.text, lineHeight: 1.35 }}>
          "{quote.text}"
        </p>
        <p style={{ margin: "4px 0 0", fontSize: 11, color: C.muted }}>— {quote.author}</p>
      </div>

      {/* Goal Bar */}
      <div style={{
        background: C.card, border: `1px solid ${C.border}`,
        borderRadius: 10, padding: "10px 14px", marginBottom: 10,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, color: C.text }}>
            BODY RECOMP · {currentWeight} → {goalWeight} LBS
          </span>
          <span style={{ fontSize: 11, color: C.muted }}>
            {endDate.toLocaleDateString("en-CA", { month: "short", day: "numeric" })}
          </span>
        </div>
        <div style={{ background: "#1e2d45", borderRadius: 99, height: 5 }}>
          <div style={{ width: `${pct}%`, background: `linear-gradient(90deg,${C.accent},#22d3ee)`, borderRadius: 99, height: "100%", transition: "width 0.5s" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 10, color: C.muted }}>
          <span>{lost} lbs lost</span><span>{toGo} lbs to go · {pct}%</span>
        </div>
      </div>

      {/* Stats — compact 3-col */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 10 }}>
        {[
          { label: "Streak",    value: streak,          sub: "days 🔥", color: C.gold },
          { label: "This Week", value: thisWeek,         sub: "sessions", color: C.accent },
          { label: "Total",     value: history.length,  sub: "workouts", color: C.green },
        ].map(s => (
          <div key={s.label} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "8px 10px", textAlign: "center" }}>
            <p style={{ margin: 0, fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "'Barlow Condensed', sans-serif" }}>{s.label}</p>
            <p style={{ margin: "2px 0 1px", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 28, color: s.color, lineHeight: 1 }}>{s.value}</p>
            <p style={{ margin: 0, fontSize: 10, color: C.muted }}>{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick Launch — 2×2 grid */}
      <p style={{ margin: "0 0 7px", fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'Barlow Condensed', sans-serif" }}>START WORKOUT</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
        {WORKOUT_TEMPLATES.map(t => (
          <button
            key={t.id}
            onClick={() => onStartWorkout(t.id)}
            style={{
              background: C.card, border: `1px solid ${C.border}`,
              borderTop: `3px solid ${t.color}`,
              borderRadius: 10, padding: "10px 12px",
              cursor: "pointer", textAlign: "left",
              transition: "background 0.15s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#162032"}
            onMouseLeave={e => e.currentTarget.style.background = C.card}
          >
            <p style={{ margin: "0 0 5px", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, color: C.text, lineHeight: 1.2 }}>{t.label}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {t.muscles.map(m => <MusclePill key={m} muscle={m} />)}
            </div>
          </button>
        ))}
      </div>

      {/* Top PRs — compact */}
      <p style={{ margin: "0 0 7px", fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'Barlow Condensed', sans-serif" }}>TOP PERSONAL RECORDS</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {topPRs.map((pr, i) => (
          <div key={pr.name} style={{
            background: C.card, border: `1px solid ${C.border}`,
            borderRadius: 10, padding: "9px 12px",
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <span style={{ fontSize: 18, width: 22, flexShrink: 0 }}>
              {i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 14, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{pr.name}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 3 }}>
                <MusclePill muscle={pr.muscle} />
                <span style={{ fontSize: 10, color: C.muted }}>{pr.date}</span>
              </div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 20, color: C.accent, lineHeight: 1 }}>{pr.weight}<span style={{ fontSize: 11, color: C.muted, marginLeft: 2 }}>lbs</span></p>
              <p style={{ margin: 0, fontSize: 10, color: C.muted }}>{pr.reps} reps</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
