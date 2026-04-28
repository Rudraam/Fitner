import { weeklyState, PROFILE, getRecommendedWorkout, getWeightProgress, getCurrentCorrective } from "../weeklyState";
import StatCard from "./StatCard";

const TAG_COLORS = { main: "#6366f1", corrective: "#a855f7" };

function ExerciseRow({ ex }) {
  const color = TAG_COLORS[ex.tag] ?? "#6366f1";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid #1e293b" }}>
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
      <span style={{ flex: 1, fontSize: 14 }}>{ex.name}</span>
      <span className="font-data" style={{ color: "#94a3b8", fontSize: 13 }}>
        {ex.sets}×{ex.reps}
        {ex.weight > 0 && <span style={{ color: color, marginLeft: 6 }}>{ex.weight}{ex.unit}</span>}
      </span>
    </div>
  );
}

export default function Dashboard() {
  const s = weeklyState;
  const recommended = getRecommendedWorkout(s);
  const { delta, latest } = getWeightProgress(s);
  const currentKg = s.weightLog.at(-1)?.kg ?? PROFILE.startWeight;
  const lost = +(PROFILE.startWeight - currentKg).toFixed(1);
  const toGo = +(currentKg - PROFILE.goalWeight).toFixed(1);
  const pct = Math.min(100, Math.max(0, Math.round((lost / (PROFILE.startWeight - PROFILE.goalWeight)) * 100)));
  const corrective = getCurrentCorrective(s);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px" }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 className="font-data" style={{ margin: 0, fontSize: 36, fontWeight: 700, color: "#e2e8f0", letterSpacing: 1 }}>
          POLARIS <span style={{ color: "#6366f1" }}>FITNESS</span>
        </h1>
        <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
          Week {s.week} of {PROFILE.timelineWeeks} · Body Recomposition · {PROFILE.targetCalories} kcal/day
        </p>
      </div>

      {/* Stat Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 28 }}>
        <StatCard label="Current Weight" value={`${currentKg}kg`} sub={`Started at ${PROFILE.startWeight}kg`} accent="#22d3ee" />
        <StatCard label="Lost So Far"    value={`${lost}kg`}       sub={`${toGo}kg to goal`}                  accent="#4ade80" />
        <StatCard label="Week Progress"  value={`${pct}%`}         sub={`${s.week}/${PROFILE.timelineWeeks} weeks`} accent="#6366f1" />
        <StatCard label="Weekly Δ"       value={delta > 0 ? `+${delta}` : `${delta}kg`} sub="vs last weigh-in" accent={delta <= 0 ? "#4ade80" : "#f87171"} />
      </div>

      {/* Progress Bar */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b", marginBottom: 6 }}>
          <span>Journey to {PROFILE.goalWeight}kg</span><span>{pct}%</span>
        </div>
        <div style={{ background: "#1e293b", borderRadius: 99, height: 8 }}>
          <div style={{ width: `${pct}%`, background: "linear-gradient(90deg,#6366f1,#22d3ee)", borderRadius: 99, height: "100%", transition: "width 0.6s ease" }} />
        </div>
      </div>

      {/* Recommended Workout */}
      <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 className="font-data" style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#e2e8f0", letterSpacing: 0.5 }}>
            {recommended ? "⚡ TODAY'S WORKOUT" : "🔋 REST DAY"}
          </h2>
          {recommended && (
            <span style={{ background: "#6366f120", color: "#6366f1", borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 600 }}>
              {recommended.day.split("—")[0].trim()}
            </span>
          )}
        </div>
        {recommended ? (
          <>
            <p style={{ margin: "0 0 12px", color: "#94a3b8", fontSize: 13 }}>{recommended.day}</p>
            {recommended.exercises.map((ex, i) => <ExerciseRow key={i} ex={ex} />)}
          </>
        ) : (
          <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>Active recovery — stretch, walk, or mobility work. Next session tomorrow.</p>
        )}
      </div>

      {/* Corrective Cycle Badge */}
      <div style={{ background: "#a855f715", border: "1px solid #a855f740", borderRadius: 12, padding: "14px 20px" }}>
        <p style={{ margin: "0 0 4px", fontSize: 11, color: "#a855f7", textTransform: "uppercase", letterSpacing: 1 }}>
          Corrective Cycle {s.correctiveCycle + 1} / 4
        </p>
        <p className="font-data" style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: "#e2e8f0" }}>{corrective.label}</p>
        <p style={{ margin: 0, fontSize: 13, color: "#94a3b8" }}>{corrective.focus}</p>
      </div>
    </div>
  );
}
