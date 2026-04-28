import { computePRs, flagPRsInSession, WORKOUT_TEMPLATES, MUSCLE_COLORS } from "../trackerData";

const C = {
  card: "#0f172a", border: "#1e2d45", accent: "#3b82f6",
  text: "#e2e8f0", muted: "#64748b", green: "#22c55e", gold: "#f59e0b",
};

export default function History({ history }) {
  const prs = computePRs(history);
  const sorted = [...history].sort((a, b) => b.date.localeCompare(a.date));

  if (!sorted.length) {
    return (
      <div style={{ padding: "60px 16px", textAlign: "center" }}>
        <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, color: C.muted }}>NO WORKOUTS YET</p>
        <p style={{ fontSize: 13, color: C.muted }}>Complete your first session to see history.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px 16px 100px", maxWidth: 480, margin: "0 auto" }}>
      <p style={{ margin: "0 0 14px", fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
        {sorted.length} SESSIONS LOGGED
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {sorted.map(session => {
          const prFlags = flagPRsInSession(session, prs);
          const template = WORKOUT_TEMPLATES.find(t => t.id === session.templateId);
          const totalSets = session.exercises.reduce((a, ex) => a + ex.sets.length, 0);
          const dateObj = new Date(session.date + "T12:00:00");
          const dateStr = dateObj.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" });

          return (
            <div key={session.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 16px", borderLeft: `3px solid ${template?.color ?? C.accent}` }}>
              {/* Header row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div>
                  <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 18, color: C.text }}>{session.label.toUpperCase()}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 12, color: C.muted }}>{dateStr}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 16, color: C.accent }}>{session.duration}m</p>
                  <p style={{ margin: 0, fontSize: 11, color: C.muted }}>{totalSets} sets</p>
                </div>
              </div>

              {/* Exercise pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {session.exercises.map(ex => {
                  const isPR = prFlags.has(ex.id);
                  const color = MUSCLE_COLORS[ex.muscle] ?? C.accent;
                  return (
                    <span
                      key={ex.id}
                      style={{
                        fontSize: 11, padding: "3px 8px", borderRadius: 99,
                        background: `${color}18`, color,
                        border: isPR ? `1px solid ${C.gold}` : `1px solid ${color}40`,
                        fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600,
                        display: "flex", alignItems: "center", gap: 4,
                      }}
                    >
                      {isPR && <span title="Personal Record">🏆</span>}
                      {ex.name}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
