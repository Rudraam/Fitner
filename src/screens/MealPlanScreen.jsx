import { useState } from "react";
import { MEAL_PLAN, MACRO_TARGETS, GROCERY_LIST, GROCERY_BUDGET, GROCERY_CURRENCY, MEAL_PREP } from "../mealData";

const C = {
  bg: "#0a0f1e", card: "#0f172a", border: "#1e2d45",
  accent: "#3b82f6", text: "#e2e8f0", muted: "#64748b",
  green: "#22c55e", gold: "#f59e0b", red: "#f87171", purple: "#a855f7",
};

const MEAL_META = {
  Breakfast: { color: "#f59e0b", icon: "🌅" },
  Lunch:     { color: "#22c55e", icon: "☀️"  },
  Snack:     { color: "#22d3ee", icon: "⚡"  },
  Dinner:    { color: "#a855f7", icon: "🌙"  },
};

const WORKOUT_COLORS = {
  "Day A — Push":           "#3b82f6",
  "Day B — Legs":           "#a855f7",
  "Day C — Pull":           "#22d3ee",
  "Day D — Legs+Core":      "#f59e0b",
  "Rest Day":               "#64748b",
  "Rest Day + Meal Prep":   "#22c55e",
};

function MacroBar({ value, max, color }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div style={{ background: "#1e2d45", borderRadius: 99, height: 4, flex: 1 }}>
      <div style={{ width: `${pct}%`, background: color, borderRadius: 99, height: "100%", transition: "width 0.4s" }} />
    </div>
  );
}

