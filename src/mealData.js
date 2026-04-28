// ─── MEAL PLAN DATA ──────────────────────────────────────────────────────────
// Profile: 91 kg → under 80 kg, 3-month target (~11 kg loss)
// Rate: ~0.9 kg/week → needs ~700 kcal/day deficit
// TDEE estimate: ~2350 kcal (sedentary 91 kg male, 20-24y)
// Training days: 1800 kcal | Rest days: 1650 kcal
// Protein: 150g/day (preserve muscle during aggressive cut)
// Vegetarian, No Eggs | Max 10 min active prep | Repeated meals for simplicity

export const MACRO_TARGETS = {
  kcal: 1800,       // training day target
  kcalRest: 1650,   // rest day target
  protein: 150,
  carbs: 160,
  fat: 50,
};

// ─── 6 CORE MEALS (repeated across the week — learn once, eat all week) ──────
// Breakfast A — used Mon, Wed, Fri (3 min)
// Breakfast B — used Tue, Thu (5 min)
// Breakfast C — used Sat, Sun (10 min)
// Lunch A     — used Mon, Tue, Wed (batch cooked Sunday, reheat 2 min)
// Lunch B     — used Thu, Fri (batch cooked, reheat 2 min)
// Dinner A    — used Mon, Wed (10 min)
// Dinner B    — used Tue, Thu (10 min)
// Dinner C    — used Fri (10 min)
// Dinner D    — used Sat, Sun (10 min)

