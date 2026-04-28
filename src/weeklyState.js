// ─── POLARIS FITNESS COMPANION — WEEKLY STATE ENGINE ───────────────────────
// Single source of truth. "Update Weekly" mutates this object.

export const PROFILE = {
  name: "Polaris",
  age: "20-24",
  startWeight: 91,
  goalWeight: 77,
  timelineWeeks: 16,
  tdee: 2400,
  targetCalories: 1900,
  proteinTarget: 140, // grams
};

// ─── WEEK STATE ──────────────────────────────────────────────────────────────
// week: current week number (1-16)
// correctiveCycle: 0-3, shifts every 4 weeks
// weightLog: [{date, kg}]
// prLog: {exerciseName: {weight, reps, date}}

export const weeklyState = {
  week: 1,
  correctiveCycle: 0,
  startDate: "2025-07-14",
  weightLog: [{ date: "2025-07-14", kg: 91 }],
  prLog: {},

  // ─── 4-DAY WORKOUT SPLIT ───────────────────────────────────────────────────
  // Tags: "main" | "corrective" (purple — VMO/Glute Med focus)
  // Progressive overload: weight increases 2.5kg or reps +1 each week
  workoutDays: [
    {
      day: "Day A — Push (Chest / Shoulders / Triceps)",
      dayKey: "push",
      exercises: [
        { name: "Incline DB Press",        sets: 4, reps: "8-10",  weight: 14,  unit: "kg/hand", tag: "main" },
        { name: "Cable Chest Fly",         sets: 3, reps: "12-15", weight: 10,  unit: "kg",      tag: "main" },
        { name: "Seated DB Shoulder Press",sets: 4, reps: "8-10",  weight: 12,  unit: "kg/hand", tag: "main" },
        { name: "Lateral Raise",           sets: 3, reps: "15",    weight: 6,   unit: "kg/hand", tag: "main" },
        { name: "Tricep Rope Pushdown",    sets: 3, reps: "12-15", weight: 15,  unit: "kg",      tag: "main" },
        { name: "Overhead Tricep Ext.",    sets: 3, reps: "12",    weight: 10,  unit: "kg",      tag: "main" },
      ],
    },
    {
      day: "Day B — Legs + Corrective (VMO / Glute Med)",
      dayKey: "legs",
      exercises: [
        { name: "Leg Press (Narrow Stance)", sets: 4, reps: "10-12", weight: 60, unit: "kg", tag: "main" },
        { name: "Romanian Deadlift",         sets: 3, reps: "10",    weight: 40, unit: "kg", tag: "main" },
        { name: "Leg Curl (Machine)",        sets: 3, reps: "12",    weight: 25, unit: "kg", tag: "main" },
        // ── Corrective / Purple ── Cycle 0: Terminal Knee Ext + Clamshell
        { name: "Terminal Knee Extension (Band)", sets: 3, reps: "15", weight: 0, unit: "band", tag: "corrective", cycle: 0 },
        { name: "Clamshell (Band)",               sets: 3, reps: "20", weight: 0, unit: "band", tag: "corrective", cycle: 0 },
        { name: "Wall Sit (Isometric)",           sets: 3, reps: "30s",weight: 0, unit: "BW",   tag: "corrective", cycle: 0 },
      ],
    },
    {
      day: "Day C — Pull (Back / Biceps)",
      dayKey: "pull",
      exercises: [
        { name: "Lat Pulldown",          sets: 4, reps: "8-10",  weight: 45, unit: "kg", tag: "main" },
        { name: "Seated Cable Row",      sets: 4, reps: "10-12", weight: 40, unit: "kg", tag: "main" },
        { name: "Single-Arm DB Row",     sets: 3, reps: "10",    weight: 18, unit: "kg/hand", tag: "main" },
        { name: "Face Pull (Cable)",     sets: 3, reps: "15",    weight: 12, unit: "kg", tag: "main" },
        { name: "EZ-Bar Curl",           sets: 3, reps: "10-12", weight: 20, unit: "kg", tag: "main" },
        { name: "Hammer Curl",           sets: 3, reps: "12",    weight: 10, unit: "kg/hand", tag: "main" },
      ],
    },
    {
      day: "Day D — Legs + Core (Glute / Hamstring Focus)",
      dayKey: "legs2",
      exercises: [
        { name: "Hip Thrust (Barbell)",    sets: 4, reps: "10-12", weight: 40, unit: "kg", tag: "main" },
        { name: "Bulgarian Split Squat",   sets: 3, reps: "8/leg", weight: 10, unit: "kg/hand", tag: "main" },
        { name: "Abductor Machine",        sets: 3, reps: "15",    weight: 30, unit: "kg", tag: "main" },
        { name: "Cable Pull-Through",      sets: 3, reps: "15",    weight: 20, unit: "kg", tag: "main" },
        { name: "Plank",                   sets: 3, reps: "40s",   weight: 0,  unit: "BW", tag: "main" },
        { name: "Dead Bug",                sets: 3, reps: "10/side",weight: 0, unit: "BW", tag: "main" },
      ],
    },
  ],

  // ─── CORRECTIVE CYCLES (shifts every 4 weeks) ────────────────────────────
  correctiveCycles: [
    {
      cycle: 0,
      label: "Cycle 1 — Terminal Knee Extension + Clamshell",
      focus: "VMO activation & basic Glute Med recruitment",
      exercises: [
        { name: "Terminal Knee Extension (Band)", sets: 3, reps: "15", tag: "corrective" },
        { name: "Clamshell (Band)",               sets: 3, reps: "20", tag: "corrective" },
        { name: "Wall Sit (Isometric)",           sets: 3, reps: "30s",tag: "corrective" },
      ],
    },
    {
      cycle: 1,
      label: "Cycle 2 — Step-Up VMO + Side-Lying Hip Abduction",
      focus: "VMO through full ROM & Glute Med endurance",
      exercises: [
        { name: "Step-Up (Low Box, Slow Eccentric)", sets: 3, reps: "12/leg", tag: "corrective" },
        { name: "Side-Lying Hip Abduction (Band)",   sets: 3, reps: "20",     tag: "corrective" },
        { name: "Single-Leg Press (Narrow)",         sets: 3, reps: "10/leg", tag: "corrective" },
      ],
    },
    {
      cycle: 2,
      label: "Cycle 3 — Sissy Squat Variation + Monster Walk",
      focus: "VMO peak contraction & Glute Med dynamic stability",
      exercises: [
        { name: "Assisted Sissy Squat",    sets: 3, reps: "10",     tag: "corrective" },
        { name: "Monster Walk (Band)",     sets: 3, reps: "15/dir", tag: "corrective" },
        { name: "Reverse Nordic Curl",     sets: 3, reps: "8",      tag: "corrective" },
      ],
    },
    {
      cycle: 3,
      label: "Cycle 4 — Skater Squat + Fire Hydrant",
      focus: "VMO single-leg load & Glute Med rotational strength",
      exercises: [
        { name: "Skater Squat (Assisted)", sets: 3, reps: "8/leg",  tag: "corrective" },
        { name: "Fire Hydrant (Band)",     sets: 3, reps: "20",     tag: "corrective" },
        { name: "Lateral Band Walk",       sets: 3, reps: "15/dir", tag: "corrective" },
      ],
    },
  ],

  // ─── 7-DAY MEAL PLAN ──────────────────────────────────────────────────────
  // ~1900 kcal/day | ~140g protein | Vegetarian, No Eggs
  mealPlan: [
    {
      day: "Monday",
      meals: [
        { name: "Breakfast", items: "Greek Yogurt (200g) + Whey Protein (1 scoop) + Banana + Oats (50g)", kcal: 480, protein: 42 },
        { name: "Lunch",     items: "Lentil & Chickpea Curry + Brown Rice (150g cooked) + Spinach Salad", kcal: 580, protein: 32 },
        { name: "Snack",     items: "Cottage Cheese (150g) + Apple",                                      kcal: 200, protein: 18 },
        { name: "Dinner",    items: "Tofu Stir-Fry (200g firm tofu) + Broccoli + Bell Pepper + Quinoa",   kcal: 620, protein: 40 },
      ],
    },
    {
      day: "Tuesday",
      meals: [
        { name: "Breakfast", items: "Protein Smoothie: Whey (1 scoop) + Milk (250ml) + Frozen Berries + Oats (40g)", kcal: 460, protein: 38 },
        { name: "Lunch",     items: "Black Bean Tacos (2 wraps) + Salsa + Greek Yogurt (as sour cream)",              kcal: 550, protein: 30 },
        { name: "Snack",     items: "Roasted Chickpeas (80g) + String Cheese",                                        kcal: 220, protein: 16 },
        { name: "Dinner",    items: "Paneer Tikka (150g) + Basmati Rice (150g) + Cucumber Raita",                     kcal: 650, protein: 38 },
      ],
    },
    {
      day: "Wednesday",
      meals: [
        { name: "Breakfast", items: "Oatmeal (60g) + Whey Protein (1 scoop) + Peanut Butter (1 tbsp) + Blueberries", kcal: 490, protein: 40 },
        { name: "Lunch",     items: "Chickpea & Spinach Soup + Whole Wheat Bread (2 slices) + Cottage Cheese",        kcal: 560, protein: 34 },
        { name: "Snack",     items: "Greek Yogurt (150g) + Mixed Nuts (20g)",                                         kcal: 210, protein: 15 },
        { name: "Dinner",    items: "Tempeh Stir-Fry (180g) + Bok Choy + Brown Rice (150g)",                          kcal: 620, protein: 42 },
      ],
    },
    {
      day: "Thursday",
      meals: [
        { name: "Breakfast", items: "Whey Protein Pancakes (2 scoops + oats) + Maple Syrup + Strawberries",           kcal: 500, protein: 44 },
        { name: "Lunch",     items: "Lentil Dal + Roti (2) + Mixed Vegetable Sabzi",                                  kcal: 570, protein: 28 },
        { name: "Snack",     items: "Cottage Cheese (150g) + Pineapple chunks",                                       kcal: 195, protein: 18 },
        { name: "Dinner",    items: "Tofu Scramble (200g) + Sautéed Kale + Sweet Potato (150g)",                      kcal: 610, protein: 38 },
      ],
    },
    {
      day: "Friday",
      meals: [
        { name: "Breakfast", items: "Greek Yogurt Parfait: 200g yogurt + Granola (40g) + Whey (1 scoop) + Mango",     kcal: 470, protein: 40 },
        { name: "Lunch",     items: "Kidney Bean Burrito Bowl + Brown Rice + Avocado (½) + Salsa",                    kcal: 600, protein: 30 },
        { name: "Snack",     items: "Protein Bar (20g+ protein) or Whey shake",                                       kcal: 200, protein: 20 },
        { name: "Dinner",    items: "Paneer Bhurji (150g paneer) + Whole Wheat Roti (2) + Salad",                     kcal: 620, protein: 40 },
      ],
    },
    {
      day: "Saturday",
      meals: [
        { name: "Breakfast", items: "Smoothie Bowl: Whey + Frozen Acai + Banana + Granola + Chia Seeds",              kcal: 480, protein: 36 },
        { name: "Lunch",     items: "Chickpea Pasta (100g dry) + Marinara + Nutritional Yeast (2 tbsp)",              kcal: 590, protein: 34 },
        { name: "Snack",     items: "Edamame (150g) + Green Tea",                                                     kcal: 180, protein: 15 },
        { name: "Dinner",    items: "Tofu & Vegetable Curry + Basmati Rice (150g) + Naan (1)",                        kcal: 640, protein: 38 },
      ],
    },
    {
      day: "Sunday",
      meals: [
        { name: "Breakfast", items: "Whey Protein Oats (60g oats + 1 scoop) + Almond Butter + Banana",               kcal: 490, protein: 42 },
        { name: "Lunch",     items: "Mixed Bean Salad + Quinoa (150g) + Feta Cheese (40g) + Olive Oil Dressing",      kcal: 560, protein: 30 },
        { name: "Snack",     items: "Greek Yogurt (200g) + Honey + Walnuts",                                          kcal: 220, protein: 16 },
        { name: "Dinner",    items: "Tempeh & Mushroom Stir-Fry + Soba Noodles (100g dry) + Sesame Sauce",            kcal: 620, protein: 38 },
      ],
    },
  ],

  // ─── WEEKLY SHOPPING LIST ─────────────────────────────────────────────────
  // Rotates seasonal produce. Week 1 = Summer (July, Canada)
  shoppingList: {
    season: "Summer",
    estimatedTotal: 72,
    currency: "CAD",
    categories: [
      {
        name: "Protein",
        items: [
          { item: "Whey Protein Isolate (1kg bag)", qty: "1",    est: 18 },
          { item: "Firm Tofu",                      qty: "4×350g",est: 8  },
          { item: "Paneer",                         qty: "400g",  est: 5  },
          { item: "Tempeh",                         qty: "2×200g",est: 6  },
          { item: "Greek Yogurt (2% plain)",        qty: "1.5kg", est: 7  },
          { item: "Cottage Cheese",                 qty: "500g",  est: 4  },
        ],
      },
      {
        name: "Legumes & Grains",
        items: [
          { item: "Red Lentils (dry)",    qty: "1kg",   est: 3 },
          { item: "Chickpeas (canned)",   qty: "4 cans",est: 4 },
          { item: "Black Beans (canned)", qty: "2 cans",est: 2 },
          { item: "Brown Rice",           qty: "2kg",   est: 4 },
          { item: "Rolled Oats",          qty: "1kg",   est: 3 },
          { item: "Quinoa",               qty: "500g",  est: 4 },
        ],
      },
      {
        name: "Seasonal Vegetables (Summer)",
        items: [
          { item: "Broccoli",      qty: "2 heads", est: 3 },
          { item: "Bell Peppers",  qty: "6",       est: 4 },
          { item: "Zucchini",      qty: "3",       est: 2 },
          { item: "Spinach (bag)", qty: "2×142g",  est: 4 },
          { item: "Kale (bunch)",  qty: "1",       est: 2 },
          { item: "Cucumber",      qty: "2",       est: 2 },
        ],
      },
      {
        name: "Fruits",
        items: [
          { item: "Bananas",        qty: "1 bunch", est: 2 },
          { item: "Frozen Berries", qty: "1kg bag", est: 5 },
          { item: "Mango",          qty: "2",       est: 3 },
        ],
      },
      {
        name: "Pantry",
        items: [
          { item: "Nutritional Yeast", qty: "200g",  est: 4 },
          { item: "Chia Seeds",        qty: "250g",  est: 3 },
          { item: "Peanut Butter",     qty: "500g",  est: 4 },
          { item: "Olive Oil",         qty: "500ml", est: 5 },
        ],
      },
    ],
  },
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────

export function getCurrentDay() {
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  return days[new Date().getDay()];
}

// Returns which workout day is recommended today based on a Mon/Tue/Thu/Fri split
export function getRecommendedWorkout(state) {
  const map = { Monday: 0, Tuesday: 1, Thursday: 2, Friday: 3 };
  const today = getCurrentDay();
  const idx = map[today];
  if (idx === undefined) return null;
  return state.workoutDays[idx];
}

export function getWeightProgress(state) {
  const logs = state.weightLog;
  if (logs.length < 2) return { delta: 0, trend: "stable" };
  const latest = logs[logs.length - 1].kg;
  const prev = logs[logs.length - 2].kg;
  const delta = +(latest - prev).toFixed(1);
  return { delta, trend: delta < 0 ? "down" : delta > 0 ? "up" : "stable", latest };
}

export function getProgressPercent(state) {
  const lost = state.PROFILE?.startWeight - (state.weightLog.at(-1)?.kg ?? 91);
  const total = PROFILE.startWeight - PROFILE.goalWeight;
  return Math.min(100, Math.max(0, Math.round((lost / total) * 100)));
}

export function getCurrentCorrective(state) {
  return state.correctiveCycles[state.correctiveCycle % 4];
}
