import { useState, useEffect, useRef } from "react";
import { WORKOUT_TEMPLATES, ALL_EXERCISES, WARMUP, COOLDOWN, getPrevSets } from "../trackerData";

const C = {
  bg: "#0a0f1e", card: "#0f172a", border: "#1e2d45",
  accent: "#3b82f6", text: "#e2e8f0", muted: "#64748b",
  green: "#22c55e", red: "#ef4444", gold: "#f59e0b",
};
const S = {
  card: { background: C.card, border: `1px solid ${C.border}`, borderRadius: 12 },
  label: { margin: 0, fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'Barlow Condensed', sans-serif" },
  input: {
    background: "#162032", border: `1px solid ${C.border}`, borderRadius: 6,
    color: C.text, fontSize: 15, fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 600, textAlign: "center", width: 56, padding: "5px 4px", outline: "none",
  },
};

function fmt(s) {
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const sec = String(s % 60).padStart(2, "0");
  return `${m}:${sec}`;
}

function buildSession(template, history) {
  return template.exercises.map(ex => {
    const prev = getPrevSets(history, template.id, ex.id) ?? [];
    const defaultSets = Array.from({ length: 3 }, (_, i) => ({
      weight: prev[i]?.w ?? ex.defaultWeight,
      reps: prev[i]?.r ?? ex.defaultReps,
      done: false,
    }));
    return { ...ex, sets: defaultSets, prevSets: prev };
  });
}

export default function WorkoutLogger({ templateId, history, onFinish, onDiscard }) {
  const template = WORKOUT_TEMPLATES.find(t => t.id === templateId);
  const [exercises, setExercises] = useState(() => buildSession(template, history));
  const [elapsed, setElapsed] = useState(0);
  const [showPicker, setShowPicker] = useState(false);
  const [warmupDone, setWarmupDone] = useState(Array(WARMUP.length).fill(false));
  const [cooldownDone, setCooldownDone] = useState(Array(COOLDOWN.length).fill(false));
  const timerRef = useRef(null);
  const today = new Date().toLocaleDateString("en-CA", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  function updateSet(exIdx, setIdx, field, val) {
    setExercises(prev => {
      const next = prev.map((ex, ei) => ei !== exIdx ? ex : {
        ...ex,
        sets: ex.sets.map((s, si) => si !== setIdx ? s : { ...s, [field]: field === "done" ? val : Number(val) || 0 }),
      });
      return next;
    });
  }

  function addSet(exIdx) {
    setExercises(prev => prev.map((ex, ei) => ei !== exIdx ? ex : {
      ...ex,
      sets: [...ex.sets, { weight: ex.sets.at(-1)?.weight ?? 0, reps: ex.sets.at(-1)?.reps ?? 10, done: false }],
    }));
  }

  function addExercise(ex) {
    setExercises(prev => [...prev, {
      ...ex,
      sets: [{ weight: ex.defaultWeight, reps: ex.defaultReps, done: false }],
      prevSets: [],
    }]);
    setShowPicker(false);
  }

  function handleFinish() {
    const session = {
      id: `s_${Date.now()}`,
      templateId: template.id,
      label: template.label,
      date: new Date().toISOString().slice(0, 10),
      duration: Math.round(elapsed / 60),
      exercises: exercises.map(ex => ({
        id: ex.id, name: ex.name, muscle: ex.muscle,
        sets: ex.sets.filter(s => s.done).map(s => ({ w: s.weight, r: s.reps })),
      })).filter(ex => ex.sets.length > 0),
    };
    onFinish(session);
  }

  const totalSets = exercises.reduce((a, ex) => a + ex.sets.length, 0);
  const doneSets = exercises.reduce((a, ex) => a + ex.sets.filter(s => s.done).length, 0);

  return (
    <div style={{ padding: "0 0 100px", maxWidth: 480, margin: "0 auto", position: "relative" }}>
      {/* Sticky Header */}
      <div style={{ position: "sticky", top: 0, zIndex: 20, background: C.bg, borderBottom: `1px solid ${C.border}`, padding: "12px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 20, color: C.text }}>{template.label.toUpperCase()}</p>
            <p style={{ margin: 0, fontSize: 12, color: C.muted }}>{today}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 28, color: C.accent }}>{fmt(elapsed)}</p>
            <p style={{ margin: 0, fontSize: 11, color: C.muted }}>{doneSets}/{totalSets} sets</p>
          </div>
        </div>
        {/* Progress bar */}
        <div style={{ background: "#1e2d45", borderRadius: 99, height: 4, marginTop: 8 }}>
          <div style={{ width: `${totalSets ? (doneSets / totalSets) * 100 : 0}%`, background: C.accent, borderRadius: 99, height: "100%", transition: "width 0.3s" }} />
        </div>
      </div>

      <div style={{ padding: "16px 16px 0" }}>
        {/* Warmup */}
        <Section title="WARMUP" color="#22d3ee">
          {WARMUP.map((item, i) => (
            <CheckRow key={i} label={item} done={warmupDone[i]} onToggle={() => setWarmupDone(p => p.map((v, j) => j === i ? !v : v))} />
          ))}
        </Section>

        {/* Exercises */}
        {exercises.map((ex, exIdx) => {
          const allDone = ex.sets.every(s => s.done);
          return (
            <div key={`${ex.id}_${exIdx}`} style={{ ...S.card, padding: "14px 14px 10px", marginBottom: 12, borderLeft: `3px solid ${allDone ? C.green : template.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div>
                  <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 17, color: allDone ? C.green : C.text }}>{ex.name}</p>
                  <span style={{ fontSize: 11, color: C.muted, background: "#1e2d45", borderRadius: 4, padding: "2px 6px" }}>{ex.muscle}</span>
                </div>
              </div>

              {/* Set Table */}
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ color: C.muted, fontSize: 11, fontFamily: "'Barlow Condensed', sans-serif", textTransform: "uppercase" }}>
                      <th style={{ textAlign: "left", padding: "4px 6px 6px 0", fontWeight: 600 }}>Set</th>
                      <th style={{ textAlign: "center", padding: "4px 6px 6px", fontWeight: 600 }}>Prev</th>
                      <th style={{ textAlign: "center", padding: "4px 6px 6px", fontWeight: 600 }}>lbs</th>
                      <th style={{ textAlign: "center", padding: "4px 6px 6px", fontWeight: 600 }}>Reps</th>
                      <th style={{ textAlign: "center", padding: "4px 0 6px 6px", fontWeight: 600 }}>✓</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ex.sets.map((set, si) => {
                      const prev = ex.prevSets?.[si];
                      return (
                        <tr key={si} style={{ background: set.done ? "#0d2a1a" : "transparent", borderRadius: 6, transition: "background 0.2s" }}>
                          <td style={{ padding: "5px 6px 5px 0", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, color: set.done ? C.green : C.muted }}>{si + 1}</td>
                          <td style={{ padding: "5px 6px", textAlign: "center", fontSize: 12, color: C.muted }}>
                            {prev ? `${prev.w}×${prev.r}` : "—"}
                          </td>
                          <td style={{ padding: "5px 4px", textAlign: "center" }}>
                            <input
                              type="number" value={set.weight || ""}
                              onChange={e => updateSet(exIdx, si, "weight", e.target.value)}
                              style={{ ...S.input, color: set.done ? C.green : C.text }}
                              min={0}
                            />
                          </td>
                          <td style={{ padding: "5px 4px", textAlign: "center" }}>
                            <input
                              type="number" value={set.reps || ""}
                              onChange={e => updateSet(exIdx, si, "reps", e.target.value)}
                              style={{ ...S.input, color: set.done ? C.green : C.text }}
                              min={0}
                            />
                          </td>
                          <td style={{ padding: "5px 0 5px 6px", textAlign: "center" }}>
                            <button
                              onClick={() => updateSet(exIdx, si, "done", !set.done)}
                              style={{
                                width: 30, height: 30, borderRadius: 6, border: `2px solid ${set.done ? C.green : C.border}`,
                                background: set.done ? C.green : "transparent", cursor: "pointer",
                                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                                transition: "all 0.15s",
                              }}
                            >
                              {set.done ? <span style={{ color: "#fff" }}>✓</span> : null}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <button
                onClick={() => addSet(exIdx)}
                style={{ marginTop: 8, background: "none", border: `1px dashed ${C.border}`, borderRadius: 6, color: C.muted, fontSize: 12, padding: "5px 12px", cursor: "pointer", width: "100%", fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                + ADD SET
              </button>
            </div>
          );
        })}

        {/* Add Exercise */}
        <button
          onClick={() => setShowPicker(p => !p)}
          style={{ width: "100%", padding: "12px", background: "none", border: `1px dashed ${C.accent}`, borderRadius: 10, color: C.accent, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, cursor: "pointer", marginBottom: 12 }}
        >
          + ADD EXERCISE
        </button>

        {/* Exercise Picker (inline bottom sheet) */}
        {showPicker && (
          <div style={{ ...S.card, marginBottom: 16, overflow: "hidden" }}>
            <p style={{ margin: 0, padding: "10px 14px", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, color: C.muted, borderBottom: `1px solid ${C.border}` }}>SELECT EXERCISE</p>
            {ALL_EXERCISES.map(ex => (
              <button
                key={ex.id}
                onClick={() => addExercise(ex)}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "10px 14px", background: "none", border: "none", borderBottom: `1px solid ${C.border}`, cursor: "pointer", textAlign: "left" }}
                onMouseEnter={e => e.currentTarget.style.background = "#162032"}
                onMouseLeave={e => e.currentTarget.style.background = "none"}
              >
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 15, color: C.text }}>{ex.name}</span>
                <span style={{ fontSize: 11, color: C.muted, background: "#1e2d45", borderRadius: 4, padding: "2px 6px" }}>{ex.muscle}</span>
              </button>
            ))}
          </div>
        )}

        {/* Cooldown */}
        <Section title="COOLDOWN" color="#a855f7">
          {COOLDOWN.map((item, i) => (
            <CheckRow key={i} label={item} done={cooldownDone[i]} onToggle={() => setCooldownDone(p => p.map((v, j) => j === i ? !v : v))} />
          ))}
        </Section>

        {/* Finish / Discard */}
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button
            onClick={handleFinish}
            style={{ flex: 1, padding: "14px", background: C.accent, border: "none", borderRadius: 10, color: "#fff", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 18, cursor: "pointer" }}
          >
            FINISH WORKOUT
          </button>
          <button
            onClick={onDiscard}
            style={{ padding: "14px 18px", background: "none", border: `1px solid ${C.red}`, borderRadius: 10, color: C.red, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, cursor: "pointer" }}
          >
            DISCARD
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, color, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginBottom: 12, background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
      <button
        onClick={() => setOpen(p => !p)}
        style={{ width: "100%", padding: "12px 14px", background: "none", border: "none", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
      >
        <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, color, letterSpacing: "0.08em" }}>{title}</span>
        <span style={{ color: C.muted, fontSize: 14 }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && <div style={{ padding: "0 14px 12px", borderTop: `1px solid ${C.border}` }}>{children}</div>}
    </div>
  );
}

function CheckRow({ label, done, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", cursor: "pointer", borderBottom: `1px solid ${C.border}` }}
    >
      <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${done ? C.green : C.border}`, background: done ? C.green : "transparent", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#fff", transition: "all 0.15s" }}>
        {done ? "✓" : ""}
      </div>
      <span style={{ fontSize: 13, color: done ? C.green : C.text, textDecoration: done ? "line-through" : "none" }}>{label}</span>
    </div>
  );
}
