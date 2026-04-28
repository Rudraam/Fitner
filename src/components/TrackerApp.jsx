import { useState, useEffect } from "react";
import { loadTrackerState, saveTrackerState } from "../trackerData";
import TrackerDashboard from "../screens/TrackerDashboard";
import WorkoutLogger from "../screens/WorkoutLogger";
import History from "../screens/History";
import ProgressScreen from "../screens/ProgressScreen";
import MealPlanScreen from "../screens/MealPlanScreen";

const C = {
  bg: "#0a0f1e", nav: "#0d1526", border: "#1e2d45",
  accent: "#3b82f6", text: "#e2e8f0", muted: "#64748b",
};

const NAV = [
  { id: "dashboard", label: "Home",     icon: "⚡" },
  { id: "workout",   label: "Workout",  icon: "🏋️" },
  { id: "meals",     label: "Meals",    icon: "🥗" },
  { id: "history",   label: "History",  icon: "📋" },
  { id: "progress",  label: "Progress", icon: "📈" },
];

export default function TrackerApp() {
  const [tab, setTab] = useState("dashboard");
  const [state, setState] = useState(() => loadTrackerState());
  const [activeWorkout, setActiveWorkout] = useState(null);

  useEffect(() => { saveTrackerState(state); }, [state]);

  function handleStartWorkout(templateId) {
    setActiveWorkout(templateId);
    setTab("workout");
  }

  function handleFinishWorkout(session) {
    setState(prev => ({ ...prev, history: [...prev.history, session] }));
    setActiveWorkout(null);
    setTab("history");
  }

  function handleDiscard() {
    setActiveWorkout(null);
    setTab("dashboard");
  }

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Barlow Condensed', sans-serif" }}>
      <div style={{ paddingBottom: 64 }}>
        {tab === "dashboard" && !activeWorkout && (
          <TrackerDashboard history={state.history} onStartWorkout={handleStartWorkout} />
        )}
        {tab === "workout" && activeWorkout && (
          <WorkoutLogger
            templateId={activeWorkout}
            history={state.history}
            onFinish={handleFinishWorkout}
            onDiscard={handleDiscard}
          />
        )}
        {tab === "workout" && !activeWorkout && (
          <div style={{ padding: "60px 16px", textAlign: "center" }}>
            <p style={{ fontSize: 22, color: C.muted }}>NO ACTIVE WORKOUT</p>
            <p style={{ fontSize: 13, color: C.muted }}>Start one from the Dashboard.</p>
            <button
              onClick={() => setTab("dashboard")}
              style={{ marginTop: 16, padding: "10px 24px", background: C.accent, border: "none", borderRadius: 8, color: "#fff", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 16, cursor: "pointer" }}
            >
              GO TO DASHBOARD
            </button>
          </div>
        )}
        {tab === "meals"    && <MealPlanScreen />}
        {tab === "history"  && <History history={state.history} />}
        {tab === "progress" && <ProgressScreen history={state.history} />}
      </div>

      {/* Bottom Nav */}
      <nav style={{
        position: "fixed", bottom: 0, left: 0, right: 0, height: 60,
        background: C.nav, borderTop: `1px solid ${C.border}`,
        display: "flex", zIndex: 50,
      }}>
        {NAV.map(n => {
          const active = tab === n.id;
          return (
            <button
              key={n.id}
              onClick={() => { if (n.id !== "workout" || !activeWorkout) setTab(n.id); else setTab("workout"); }}
              style={{
                flex: 1, background: "none", border: "none", cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1,
                color: active ? C.accent : C.muted,
                borderTop: active ? `2px solid ${C.accent}` : "2px solid transparent",
                transition: "color 0.15s", position: "relative",
              }}
            >
              <span style={{ fontSize: 16 }}>{n.icon}</span>
              <span style={{ fontSize: 9, fontWeight: active ? 700 : 400, letterSpacing: "0.05em" }}>{n.label.toUpperCase()}</span>
              {n.id === "workout" && activeWorkout && (
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", position: "absolute", top: 6, right: "calc(50% - 12px)" }} />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
