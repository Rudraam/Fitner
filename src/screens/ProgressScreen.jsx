import { computeWeeklyVolume, computeExerciseTrends, computePRs, MUSCLE_COLORS } from "../trackerData";

const C = {
  card: "#0f172a", border: "#1e2d45", accent: "#3b82f6",
  text: "#e2e8f0", muted: "#64748b", green: "#22c55e", gold: "#f59e0b",
};

// Inline SVG sparkline
function Sparkline({ points, color = "#3b82f6", width = 120, height = 36 }) {
  if (points.length < 2) return <span style={{ fontSize: 11, color: C.muted }}>Not enough data</span>;
  const vals = points.map(p => p.weight);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const W = width, H = height, pad = 4;
  const xs = points.map((_, i) => pad + (i / (points.length - 1)) * (W - pad * 2));
  const ys = vals.map(v => H - pad - ((v - min) / range) * (H - pad * 2));
  const d = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  return (
    <svg width={W} height={H} style={{ overflow: "visible" }}>
      <path d={d} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={xs.at(-1)} cy={ys.at(-1)} r={3} fill={color} />
    </svg>
  );
}

export default function ProgressScreen({ history }) {
  const weeklyVol = computeWeeklyVolume(history);
  const trends = computeExerciseTrends(history);
  const prs = computePRs(history);

  // Latest week volume by muscle
  const weeks = Object.keys(weeklyVol).sort();
  const latestWeek = weeks.at(-1);
  const muscleVol = latestWeek ? weeklyVol[latestWeek] : {};
  const maxVol = Math.max(...Object.values(muscleVol), 1);
  const muscles = Object.entries(muscleVol).sort((a, b) => b[1] - a[1]);

  // Exercises with at least 2 data points
  const trendList = Object.entries(trends)
    .filter(([, t]) => t.points.length >= 2)
    .sort((a, b) => b[1].points.length - a[1].points.length);

  return (
    <div style={{ padding: "20px 16px 100px", maxWidth: 480, margin: "0 auto" }}>
      {/* Weekly Volume Chart */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px", marginBottom: 20 }}>
        <p style={{ margin: "0 0 4px", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 16, color: C.text }}>WEEKLY VOLUME BY MUSCLE</p>
        <p style={{ margin: "0 0 14px", fontSize: 11, color: C.muted }}>{latestWeek ?? "No data"} · lbs × reps</p>
        {muscles.length === 0 ? (
          <p style={{ color: C.muted, fontSize: 13 }}>No data yet.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {muscles.map(([muscle, vol]) => {
              const color = MUSCLE_COLORS[muscle] ?? C.accent;
              const pct = (vol / maxVol) * 100;
              return (
                <div key={muscle}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 13, color }}>{muscle}</span>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, color: C.muted }}>{vol.toLocaleString()}</span>
                  </div>
                  <div style={{ background: "#1e2d45", borderRadius: 99, height: 8 }}>
                    <div style={{ width: `${pct}%`, background: color, borderRadius: 99, height: "100%", transition: "width 0.5s" }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Per-Exercise Sparklines */}
      <p style={{ margin: "0 0 12px", fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
        EXERCISE TRENDS
      </p>
      {trendList.length === 0 ? (
        <p style={{ color: C.muted, fontSize: 13 }}>Complete more workouts to see trends.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {trendList.map(([id, trend]) => {
            const pr = prs[id];
            const color = MUSCLE_COLORS[trend.muscle] ?? C.accent;
            const latest = trend.points.at(-1);
            const prev = trend.points.at(-2);
            const delta = prev ? +(latest.weight - prev.weight).toFixed(1) : 0;
            return (
              <div key={id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 14px" }}>
                <p style={{ margin: "0 0 2px", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 14, color: C.text, lineHeight: 1.2 }}>{trend.name}</p>
                <span style={{ fontSize: 10, color, background: `${color}18`, borderRadius: 4, padding: "1px 5px", fontFamily: "'Barlow Condensed', sans-serif" }}>{trend.muscle}</span>

                <div style={{ margin: "10px 0 6px" }}>
                  <Sparkline points={trend.points} color={color} width={120} height={36} />
                </div>

                {pr && pr.weight > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <p style={{ margin: 0, fontSize: 10, color: C.gold }}>🏆 PR</p>
                      <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 20, color: C.gold, lineHeight: 1 }}>{pr.weight} lbs</p>
                      <p style={{ margin: 0, fontSize: 10, color: C.muted }}>{pr.reps} reps · {pr.date}</p>
                    </div>
                    {delta !== 0 && (
                      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 14, color: delta > 0 ? C.green : "#ef4444" }}>
                        {delta > 0 ? "▲" : "▼"} {Math.abs(delta)}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