export const MEAL_PLAN = [
  {
    day: "Mon", fullDay: "Monday", workoutTag: "Day A — Push", isRestDay: false,
    meals: [
      {
        type: "Breakfast", name: "Whey + Oats Shake",
        items: ["Rolled oats 50g (raw, blended)", "Whey protein 1 scoop (30g)", "Low-fat milk 250ml", "Banana ½"],
        kcal: 420, protein: 42, carbs: 48, fat: 6, prep: 3,
        tip: "Blend everything cold — no cooking. Drink on the way to work. Batch-measure oats into 5 bags on Sunday.",
        repeat: "Same as Wed & Fri breakfast",
      },
      {
        type: "Lunch", name: "Dal + Brown Rice + Cucumber Salad",
        items: ["Toor dal 80g (batch cooked Sun)", "Brown rice 120g cooked (batch cooked Sun)", "Cucumber + tomato + lemon + chaat masala salad", "Low-fat curd 100g"],
        kcal: 520, protein: 28, carbs: 78, fat: 6, prep: 2,
        tip: "Sunday batch cook: pressure cook 500g dal + 1kg rice. Portion into 5 boxes. Reheat in microwave 2 min. Salad takes 1 min to chop.",
        repeat: "Same as Tue & Wed lunch",
      },
      {
        type: "Snack", name: "Greek Yogurt + Roasted Chana",
        items: ["Greek yogurt 150g", "Roasted chana 30g", "Chaat masala pinch"],
        kcal: 190, protein: 22, carbs: 14, fat: 3, prep: 1,
        tip: "Keep a tub of yogurt and a bag of roasted chana at your desk. Zero prep.",
        repeat: "Same snack Mon–Fri",
      },
      {
        type: "Dinner", name: "Paneer Bhurji + 1 Roti + Salad",
        items: ["Paneer 150g (crumbled)", "Onion ½ + tomato 1 (pre-chopped)", "Turmeric + cumin + garam masala", "1 whole wheat roti (store-bought frozen ok)", "Side: spinach + cucumber + lemon"],
        kcal: 540, protein: 36, carbs: 32, fat: 22, prep: 10,
        tip: "Pre-chop onion + tomato for the whole week on Sunday. Paneer bhurji cooks in 7 min flat. Use frozen rotis — 90 sec in pan.",
        repeat: "Same as Wed dinner",
      },
    ],
  },
  {
    day: "Tue", fullDay: "Tuesday", workoutTag: "Day B — Legs", isRestDay: false,
    meals: [
      {
        type: "Breakfast", name: "Besan Cheela (2 pcs) + Curd",
        items: ["Besan 70g + water + salt + ajwain (mix night before)", "Onion + green chilli (pre-chopped)", "Low-fat curd 150g on side"],
        kcal: 380, protein: 26, carbs: 42, fat: 8, prep: 8,
        tip: "Mix batter the night before, store in fridge. Morning: just pour and cook 2 cheelas in 6 min. High protein, no blender needed.",
        repeat: "Same as Thu breakfast",
      },
      {
        type: "Lunch", name: "Dal + Brown Rice + Cucumber Salad",
        items: ["Toor dal 80g (batch cooked Sun)", "Brown rice 120g cooked (batch cooked Sun)", "Cucumber + tomato + lemon + chaat masala salad", "Low-fat curd 100g"],
        kcal: 520, protein: 28, carbs: 78, fat: 6, prep: 2,
        tip: "Same batch-cooked box from Sunday. Reheat 2 min. This is your weekday lunch — simple, consistent, effective.",
        repeat: "Same as Mon & Wed lunch",
      },
      {
        type: "Snack", name: "Greek Yogurt + Roasted Chana",
        items: ["Greek yogurt 150g", "Roasted chana 30g", "Chaat masala pinch"],
        kcal: 190, protein: 22, carbs: 14, fat: 3, prep: 1,
        tip: "Same desk snack. Consistency beats variety for fat loss.",
        repeat: "Same snack Mon–Fri",
      },
      {
        type: "Dinner", name: "Tofu Stir-Fry + Salad",
        items: ["Firm tofu 200g (pre-pressed, cubed)", "Bell pepper + broccoli (pre-cut)", "Soy sauce 1 tbsp + garlic paste ½ tsp", "Side: spinach + tomato + lemon salad"],
        kcal: 380, protein: 34, carbs: 18, fat: 16, prep: 10,
        tip: "Press and cube tofu on Sunday, store in fridge. Stir-fry on high heat 8 min. No rice — saves 200 kcal on leg day.",
        repeat: "Same as Thu dinner",
      },
    ],
  },
  {
    day: "Wed", fullDay: "Wednesday", workoutTag: "Rest Day", isRestDay: true,
    meals: [
      {
        type: "Breakfast", name: "Whey + Oats Shake",
        items: ["Rolled oats 50g (raw, blended)", "Whey protein 1 scoop (30g)", "Low-fat milk 250ml", "Banana ½"],
        kcal: 420, protein: 42, carbs: 48, fat: 6, prep: 3,
        tip: "Rest day — same quick breakfast. Keep calories lower today, skip the banana if not hungry.",
        repeat: "Same as Mon & Fri breakfast",
      },
      {
        type: "Lunch", name: "Dal + Brown Rice + Cucumber Salad",
        items: ["Toor dal 80g (batch cooked Sun)", "Brown rice 100g cooked (smaller portion — rest day)", "Cucumber + tomato + lemon + chaat masala salad", "Low-fat curd 100g"],
        kcal: 480, protein: 26, carbs: 68, fat: 6, prep: 2,
        tip: "Rest day: reduce rice portion by 20g. Same box, just eat a bit less rice. Eat more salad to fill up.",
        repeat: "Smaller portion vs Mon/Tue",
      },
      {
        type: "Snack", name: "Greek Yogurt + Roasted Chana",
        items: ["Greek yogurt 150g", "Roasted chana 30g", "Chaat masala pinch"],
        kcal: 190, protein: 22, carbs: 14, fat: 3, prep: 1,
        tip: "Same snack. On rest days, skip the chana if you want to cut 80 kcal.",
        repeat: "Same snack Mon–Fri",
      },
      {
        type: "Dinner", name: "Paneer Bhurji + 1 Roti + Salad",
        items: ["Paneer 150g (crumbled)", "Onion ½ + tomato 1 (pre-chopped)", "Turmeric + cumin + garam masala", "1 whole wheat roti", "Side: spinach + cucumber + lemon"],
        kcal: 540, protein: 36, carbs: 32, fat: 22, prep: 10,
        tip: "Rest day dinner — same as Monday. You already know how to make it. Consistency is the goal.",
        repeat: "Same as Mon dinner",
      },
    ],
  },
  {
    day: "Thu", fullDay: "Thursday", workoutTag: "Day C — Pull", isRestDay: false,
    meals: [
      {
        type: "Breakfast", name: "Besan Cheela (2 pcs) + Curd",
        items: ["Besan 70g batter (mixed Tue night)", "Onion + green chilli (pre-chopped)", "Low-fat curd 150g on side"],
        kcal: 380, protein: 26, carbs: 42, fat: 8, prep: 8,
        tip: "Mix batter Wednesday night. Same as Tuesday — you already know the drill.",
        repeat: "Same as Tue breakfast",
      },
      {
        type: "Lunch", name: "Canned Chickpea Salad Bowl",
        items: ["Canned chickpeas 200g (drained, rinsed)", "Cucumber + tomato + onion diced", "Lemon juice + olive oil ½ tsp + chaat masala", "Low-fat curd 100g on side"],
        kcal: 420, protein: 24, carbs: 52, fat: 8, prep: 5,
        tip: "Open can, drain, mix with chopped veg and seasoning. 5 min total. High fibre, keeps you full all afternoon.",
        repeat: "Same as Fri lunch",
      },
      {
        type: "Snack", name: "Greek Yogurt + Roasted Chana",
        items: ["Greek yogurt 150g", "Roasted chana 30g", "Chaat masala pinch"],
        kcal: 190, protein: 22, carbs: 14, fat: 3, prep: 1,
        tip: "Same desk snack. 5th day in a row — that's the point.",
        repeat: "Same snack Mon–Fri",
      },
      {
        type: "Dinner", name: "Tofu Stir-Fry + Salad",
        items: ["Firm tofu 200g (pre-pressed, cubed)", "Bell pepper + broccoli (pre-cut)", "Soy sauce 1 tbsp + garlic paste ½ tsp", "Side: spinach + tomato + lemon salad"],
        kcal: 380, protein: 34, carbs: 18, fat: 16, prep: 10,
        tip: "Same as Tuesday. Tofu already prepped. Pull day — high protein, low carb dinner is perfect.",
        repeat: "Same as Tue dinner",
      },
    ],
  },
  {
    day: "Fri", fullDay: "Friday", workoutTag: "Day D — Legs+Core", isRestDay: false,
    meals: [
      {
        type: "Breakfast", name: "Whey + Oats Shake",
        items: ["Rolled oats 50g (raw, blended)", "Whey protein 1 scoop (30g)", "Low-fat milk 250ml", "Banana ½"],
        kcal: 420, protein: 42, carbs: 48, fat: 6, prep: 3,
        tip: "Last weekday — same quick shake. Pre-measured bag from Sunday batch.",
        repeat: "Same as Mon & Wed breakfast",
      },
      {
        type: "Lunch", name: "Canned Chickpea Salad Bowl",
        items: ["Canned chickpeas 200g (drained, rinsed)", "Cucumber + tomato + onion diced", "Lemon juice + olive oil ½ tsp + chaat masala", "Low-fat curd 100g on side"],
        kcal: 420, protein: 24, carbs: 52, fat: 8, prep: 5,
        tip: "Same as Thursday. No cooking, no reheating. Perfect for a busy Friday.",
        repeat: "Same as Thu lunch",
      },
      {
        type: "Snack", name: "Greek Yogurt + Roasted Chana",
        items: ["Greek yogurt 150g", "Roasted chana 30g", "Chaat masala pinch"],
        kcal: 190, protein: 22, carbs: 14, fat: 3, prep: 1,
        tip: "Last desk snack of the week.",
        repeat: "Same snack Mon–Fri",
      },
      {
        type: "Dinner", name: "Rajma (Canned) + Small Rice + Salad",
        items: ["Canned rajma 200g (drained)", "Onion + tomato + cumin tadka (5 min)", "Brown rice 100g cooked", "Side: cucumber + onion + lemon salad"],
        kcal: 520, protein: 28, carbs: 72, fat: 6, prep: 10,
        tip: "Canned rajma = 5 min tadka and done. Friday treat meal that still hits macros. Smaller rice portion.",
        repeat: "Unique to Fri",
      },
    ],
  },
  {
    day: "Sat", fullDay: "Saturday", workoutTag: "Rest Day", isRestDay: true,
    meals: [
      {
        type: "Breakfast", name: "Moong Dal Chilla + Curd",
        items: ["Moong dal 80g (soaked overnight Fri)", "Grated carrot + green chilli + cumin", "Low-fat curd 150g on side"],
        kcal: 380, protein: 28, carbs: 44, fat: 5, prep: 10,
        tip: "Soak dal Friday night. Saturday morning: blend and pour. Makes 3 cheelas. Weekend — you have 10 min.",
        repeat: "Weekend only",
      },
      {
        type: "Lunch", name: "Paneer Tikka + Big Salad",
        items: ["Paneer 150g (marinated in curd + spices overnight)", "Capsicum + onion chunks", "Big salad: spinach + cucumber + tomato + lemon + olive oil"],
        kcal: 460, protein: 36, carbs: 14, fat: 24, prep: 10,
        tip: "Marinate paneer Friday night. Air-fry or grill 10 min Saturday. No rice — the salad is the base. High protein, low carb rest day.",
        repeat: "Weekend only",
      },
      {
        type: "Snack", name: "Whey Protein Shake",
        items: ["Whey protein 1 scoop (30g)", "Low-fat milk 250ml", "Ice"],
        kcal: 200, protein: 30, carbs: 10, fat: 3, prep: 1,
        tip: "Rest day — lighter snack. Just shake and drink.",
        repeat: "Same as Sun snack",
      },
      {
        type: "Dinner", name: "Dal Khichdi + Salad",
        items: ["Moong dal 60g + rice 60g (one pot)", "Ghee ½ tsp + cumin + turmeric + hing", "Side: tomato + onion + cucumber + lemon salad"],
        kcal: 440, protein: 22, carbs: 64, fat: 6, prep: 10,
        tip: "One pot, one pan. Add everything to pressure cooker, 3 whistles, done. Easiest dinner of the week.",
        repeat: "Same as Sun dinner",
      },
    ],
  },
  {
    day: "Sun", fullDay: "Sunday", workoutTag: "Rest Day + Meal Prep", isRestDay: true,
    meals: [
      {
        type: "Breakfast", name: "Moong Dal Chilla + Curd",
        items: ["Moong dal 80g (soaked overnight Sat)", "Grated carrot + green chilli + cumin", "Low-fat curd 150g on side"],
        kcal: 380, protein: 28, carbs: 44, fat: 5, prep: 10,
        tip: "Same as Saturday. While eating, start the Sunday batch cook: put dal + rice in pressure cooker for the week.",
        repeat: "Same as Sat breakfast",
      },
      {
        type: "Lunch", name: "Chole + Salad (No Rice)",
        items: ["Canned chickpeas 200g", "Onion + tomato + ginger tadka (5 min)", "Amchur + coriander powder + cumin", "Big salad: spinach + cucumber + tomato + lemon"],
        kcal: 420, protein: 22, carbs: 54, fat: 8, prep: 10,
        tip: "Rest day — no rice with chole. The salad fills you up. Batch cook extra chole for the week if you want.",
        repeat: "Unique to Sun",
      },
      {
        type: "Snack", name: "Whey Protein Shake",
        items: ["Whey protein 1 scoop (30g)", "Low-fat milk 250ml", "Ice"],
        kcal: 200, protein: 30, carbs: 10, fat: 3, prep: 1,
        tip: "Post meal-prep shake. Also: portion out 5 oat bags for the week right now.",
        repeat: "Same as Sat snack",
      },
      {
        type: "Dinner", name: "Dal Khichdi + Salad",
        items: ["Moong dal 60g + rice 60g (one pot)", "Ghee ½ tsp + cumin + turmeric + hing", "Side: tomato + onion + cucumber + lemon salad"],
        kcal: 440, protein: 22, carbs: 64, fat: 6, prep: 10,
        tip: "Same as Saturday. Light Sunday dinner. Tomorrow starts the week — you're ready.",
        repeat: "Same as Sat dinner",
      },
    ],
  },
];

