
// ─── DATA ─────────────────────────────────────────────────────────────────────
const WORKOUTS = {
  A: {
    name: 'Push Day', muscles: ['Chest','Shoulders','Triceps'], color: T.accent,
    exercises: [
      { name: 'Bench Press',        sets: 4, reps: '6–8',  weight: 185, pr: true  },
      { name: 'Overhead Press',     sets: 3, reps: '8–10', weight: 115, pr: false },
      { name: 'Incline DB Press',   sets: 3, reps: '10–12',weight: 65,  pr: false },
      { name: 'Lateral Raises',     sets: 4, reps: '15',   weight: 20,  pr: false },
      { name: 'Tricep Pushdown',    sets: 3, reps: '12–15',weight: 50,  pr: false },
    ],
  },
  B: {
    name: 'Pull Day', muscles: ['Back','Biceps'], color: T.purple,
    exercises: [
      { name: 'Deadlift',           sets: 4, reps: '4–6',  weight: 275, pr: true  },
      { name: 'Barbell Row',        sets: 3, reps: '6–8',  weight: 155, pr: false },
      { name: 'Lat Pulldown',       sets: 3, reps: '10–12',weight: 130, pr: false },
      { name: 'Cable Row',          sets: 3, reps: '12',   weight: 120, pr: false },
      { name: 'Barbell Curl',       sets: 3, reps: '10–12',weight: 75,  pr: false },
    ],
  },
  C: {
    name: 'Leg Day', muscles: ['Quads','Hamstrings','Glutes'], color: T.orange,
    exercises: [
      { name: 'Back Squat',         sets: 4, reps: '5–6',  weight: 225, pr: false },
      { name: 'Romanian Deadlift',  sets: 3, reps: '8–10', weight: 185, pr: true  },
      { name: 'Leg Press',          sets: 3, reps: '12',   weight: 360, pr: false },
      { name: 'Walking Lunges',     sets: 3, reps: '12ea', weight: 50,  pr: false },
      { name: 'Calf Raises',        sets: 4, reps: '15–20',weight: 135, pr: false },
    ],
  },
  D: {
    name: 'Full Body', muscles: ['Core','Compound'], color: T.blue,
    exercises: [
      { name: 'Power Clean',        sets: 4, reps: '3–5',  weight: 155, pr: false },
      { name: 'Bulgarian Split Sq', sets: 3, reps: '8ea',  weight: 85,  pr: false },
      { name: 'Pull-ups',           sets: 3, reps: '8–10', weight: 0,   pr: false },
      { name: 'Ab Wheel Rollout',   sets: 3, reps: '12',   weight: 0,   pr: false },
      { name: 'Plank Hold',         sets: 3, reps: '45s',  weight: 0,   pr: false },
    ],
  },
};

const SCHEDULE = ['A','B','rest','C','D','rest','rest'];
const DAY_NAMES = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const TODAY = 3; // Thursday

const MEALS = [
  {
    label: 'Breakfast', time: '7:30 AM', calories: 520,
    protein: 42, carbs: 58, fat: 12,
    name: 'Oatmeal Protein Bowl',
    items: ['1 cup rolled oats','1 scoop whey protein','1 banana','1 tbsp peanut butter','Handful of blueberries'],
    tags: ['High Protein'],
  },
  {
    label: 'Lunch', time: '12:30 PM', calories: 680,
    protein: 58, carbs: 72, fat: 14,
    name: 'Chicken Rice Bowl',
    items: ['6oz grilled chicken breast','1 cup white rice','1 cup broccoli','2 tbsp teriyaki sauce','Sesame seeds'],
    tags: ['Meal Prep'],
  },
  {
    label: 'Snack', time: '3:30 PM', calories: 210,
    protein: 20, carbs: 22, fat: 5,
    name: 'Greek Yogurt & Berries',
    items: ['1 cup non-fat Greek yogurt','Mixed berries','1 tbsp honey'],
    tags: [],
  },
  {
    label: 'Dinner', time: '7:00 PM', calories: 690,
    protein: 52, carbs: 45, fat: 22,
    name: 'Salmon & Sweet Potato',
    items: ['6oz Atlantic salmon','1 medium sweet potato','2 cups mixed greens','Olive oil dressing','Lemon juice'],
    tags: ['High Protein','Omega-3'],
  },
];

