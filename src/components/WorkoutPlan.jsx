import { weeklyState, getCurrentCorrective } from "../weeklyState";

const TAG_STYLE = {
  main:       { bg: "#6366f115", color: "#6366f1", dot: "#6366f1" },
  corrective: { bg: "#a855f715", color: "#a855f7", dot: "#a855f7" },
};

function ExerciseRow({ ex }) {
  const s = TAG_STYLE[ex.tag] ?? TAG_STYLE.main;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", background: s.bg, borderRadius: 8, marginBottom: 6 }}>
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.dot, flexShrink: 0 }} />
      <span style={{ flex: 1, fontSize: 14, color: "#e2e8f0" }}>{ex.name}</span>
      <span className="font-data" style={{ color: s.color, fontSize: 13, fontWeight: 600 }}>
        {ex.sets}×{ex.reps}
        {ex.weight > 0 && <span style={{ color: "#94a3b8", marginLeft: 6, fontWeight: 400 }}>{ex.weight} {ex.unit}</span>}
        {ex.weight === 0 && ex.unit !== "BW" && <span style={{ color: "#64748b", marginLeft: 6, fontWeight: 400 }}>{ex.unit}</span>}
      </span>
    </div>
  );
}

export default function WorkoutPlan() {
  const s = weeklyState;
  const corrective = getCurrentCorrective(s);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 className="font-data" style={{ margin: 0, fontSize: 28, fontWeight: 700, color: "#e2e8f0" }}>
          WEEK {s.week} — 4-DAY SPLIT
        </h2>
        <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>Mon / Tue / Thu / Fri · Progressive Overload Applied</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: 16 }}>
        {s.workoutDays.map((day, di) => (
          <div key={di} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 20 }}>
            <h3 className="font-data" style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 700, color: "#6366f1", letterSpacing: 0.5 }}>
              {day.day}
            </h3>
            {day.exercises.map((ex, ei) => <ExerciseRow key={ei} ex={ex} />)}
          </div>
        ))}
      </div>

      {/* Corrective Legend */}
      <div style={{ marginTop: 20, display: "flex", gap: 20, fontSize: 12, color: "#64748b" }}>
        <span><span style={{ color: "#6366f1" }}>●</span> Main Exercise</span>
        <span><span style={{ color: "#a855f7" }}>●</span> Corrective — {corrective.label}</span>
      </div>
    </div>
  );
}