// ─── SUNDAY MEAL PREP GUIDE ──────────────────────────────────────────────────
export const MEAL_PREP = [
  { task: "Pressure cook 400g toor dal", time: "20 min", covers: "Mon + Tue + Wed lunch" },
  { task: "Cook 600g brown rice", time: "25 min (parallel)", covers: "Mon + Tue + Wed lunch" },
  { task: "Portion into 5 lunch boxes (dal + rice)", time: "5 min", covers: "Mon–Wed + extras" },
  { task: "Pre-chop onion + tomato (store in box)", time: "5 min", covers: "Mon + Wed + Fri dinners" },
  { task: "Press + cube 2 blocks of tofu (store in box)", time: "5 min", covers: "Tue + Thu dinners" },
  { task: "Pre-cut bell pepper + broccoli (store in box)", time: "5 min", covers: "Tue + Thu dinners" },
  { task: "Portion 5 oat bags (50g each) for shakes", time: "3 min", covers: "Mon + Wed + Fri breakfasts" },
  { task: "Soak moong dal for Saturday chilla", time: "1 min", covers: "Sat breakfast" },
];

// ─── WEEKLY GROCERY LIST ─────────────────────────────────────────────────────
// Streamlined for the simplified repeat-meal plan. Budget: $75 CAD/week.