function MealCard({ meal, kcalTarget, protTarget }) {
  const [open, setOpen] = useState(false);
  const meta = MEAL_META[meal.type];
  const kcalPct = Math.round((meal.kcal / kcalTarget) * 100);
  const protPct = Math.round((meal.protein / protTarget) * 100);

  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden", marginBottom: 8 }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: "10px 12px", textAlign: "left" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 16 }}>{meta.icon}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2, flexWrap: "wrap" }}>
              <span style={{ fontSize: 10, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, color: meta.color, textTransform: "uppercase", letterSpacing: "0.06em" }}>{meal.type}</span>
              <span style={{ fontSize: 10, color: C.muted }}>· {meal.prep} min</span>
              {meal.repeat && (
                <span style={{ fontSize: 9, color: "#22d3ee", background: "#22d3ee15", border: "1px solid #22d3ee30", borderRadius: 4, padding: "1px 5px", fontFamily: "'Barlow Condensed', sans-serif" }}>
                  🔁 {meal.repeat}
                </span>
              )}
            </div>
            <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, color: C.text, lineHeight: 1.2 }}>{meal.name}</p>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, color: C.gold, lineHeight: 1 }}>{meal.kcal}<span style={{ fontSize: 10, color: C.muted, marginLeft: 2 }}>kcal</span></p>
            <p style={{ margin: 0, fontSize: 11, color: C.green }}>{meal.protein}g prot</p>
          </div>
          <span style={{ color: C.muted, fontSize: 12, marginLeft: 4 }}>{open ? "▲" : "▼"}</span>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 6 }}>
          <span style={{ fontSize: 9, color: C.muted, width: 28, flexShrink: 0 }}>KCAL</span>
          <MacroBar value={meal.kcal} max={kcalTarget} color={C.gold} />
          <span style={{ fontSize: 9, color: C.muted, width: 20, textAlign: "right", flexShrink: 0 }}>{kcalPct}%</span>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 3 }}>
          <span style={{ fontSize: 9, color: C.muted, width: 28, flexShrink: 0 }}>PROT</span>
          <MacroBar value={meal.protein} max={protTarget} color={C.green} />
          <span style={{ fontSize: 9, color: C.muted, width: 20, textAlign: "right", flexShrink: 0 }}>{protPct}%</span>
        </div>
      </button>

      {open && (
        <div style={{ padding: "0 12px 12px", borderTop: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "10px 0 8px" }}>
            {[
              { label: "Kcal",    val: meal.kcal,    unit: "",  color: C.gold },
              { label: "Protein", val: meal.protein, unit: "g", color: C.green },
              { label: "Carbs",   val: meal.carbs,   unit: "g", color: "#3b82f6" },
              { label: "Fat",     val: meal.fat,     unit: "g", color: "#f97316" },
            ].map(m => (
              <div key={m.label} style={{ background: `${m.color}15`, border: `1px solid ${m.color}30`, borderRadius: 6, padding: "3px 8px", textAlign: "center" }}>
                <p style={{ margin: 0, fontSize: 9, color: C.muted, fontFamily: "'Barlow Condensed', sans-serif", textTransform: "uppercase" }}>{m.label}</p>
                <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 14, color: m.color, lineHeight: 1 }}>{m.val}{m.unit}</p>
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 8 }}>
            {meal.items.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 0", borderBottom: `1px solid ${C.border}` }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: meta.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: "#94a3b8" }}>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ background: "#162032", borderRadius: 6, padding: "7px 10px", display: "flex", gap: 6 }}>
            <span style={{ fontSize: 13, flexShrink: 0 }}>💡</span>
            <p style={{ margin: 0, fontSize: 11, color: "#94a3b8", lineHeight: 1.5 }}>{meal.tip}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function GrocerySection({ section, checked, onToggle }) {
  const [open, setOpen] = useState(true);
  const sectionTotal = section.items.reduce((a, i) => a + i.est, 0);
  const doneCount = section.items.filter((_, i) => checked.has(`${section.section}-${i}`)).length;

  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden", marginBottom: 10 }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: "11px 14px", textAlign: "left", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 18 }}>{section.icon}</span>
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 16, color: section.color }}>{section.section.toUpperCase()}</p>
          <p style={{ margin: 0, fontSize: 11, color: C.muted }}>{doneCount}/{section.items.length} items · ${sectionTotal.toFixed(2)} {GROCERY_CURRENCY}</p>
        </div>
        <span style={{ color: C.muted, fontSize: 12 }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div style={{ borderTop: `1px solid ${C.border}` }}>
          {section.items.map((item, i) => {
            const key = `${section.section}-${i}`;
            const done = checked.has(key);
            return (
              <div key={i} onClick={() => onToggle(key)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 14px", cursor: "pointer", borderBottom: i < section.items.length - 1 ? `1px solid ${C.border}` : "none", background: done ? "#0d2a1a" : "transparent", transition: "background 0.15s" }}>
                <div style={{ width: 18, height: 18, borderRadius: 4, flexShrink: 0, border: `2px solid ${done ? C.green : C.border}`, background: done ? C.green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#fff", transition: "all 0.15s" }}>
                  {done ? "✓" : ""}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 13, color: done ? C.muted : C.text, textDecoration: done ? "line-through" : "none", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>{item.name}</p>
                  <div style={{ display: "flex", gap: 8, marginTop: 1 }}>
                    <span style={{ fontSize: 10, color: section.color, background: `${section.color}15`, borderRadius: 4, padding: "1px 5px", fontFamily: "'Barlow Condensed', sans-serif" }}>{item.qty}</span>
                    <span style={{ fontSize: 10, color: C.muted }}>{item.note}</span>
                  </div>
                </div>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 14, color: done ? C.muted : C.gold, flexShrink: 0 }}>${item.est.toFixed(2)}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MealPrepGuide() {
  const [done, setDone] = useState(new Set());
  const toggle = k => setDone(p => { const n = new Set(p); n.has(k) ? n.delete(k) : n.add(k); return n; });
  const totalTime = MEAL_PREP.reduce((a, t) => a + parseInt(t.time), 0);

  return (
    <div style={{ padding: "0 0 20px" }}>
      <div style={{ background: C.card, border: `1px solid ${C.green}40`, borderRadius: 10, padding: "12px 14px", marginBottom: 12 }}>
        <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, color: C.green }}>SUNDAY MEAL PREP</p>
        <p style={{ margin: "3px 0 0", fontSize: 12, color: C.muted }}>~{totalTime} min total · Covers Mon–Fri meals · Do this once, eat all week</p>
      </div>
      {MEAL_PREP.map((task, i) => {
        const isDone = done.has(i);
        return (
          <div key={i} onClick={() => toggle(i)} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 14px", background: isDone ? "#0d2a1a" : C.card, border: `1px solid ${isDone ? C.green + "40" : C.border}`, borderRadius: 10, marginBottom: 8, cursor: "pointer", transition: "all 0.15s" }}>
            <div style={{ width: 20, height: 20, borderRadius: 4, flexShrink: 0, marginTop: 1, border: `2px solid ${isDone ? C.green : C.border}`, background: isDone ? C.green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#fff" }}>
              {isDone ? "✓" : ""}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: 13, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: isDone ? C.muted : C.text, textDecoration: isDone ? "line-through" : "none" }}>{task.task}</p>
              <div style={{ display: "flex", gap: 8, marginTop: 3 }}>
                <span style={{ fontSize: 10, color: C.gold, background: `${C.gold}15`, borderRadius: 4, padding: "1px 5px", fontFamily: "'Barlow Condensed', sans-serif" }}>⏱ {task.time}</span>
                <span style={{ fontSize: 10, color: C.muted }}>{task.covers}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function MealPlanScreen() {
  const todayIdx = new Date().getDay();
  const defaultIdx = todayIdx === 0 ? 6 : todayIdx - 1;
  const [selectedIdx, setSelectedIdx] = useState(Math.min(defaultIdx, 6));
  const [view, setView] = useState("plan");
  const [checked, setChecked] = useState(new Set());

  function toggleItem(key) {
    setChecked(prev => { const next = new Set(prev); next.has(key) ? next.delete(key) : next.add(key); return next; });
  }

  const allItems = GROCERY_LIST.flatMap((s) => s.items.map((_, i) => `${s.section}-${i}`));
  const totalEst = GROCERY_LIST.flatMap(s => s.items).reduce((a, i) => a + i.est, 0);
  const checkedCost = GROCERY_LIST.flatMap(s => s.items.map((item, i) => checked.has(`${s.section}-${i}`) ? item.est : 0)).reduce((a, b) => a + b, 0);
  const budgetPct = Math.min(100, Math.round((totalEst / GROCERY_BUDGET) * 100));
  const overBudget = totalEst > GROCERY_BUDGET;

  const day = MEAL_PLAN[selectedIdx];
  const kcalTarget = day.isRestDay ? MACRO_TARGETS.kcalRest : MACRO_TARGETS.kcal;
  const totalKcal  = day.meals.reduce((a, m) => a + m.kcal, 0);
  const totalProt  = day.meals.reduce((a, m) => a + m.protein, 0);
  const totalCarbs = day.meals.reduce((a, m) => a + m.carbs, 0);
  const totalFat   = day.meals.reduce((a, m) => a + m.fat, 0);
  const workoutColor = WORKOUT_COLORS[day.workoutTag] ?? C.muted;
  const kcalOver = totalKcal > kcalTarget * 1.05;

  return (
    <div style={{ padding: "12px 14px 90px", maxWidth: 480, margin: "0 auto" }}>

      {/* View Toggle — 3 tabs */}
      <div style={{ display: "flex", background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: 4, marginBottom: 12, gap: 4 }}>
        {[
          { id: "plan",    label: "🍽 Meals"   },
          { id: "prep",    label: "📦 Prep"    },
          { id: "grocery", label: "🛒 Grocery" },
        ].map(v => (
          <button key={v.id} onClick={() => setView(v.id)} style={{ flex: 1, padding: "7px 0", background: view === v.id ? C.accent : "transparent", border: "none", borderRadius: 7, cursor: "pointer", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, color: view === v.id ? "#fff" : C.muted, transition: "all 0.15s" }}>
            {v.label}
          </button>
        ))}
      </div>

      {/* ── MEAL PLAN VIEW ── */}
      {view === "plan" && (
        <>
          {/* Targets banner */}
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, color: C.text }}>DAILY TARGETS · 91→80 KG</p>
              <div style={{ display: "flex", gap: 6 }}>
                <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "#3b82f620", color: "#3b82f6", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>Train: 1800</span>
                <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "#64748b20", color: "#64748b", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>Rest: 1650</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 6 }}>
              {[
                { label: "Calories", val: kcalTarget,           unit: "kcal", color: C.gold },
                { label: "Protein",  val: MACRO_TARGETS.protein, unit: "g",   color: C.green },
                { label: "Carbs",    val: MACRO_TARGETS.carbs,   unit: "g",   color: "#3b82f6" },
                { label: "Fat",      val: MACRO_TARGETS.fat,     unit: "g",   color: "#f97316" },
              ].map(t => (
                <div key={t.label} style={{ textAlign: "center" }}>
                  <p style={{ margin: 0, fontSize: 9, color: C.muted, textTransform: "uppercase", fontFamily: "'Barlow Condensed', sans-serif" }}>{t.label}</p>
                  <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 17, color: t.color, lineHeight: 1 }}>{t.val}<span style={{ fontSize: 9, color: C.muted }}>{t.unit}</span></p>
                </div>
              ))}
            </div>
          </div>

          {/* Day Tabs */}
          <div style={{ display: "flex", gap: 4, marginBottom: 10, overflowX: "auto", paddingBottom: 2 }}>
            {MEAL_PLAN.map((d, i) => (
              <button key={d.day} onClick={() => setSelectedIdx(i)} style={{ flexShrink: 0, padding: "5px 10px", background: selectedIdx === i ? C.accent : C.card, border: `1px solid ${selectedIdx === i ? C.accent : C.border}`, borderRadius: 7, cursor: "pointer", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, color: selectedIdx === i ? "#fff" : C.muted, transition: "all 0.15s" }}>
                {d.day}
              </button>
            ))}
          </div>

          {/* Day header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div>
              <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 18, color: C.text }}>{day.fullDay.toUpperCase()}</p>
              <div style={{ display: "flex", gap: 6, marginTop: 3, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, padding: "2px 7px", borderRadius: 5, background: `${workoutColor}20`, color: workoutColor, border: `1px solid ${workoutColor}40`, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>{day.workoutTag}</span>
                {day.isRestDay && <span style={{ fontSize: 11, padding: "2px 7px", borderRadius: 5, background: "#64748b20", color: "#64748b", border: "1px solid #64748b40", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>↓ 1650 kcal target</span>}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 20, color: kcalOver ? C.red : C.gold, lineHeight: 1 }}>{totalKcal}<span style={{ fontSize: 11, color: C.muted, marginLeft: 2 }}>kcal</span></p>
              <p style={{ margin: 0, fontSize: 11, color: C.green }}>{totalProt}g protein</p>
            </div>
          </div>

          {/* Daily macro bars */}
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 12px", marginBottom: 10 }}>
            {[
              { label: "Calories", cur: totalKcal,  max: kcalTarget,            color: C.gold,    unit: "kcal" },
              { label: "Protein",  cur: totalProt,  max: MACRO_TARGETS.protein, color: C.green,   unit: "g"    },
              { label: "Carbs",    cur: totalCarbs, max: MACRO_TARGETS.carbs,   color: "#3b82f6", unit: "g"    },
              { label: "Fat",      cur: totalFat,   max: MACRO_TARGETS.fat,     color: "#f97316", unit: "g"    },
            ].map(m => {
              const over = m.cur > m.max * 1.05;
              return (
                <div key={m.label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                  <span style={{ fontSize: 10, color: C.muted, fontFamily: "'Barlow Condensed', sans-serif", width: 52, flexShrink: 0 }}>{m.label}</span>
                  <MacroBar value={m.cur} max={m.max} color={over ? C.red : m.color} />
                  <span style={{ fontSize: 10, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, color: over ? C.red : m.color, width: 60, textAlign: "right", flexShrink: 0 }}>{m.cur}/{m.max}{m.unit}</span>
                </div>
              );
            })}
          </div>

          {day.meals.map((meal, i) => <MealCard key={i} meal={meal} kcalTarget={kcalTarget} protTarget={MACRO_TARGETS.protein} />)}
        </>
      )}

      {/* ── MEAL PREP VIEW ── */}
      {view === "prep" && <MealPrepGuide />}

      {/* ── GROCERY LIST VIEW ── */}
      {view === "grocery" && (
        <>
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "12px 14px", marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div>
                <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, color: C.text }}>WEEKLY BUDGET</p>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: C.muted }}>{checked.size}/{allItems.length} items checked</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ margin: 0, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 26, color: overBudget ? C.red : C.green, lineHeight: 1 }}>
                  ${totalEst.toFixed(2)}<span style={{ fontSize: 12, color: C.muted, marginLeft: 3 }}>{GROCERY_CURRENCY}</span>
                </p>
                <p style={{ margin: 0, fontSize: 11, color: C.muted }}>of ${GROCERY_BUDGET} budget</p>
              </div>
            </div>
            <div style={{ background: "#1e2d45", borderRadius: 99, height: 6, marginBottom: 6 }}>
              <div style={{ width: `${budgetPct}%`, background: overBudget ? C.red : `linear-gradient(90deg,${C.accent},${C.green})`, borderRadius: 99, height: "100%", transition: "width 0.4s" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: C.muted }}>
              <span style={{ color: C.green }}>✓ ${checkedCost.toFixed(2)} in cart</span>
              <span>${(GROCERY_BUDGET - totalEst).toFixed(2)} under budget</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <button onClick={() => setChecked(new Set(allItems))} style={{ flex: 1, padding: "7px", background: "#0d2a1a", border: `1px solid ${C.green}40`, borderRadius: 7, color: C.green, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>CHECK ALL</button>
            <button onClick={() => setChecked(new Set())} style={{ flex: 1, padding: "7px", background: C.card, border: `1px solid ${C.border}`, borderRadius: 7, color: C.muted, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>CLEAR ALL</button>
          </div>

          {GROCERY_LIST.map(section => (
            <GrocerySection key={section.section} section={section} checked={checked} onToggle={toggleItem} />
          ))}
        </>
      )}
    </div>
  );
}