const GROCERY = [
  { item: 'Chicken Breast (3 lbs)', cat: 'Protein', cost: 9.99 },
  { item: 'Atlantic Salmon (1 lb)', cat: 'Protein', cost: 11.99 },
  { item: 'Whey Protein (2 lbs)',   cat: 'Protein', cost: 18.00 },
  { item: 'Greek Yogurt (32oz)',     cat: 'Dairy',   cost: 5.49 },
  { item: 'Rolled Oats (42oz)',      cat: 'Grains',  cost: 4.99 },
  { item: 'White Rice (2 lbs)',      cat: 'Grains',  cost: 3.49 },
  { item: 'Sweet Potatoes (3 lbs)', cat: 'Produce', cost: 4.29 },
  { item: 'Broccoli (2 heads)',      cat: 'Produce', cost: 3.99 },
  { item: 'Bananas (bunch)',         cat: 'Produce', cost: 1.89 },
  { item: 'Mixed Berries (frozen)', cat: 'Produce', cost: 6.49 },
  { item: 'Mixed Greens (5oz)',      cat: 'Produce', cost: 4.29 },
  { item: 'Eggs (dozen)',            cat: 'Protein', cost: 3.99 },
];

// ─── DASHBOARD SCREEN ────────────────────────────────────────────────────────
function DashboardScreen({ onNavigate, profile }) {
  const todayWorkout = WORKOUTS[SCHEDULE[TODAY]];
  const quotes = [
    '"The only bad workout is the one that didn\'t happen."',
    '"Push harder than yesterday if you want a different tomorrow."',
    '"Your body can stand almost anything. It\'s your mind you have to convince."',
  ];
  const [quote] = React.useState(quotes[Math.floor(Math.random() * quotes.length)]);

  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px 20px',
        background: `linear-gradient(180deg, ${T.surface} 0%, transparent 100%)`,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: T.muted, fontSize: 12, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>GOOD MORNING</div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, color: T.text, letterSpacing: '0.04em' }}>{profile.name || 'ATHLETE'} 👋</div>
          </div>
          <FitnerLogo size={30} showText={false} />
        </div>
        {/* Quote */}
        <div style={{
          marginTop: 14, background: T.card, borderRadius: 12,
          padding: '12px 16px', borderLeft: `3px solid ${T.accent}`,
        }}>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontStyle: 'italic', color: T.sub, lineHeight: 1.5 }}>{quote}</div>
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Streak & Stats */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <div style={{
            flex: 1.2, background: `linear-gradient(135deg, ${T.accent}20, ${T.accent}08)`,
            border: `1px solid ${T.accent}44`, borderRadius: 14, padding: '14px 16px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <FireIcon size={18} />
              <span style={{ color: T.muted, fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: "'DM Sans',sans-serif" }}>Streak</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, color: T.accent, lineHeight: 1 }}>12</span>
              <span style={{ color: T.muted, fontSize: 12, fontFamily: "'DM Sans',sans-serif" }}>days</span>
            </div>
          </div>
          <StatCard label="This Week" value="3" unit="workouts" color={T.purple} />
          <StatCard label="Total" value="47" unit="sessions" color={T.blue} />
        </div>

        {/* Weekly Schedule */}
        <SectionHeader title="THIS WEEK" />
        <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
          {DAY_NAMES.map((d, i) => {
            const w = SCHEDULE[i];
            const isToday = i === TODAY;
            const isRest = w === 'rest';
            const isPast = i < TODAY;
            const workout = !isRest ? WORKOUTS[w] : null;
            return (
              <div key={d} style={{
                flex: 1, borderRadius: 10, padding: '8px 4px',
                background: isToday ? `${T.accent}20` : T.card,
                border: `1px solid ${isToday ? T.accent : T.border}`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: isToday ? T.accent : T.muted, fontFamily: "'DM Sans',sans-serif", letterSpacing: '0.04em' }}>{d}</div>
                <div style={{
                  width: 22, height: 22, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isPast ? `${T.accent}40` : isToday ? T.accent : isRest ? 'transparent' : T.card,
                  fontSize: 9, fontWeight: 700,
                }}>
                  {isPast ? <CheckIcon size={12} color={T.bg} /> :
                   isRest ? <span style={{ color: T.muted }}>–</span> :
                   <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, color: isToday ? T.bg : workout.color }}>{w}</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Today's Workout */}
        <SectionHeader title="TODAY'S PLAN" action="Start →" onAction={() => onNavigate('workout')} />
        <div onClick={() => onNavigate('workout')} style={{
          background: `linear-gradient(135deg, ${todayWorkout.color}22, ${todayWorkout.color}08)`,
          border: `1px solid ${todayWorkout.color}55`,
          borderRadius: 16, padding: '18px', marginBottom: 20, cursor: 'pointer',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <Pill label={`Day ${SCHEDULE[TODAY]}`} color={todayWorkout.color} />
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: T.text, marginTop: 6, letterSpacing: '0.04em' }}>{todayWorkout.name}</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                {todayWorkout.muscles.map(m => <Pill key={m} label={m} color={T.sub} />)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: todayWorkout.color }}>{todayWorkout.exercises.length}</div>
              <div style={{ color: T.muted, fontSize: 11, fontFamily: "'DM Sans',sans-serif" }}>exercises</div>
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <ProgressBar value={0} max={todayWorkout.exercises.length} color={todayWorkout.color} height={3} />
          </div>
        </div>

        {/* Quick AI prompt */}
        <div onClick={() => onNavigate('coach')} style={{
          background: T.card, border: `1px solid ${T.border}`,
          borderRadius: 14, padding: '14px 16px', marginBottom: 20, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: `${T.purple}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <AIIcon size={18} color={T.purple} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, color: T.text }}>Ask your AI Coach</div>
            <div style={{ fontSize: 11, color: T.muted, marginTop: 1 }}>"How should I warm up for today?"</div>
          </div>
          <ChevronRight color={T.muted} />
        </div>

        {/* Macros Today */}
        <SectionHeader title="TODAY'S MACROS" action="Full Plan →" onAction={() => onNavigate('meals')} />
        <div style={{ background: T.card, borderRadius: 14, padding: '16px', marginBottom: 20, border: `1px solid ${T.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: T.accent }}>2,100</span>
              <span style={{ color: T.muted, fontSize: 12, fontFamily: "'DM Sans',sans-serif", marginLeft: 4 }}>/ 2,400 kcal</span>
            </div>
            <Pill label="87% tracked" color={T.accent} />
          </div>
          <ProgressBar value={2100} max={2400} color={T.accent} height={6} />
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            {[{label:'Protein',val:172,max:200,color:T.orange},{label:'Carbs',val:195,max:240,color:T.blue},{label:'Fat',val:53,max:65,color:T.purple}].map(m => (
              <div key={m.label} style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 10, color: T.muted, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>{m.label}</span>
                  <span style={{ fontSize: 10, color: m.color, fontFamily: "'DM Sans',sans-serif", fontWeight: 700 }}>{m.val}g</span>
                </div>
                <ProgressBar value={m.val} max={m.max} color={m.color} height={3} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── WORKOUT PLAN SCREEN ──────────────────────────────────────────────────────
function WorkoutPlanScreen({ onNavigate }) {
  const [selectedDay, setSelectedDay] = React.useState('A');
  const workout = WORKOUTS[selectedDay];

  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 20px 12px', background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: T.text, letterSpacing: '0.06em' }}>WORKOUT PLAN</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          {Object.keys(WORKOUTS).map(k => {
            const w = WORKOUTS[k];
            const isSel = selectedDay === k;
            return (
              <button key={k} onClick={() => setSelectedDay(k)} style={{
                flex: 1, padding: '10px 4px', borderRadius: 10, cursor: 'pointer',
                background: isSel ? `${w.color}25` : T.card,
                border: `1.5px solid ${isSel ? w.color : T.border}`,
                transition: 'all 0.15s',
              }}>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, color: isSel ? w.color : T.muted }}>{k}</div>
                <div style={{ fontSize: 9, color: T.muted, fontFamily: "'DM Sans',sans-serif", marginTop: 1, fontWeight: 600 }}>{w.name.split(' ')[0]}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {workout.muscles.map(m => <Pill key={m} label={m} color={workout.color} />)}
            </div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, color: T.text, marginTop: 6, letterSpacing: '0.04em' }}>{workout.name.toUpperCase()}</div>
          </div>
          <button onClick={() => onNavigate('active')} style={{
            padding: '10px 18px', borderRadius: 10, background: workout.color,
            border: 'none', cursor: 'pointer', fontFamily: "'Bebas Neue',sans-serif",
            fontSize: 15, color: T.bg, letterSpacing: '0.06em',
          }}>START</button>
        </div>

        {workout.exercises.map((ex, i) => (
          <div key={i} style={{
            background: T.card, borderRadius: 14, padding: '14px 16px', marginBottom: 10,
            border: `1px solid ${ex.pr ? `${workout.color}44` : T.border}`,
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: `${workout.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, color: workout.color,
              flexShrink: 0,
            }}>{i + 1}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                <span style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, color: T.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ex.name}</span>
                {ex.pr && <TrophyIcon size={13} color={workout.color} />}
              </div>
              <div style={{ fontSize: 12, color: T.muted, fontFamily: "'DM Sans',sans-serif", marginTop: 2, whiteSpace: 'nowrap' }}>
                {ex.sets} sets × {ex.reps} reps
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, color: ex.weight > 0 ? workout.color : T.muted }}>
                {ex.weight > 0 ? ex.weight : '—'}
              </div>
              {ex.weight > 0 && <div style={{ fontSize: 10, color: T.muted, fontFamily: "'DM Sans',sans-serif" }}>lbs</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ACTIVE WORKOUT SCREEN ───────────────────────────────────────────────────
function ActiveWorkoutScreen({ onBack }) {
  const workout = WORKOUTS['A'];
  const [exIdx, setExIdx] = React.useState(0);
  const [setsDone, setSetsDone] = React.useState({});
  const [resting, setResting] = React.useState(false);
  const [restSecs, setRestSecs] = React.useState(90);
  const [elapsed, setElapsed] = React.useState(0);
  const [weights, setWeights] = React.useState(() =>
    Object.fromEntries(workout.exercises.map(e => [e.name, e.weight]))
  );

  React.useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  React.useEffect(() => {
    if (!resting) return;
    if (restSecs <= 0) { setResting(false); setRestSecs(90); return; }
    const t = setTimeout(() => setRestSecs(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resting, restSecs]);

  const ex = workout.exercises[exIdx];
  const done = setsDone[ex.name] || 0;
  const totalSets = ex.sets;
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`;
  const totalCompleted = Object.values(setsDone).reduce((a, b) => a + b, 0);
  const totalSetsAll = workout.exercises.reduce((a, e) => a + e.sets, 0);

  const logSet = () => {
    const newDone = done + 1;
    setSetsDone(s => ({ ...s, [ex.name]: newDone }));
    if (newDone >= totalSets) {
      if (exIdx < workout.exercises.length - 1) {
        setResting(true); setRestSecs(90);
        setTimeout(() => { setExIdx(i => i + 1); }, 0);
      }
    } else {
      setResting(true); setRestSecs(90);
    }
  };

  const adjWeight = (delta) => setWeights(w => ({ ...w, [ex.name]: Math.max(0, (w[ex.name] || 0) + delta) }));
  const prog = (totalCompleted / totalSetsAll) * 100;

  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '14px 20px 12px', background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', color: T.muted, cursor: 'pointer', fontSize: 22 }}>←</button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: T.text, letterSpacing: '0.06em' }}>{workout.name.toUpperCase()}</div>
            <div style={{ fontSize: 12, color: T.muted, fontFamily: "'DM Sans',sans-serif" }}>{fmt(elapsed)}</div>
          </div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700, color: T.accent }}>{exIdx + 1}/{workout.exercises.length}</div>
        </div>
        <div style={{ marginTop: 10 }}>
          <ProgressBar value={prog} color={T.accent} height={3} />
        </div>
      </div>

      {/* Rest Timer Overlay */}
      {resting && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 50,
          background: 'rgba(7,9,15,0.92)', backdropFilter: 'blur(8px)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16,
        }}>
          <div style={{ color: T.muted, fontSize: 12, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Rest Period</div>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 72, color: T.accent, lineHeight: 1 }}>{fmt(restSecs)}</div>
          <div style={{ width: 200 }}>
            <ProgressBar value={90 - restSecs} max={90} color={T.accent} height={4} />
          </div>
          <button onClick={() => { setResting(false); setRestSecs(90); }} style={{
            padding: '12px 32px', borderRadius: 12, background: T.card, border: `1px solid ${T.border}`,
            color: T.sub, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, cursor: 'pointer', fontSize: 14,
          }}>Skip Rest</button>
        </div>
      )}

      {/* Exercise */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 80px' }}>
        {/* Exercise nav */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
          {workout.exercises.map((e, i) => (
            <div key={i} onClick={() => setExIdx(i)} style={{
              flex: 1, height: 4, borderRadius: 99, cursor: 'pointer',
              background: i < exIdx ? T.accent : i === exIdx ? `${T.accent}88` : T.card,
            }} />
          ))}
        </div>

        {/* Current exercise */}
        <div style={{ background: `${T.accent}12`, border: `1px solid ${T.accent}44`, borderRadius: 16, padding: '20px', marginBottom: 20 }}>
          <Pill label={`Exercise ${exIdx + 1}`} />
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: T.text, marginTop: 8, letterSpacing: '0.04em' }}>{ex.name.toUpperCase()}</div>
          <div style={{ color: T.muted, fontSize: 13, fontFamily: "'DM Sans',sans-serif", marginTop: 4 }}>{ex.reps} reps</div>

          {/* Weight adjuster */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 20 }}>
            <button onClick={() => adjWeight(-5)} style={{ width: 44, height: 44, borderRadius: 12, background: T.card, border: `1px solid ${T.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MinusIcon color={T.text} />
            </button>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 48, color: T.accent, lineHeight: 1 }}>{weights[ex.name]}</div>
              <div style={{ color: T.muted, fontSize: 12, fontFamily: "'DM Sans',sans-serif" }}>lbs</div>
            </div>
            <button onClick={() => adjWeight(5)} style={{ width: 44, height: 44, borderRadius: 12, background: T.card, border: `1px solid ${T.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PlusIcon color={T.text} />
            </button>
          </div>
        </div>

        {/* Sets */}
        <SectionHeader title="SETS" />
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {Array.from({ length: totalSets }).map((_, i) => {
            const isComp = i < done;
            return (
              <div key={i} style={{
                flex: 1, aspectRatio: '1', borderRadius: 10,
                background: isComp ? T.accent : T.card,
                border: `1px solid ${isComp ? T.accent : T.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {isComp ? <CheckIcon size={16} color={T.bg} /> :
                  <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: T.muted }}>{i + 1}</span>}
              </div>
            );
          })}
        </div>

        <button onClick={logSet} disabled={done >= totalSets} style={{
          width: '100%', padding: '16px', borderRadius: 14,
          background: done >= totalSets ? T.card : T.accent,
          border: 'none', cursor: done >= totalSets ? 'default' : 'pointer',
          fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: '0.08em',
          color: done >= totalSets ? T.muted : T.bg,
        }}>
          {done >= totalSets ? '✓ COMPLETE' : `LOG SET ${done + 1}`}
        </button>
      </div>
    </div>
  );
}

Object.assign(window, {
  WORKOUTS, SCHEDULE, DAY_NAMES, MEALS, GROCERY, TODAY,
  DashboardScreen, WorkoutPlanScreen, ActiveWorkoutScreen,
});
