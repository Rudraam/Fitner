import { weeklyState, PROFILE } from "../weeklyState";

const MEAL_COLORS = { Breakfast: "#facc15", Lunch: "#4ade80", Snack: "#22d3ee", Dinner: "#6366f1" };

function MealRow({ meal }) {
  const color = MEAL_COLORS[meal.name] ?? "#94a3b8";
  return (
    <div style={{ padding: "10px 0", borderBottom: "1px solid #1e293b" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color, textTransform: "uppercase", letterSpacing: 1 }}>{meal.name}</span>
        <span className="font-data" style={{ fontSize: 12, color: "#64748b" }}>
          <span style={{ color: "#facc15" }}>{meal.kcal} kcal</span>
          <span style={{ marginLeft: 8, color: "#4ade80" }}>{meal.protein}g protein</span>
        </span>
      </div>
      <p style={{ margin: 0, fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>{meal.items}</p>
    </div>
  );
}

export default function MealPlan() {
  const { mealPlan } = weeklyState;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 className="font-data" style={{ margin: 0, fontSize: 28, fontWeight: 700, color: "#e2e8f0" }}>7-DAY MEAL PLAN</h2>
        <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
          Target: {PROFILE.targetCalories} kcal · {PROFILE.proteinTarget}g protein · Vegetarian, No Eggs
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 16 }}>
        {mealPlan.map((day, di) => {
          const totalKcal = day.meals.reduce((a, m) => a + m.kcal, 0);
          const totalProt = day.meals.reduce((a, m) => a + m.protein, 0);
          return (
            <div key={di} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <h3 className="font-data" style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#e2e8f0" }}>{day.day}</h3>
                <span className="font-data" style={{ fontSize: 12, color: "#64748b" }}>
                  <span style={{ color: "#facc15" }}>{totalKcal}</span> kcal ·{" "}
                  <span style={{ color: "#4ade80" }}>{totalProt}g</span>
                </span>
              </div>
              {day.meals.map((meal, mi) => <MealRow key={mi} meal={meal} />)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