export const GROCERY_LIST = [
  {
    section: "Produce",
    icon: "🥦",
    color: "#22c55e",
    items: [
      { name: "Cucumber",              qty: "4 large",    est: 3.49, note: "Salads every day" },
      { name: "Tomatoes",              qty: "8 medium",   est: 3.49, note: "Salads + tadkas all week" },
      { name: "Spinach (baby bag)",    qty: "2 × 142g",   est: 5.98, note: "Dinner salads Mon–Fri" },
      { name: "Onions",                qty: "1 kg bag",   est: 2.49, note: "Pre-chop Sunday, used all week" },
      { name: "Bell peppers",          qty: "2 large",    est: 2.49, note: "Tofu stir-fry Tue + Thu" },
      { name: "Broccoli",              qty: "1 head",     est: 2.49, note: "Tofu stir-fry Tue + Thu" },
      { name: "Carrots",               qty: "2 medium",   est: 0.99, note: "Moong dal chilla Sat + Sun" },
      { name: "Capsicum (green)",      qty: "2",          est: 1.99, note: "Paneer tikka Sat" },
      { name: "Bananas",               qty: "1 bunch (6)",est: 1.99, note: "Oats shake Mon + Wed + Fri" },
      { name: "Lemon / lime",          qty: "4",          est: 1.49, note: "Salads every day" },
      { name: "Ginger + garlic paste", qty: "1 small jar",est: 2.49, note: "Tadkas, stir-fry — saves chopping" },
      { name: "Green chillies",        qty: "6",          est: 0.79, note: "Cheela, chilla" },
      { name: "Fresh coriander",       qty: "1 bunch",    est: 1.29, note: "Garnish" },
    ],
  },
  {
    section: "Dairy & Refrigerated",
    icon: "🥛",
    color: "#3b82f6",
    items: [
      { name: "Paneer (block)",              qty: "400g",     est: 6.99, note: "Mon + Wed bhurji, Sat tikka" },
      { name: "Low-fat curd / plain yogurt", qty: "1 kg tub", est: 4.49, note: "Cheela side, tikka marinade, raita" },
      { name: "Greek yogurt (plain 2%)",     qty: "750g tub", est: 5.99, note: "Daily desk snack Mon–Fri" },
      { name: "Low-fat milk",                qty: "2 L",      est: 3.99, note: "Oats shakes + whey shakes" },
      { name: "Ghee",                        qty: "200g jar", est: 4.99, note: "Khichdi + tadkas — lasts 3+ weeks" },
    ],
  },
  {
    section: "Protein",
    icon: "💪",
    color: "#a855f7",
    items: [
      { name: "Firm tofu",            qty: "2 × 350g",       est: 7.98, note: "Tue + Thu stir-fry dinners" },
      { name: "Whey protein isolate", qty: "~350g (partial)", est: 11.99, note: "Daily shakes — buy 1 kg bag, lasts 3 weeks" },
    ],
  },
  {
    section: "Dry Legumes & Grains",
    icon: "🌾",
    color: "#f59e0b",
    items: [
      { name: "Toor dal",                    qty: "500g",      est: 2.99, note: "Sun batch cook — Mon/Tue/Wed lunch" },
      { name: "Moong dal (split yellow)",    qty: "500g",      est: 2.49, note: "Sat + Sun chilla + khichdi" },
      { name: "Chickpeas / chole (canned)",  qty: "3 × 540ml", est: 5.97, note: "Thu + Fri lunch, Sun lunch" },
      { name: "Rajma (canned)",              qty: "1 × 540ml", est: 1.99, note: "Fri dinner" },
      { name: "Brown rice",                  qty: "2 kg bag",  est: 4.49, note: "Sun batch cook + khichdi" },
      { name: "Rolled oats",                 qty: "1 kg bag",  est: 3.49, note: "Mon + Wed + Fri breakfast shakes" },
      { name: "Besan (chickpea flour)",      qty: "500g",      est: 2.49, note: "Tue + Thu cheela" },
      { name: "Whole wheat rotis (frozen)",  qty: "1 pack (10)",est: 3.99, note: "Mon + Wed + Fri dinner — 90 sec in pan" },
      { name: "Roasted chana",               qty: "300g bag",  est: 2.49, note: "Daily desk snack all week" },
    ],
  },
  {
    section: "Pantry & Spices",
    icon: "🫙",
    color: "#f97316",
    items: [
      { name: "Cumin seeds",           qty: "small pack",  est: 1.49, note: "Tadkas all week" },
      { name: "Turmeric powder",       qty: "small jar",   est: 1.49, note: "Dal, bhurji, khichdi" },
      { name: "Garam masala",          qty: "small jar",   est: 1.99, note: "Bhurji, tikka marinade" },
      { name: "Chaat masala",          qty: "small pack",  est: 1.49, note: "Salads + yogurt snack daily" },
      { name: "Amchur (dry mango pwd)",qty: "small pack",  est: 1.29, note: "Chole, chickpea salad" },
      { name: "Ajwain (carom seeds)",  qty: "small pack",  est: 0.99, note: "Besan cheela" },
      { name: "Hing (asafoetida)",     qty: "small jar",   est: 1.99, note: "Dal, khichdi" },
      { name: "Coriander powder",      qty: "small jar",   est: 1.49, note: "Chole, tadkas" },
      { name: "Soy sauce (low sodium)",qty: "250ml bottle",est: 2.49, note: "Tofu stir-fry Tue + Thu" },
      { name: "Olive oil",             qty: "500ml bottle",est: 5.99, note: "Salad dressing + stir-fry" },
    ],
  },
];

export const GROCERY_BUDGET = 75;
export const GROCERY_CURRENCY = "CAD";
