import { useState } from 'react';
import { useTheme, Pill, ProgressBar, SectionHeader, TrophyIcon, GearIcon, DropIcon } from './design';
import { MEAL_PLAN, GROCERY_LIST, GROCERY_BUDGET, GROCERY_CURRENCY } from './mealData';
import { useTrackerData } from './hooks/useTrackerData';

const MEAL_LOG_KEY = 'fitner_meal_log_v1';

function loadMealLog() {
  try {
    const raw = localStorage.getItem(MEAL_LOG_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}
function saveMealLog(log) {
  try { localStorage.setItem(MEAL_LOG_KEY, JSON.stringify(log)); } catch {}
}

// ─── MEAL PLAN SCREEN ─────────────────────────────────────────────────────────
export function MealPlanScreen({ profile }) {
  const { theme: t } = useTheme();
  const [tab, setTab] = useState('plan');
  const [expanded, setExpanded] = useState(null);
  const [checked, setChecked] = useState(new Set());
  const [mealLog, setMealLog] = useState(() => loadMealLog());

  const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
  const day = MEAL_PLAN[todayIdx];
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayLog = mealLog[todayStr] ?? {
    meals: {},
    totalKcal: 0,
    totalProteinG: 0,
    waterGlasses: 0,
  };

  const mealTypes = ['breakfast', 'lunch', 'snack', 'dinner'];
  const mealTypePlan = { Breakfast: 'breakfast', Lunch: 'lunch', Snack: 'snack', Dinner: 'dinner' };

  const logMeal = (mealType, meal, skipped = false) => {
    const key = mealTypePlan[mealType] ?? mealType.toLowerCase();
    const existing = todayLog.meals[key] ?? { logged: false, skipped: false, kcal: 0, proteinG: 0 };
    if (existing.logged || existing.skipped) return; // already logged

    const updated = {
      ...existing,
      logged: !skipped,
      skipped,
      kcal: skipped ? 0 : meal.kcal,
      proteinG: skipped ? 0 : meal.protein,
    };
    const newMeals = { ...todayLog.meals, [key]: updated };
    const totalKcal = Object.values(newMeals).reduce((a, m) => a + (m.kcal ?? 0), 0);
    const totalProteinG = Object.values(newMeals).reduce((a, m) => a + (m.proteinG ?? 0), 0);
    const newLog = { ...mealLog, [todayStr]: { ...todayLog, meals: newMeals, totalKcal, totalProteinG } };
    saveMealLog(newLog);
    setMealLog(newLog);
    if (navigator.vibrate) navigator.vibrate([10]);
  };

  const setWater = (glasses) => {
    const newLog = { ...mealLog, [todayStr]: { ...todayLog, waterGlasses: glasses } };
    saveMealLog(newLog);
    setMealLog(newLog);
  };

  const proteinToday = todayLog.totalProteinG ?? 0;
  const kcalToday = todayLog.totalKcal ?? 0;
  const proteinTarget = profile?.targetProteinG ?? 150;
  const kcalTarget = profile?.targetKcal ?? 1850;
  const waterGlasses = todayLog.waterGlasses ?? 0;

  const groceryTotal = GROCERY_LIST.flatMap(s => s.items).reduce((a, i) => a + i.est, 0);
  const budget = profile.budget || GROCERY_BUDGET;
  const allItems = GROCERY_LIST.flatMap(s => s.items.map((_, i) => `${s.section}-${i}`));

  const MEAL_ICONS = { Breakfast: '🌅', Lunch: '☀️', Snack: '⚡', Dinner: '🌙' };
  const MEAL_COLORS = { Breakfast: t.orange, Lunch: '#22c55e', Snack: '#22d3ee', Dinner: t.purple };

  const proteinColor = proteinToday >= proteinTarget * 0.8 ? t.accent : proteinToday >= proteinTarget * 0.5 ? '#F59E0B' : t.orange;
  const kcalColor = kcalToday >= kcalTarget * 0.8 ? t.accent : kcalToday >= kcalTarget * 0.5 ? '#F59E0B' : t.orange;

  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }} className="screen-fade">
      <div style={{ padding: '14px 20px 0', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, letterSpacing: '0.06em', marginBottom: 12 }}>MEAL PLAN</div>
        <div style={{ display: 'flex', gap: 0, borderBottom: `1px solid ${t.border}` }}>
          {['plan', 'grocery'].map(tb => (
            <button key={tb} onClick={() => setTab(tb)} style={{ flex: 1, padding: '10px 0', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: '0.06em', color: tab === tb ? t.accent : t.muted, borderBottom: `2px solid ${tab === tb ? t.accent : 'transparent'}`, marginBottom: -1, transition: 'color 0.15s' }}>
              {tb === 'plan' ? 'DAILY PLAN' : 'GROCERY LIST'}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 80px' }}>
        {tab === 'plan' ? (
          <>
            {/* Live macro summary */}
            <div style={{ background: t.card, borderRadius: 14, padding: '14px 16px', marginBottom: 16, border: `1px solid ${t.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: t.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Today · {day.fullDay}</span>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: kcalColor }}>{kcalToday} / {kcalTarget} kcal</span>
              </div>
              <ProgressBar value={kcalToday} max={kcalTarget} color={kcalColor} height={5} />
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 10, color: t.muted, fontWeight: 600 }}>Protein</span>
                    <span style={{ fontSize: 10, color: proteinColor, fontWeight: 700 }}>{proteinToday}g / {proteinTarget}g</span>
                  </div>
                  <ProgressBar value={proteinToday} max={proteinTarget} color={proteinColor} height={4} />
                </div>
              </div>
            </div>

            {/* Water tracker */}
            <div style={{ background: t.card, borderRadius: 14, padding: '14px 16px', marginBottom: 16, border: `1px solid ${t.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: t.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>💧 Water</span>
                <span style={{ fontSize: 13, color: t.blue, fontWeight: 700 }}>{waterGlasses} / 8 glasses</span>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} onClick={() => setWater(i < waterGlasses ? i : i + 1)} style={{ flex: 1, height: 32, borderRadius: 8, background: i < waterGlasses ? t.blue : t.bg, border: `1px solid ${i < waterGlasses ? t.blue : t.border}`, cursor: 'pointer', transition: 'all 0.15s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DropIcon size={14} color={i < waterGlasses ? '#fff' : t.border} />
                  </div>
                ))}
              </div>
            </div>

            {day.meals.map((meal, i) => {
              const key = mealTypePlan[meal.type] ?? meal.type.toLowerCase();
              const mealStatus = todayLog.meals[key];
              const isLogged = mealStatus?.logged;
              const isSkipped = mealStatus?.skipped;
              return (
                <div key={i} style={{ background: t.card, borderRadius: 14, marginBottom: 10, border: `1px solid ${isLogged ? MEAL_COLORS[meal.type] + '44' : t.border}`, overflow: 'hidden', animation: `slideInUp 0.2s ${i * 0.05}s both` }}>
                  <div onClick={() => setExpanded(expanded === i ? null : i)} style={{ padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${MEAL_COLORS[meal.type]}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 18, position: 'relative' }}>
                      {MEAL_ICONS[meal.type]}
                      {isLogged && <div style={{ position: 'absolute', bottom: -2, right: -2, width: 14, height: 14, borderRadius: '50%', background: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9 }}>✓</div>}
                      {isSkipped && <div style={{ position: 'absolute', bottom: -2, right: -2, width: 14, height: 14, borderRadius: '50%', background: t.muted, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#fff' }}>✗</div>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: 6, marginBottom: 3 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, color: MEAL_COLORS[meal.type], textTransform: 'uppercase', letterSpacing: '0.06em' }}>{meal.type}</span>
                        <span style={{ fontSize: 10, color: t.muted }}>{meal.prep} min</span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: isSkipped ? t.muted : t.text, textDecoration: isSkipped ? 'line-through' : 'none' }}>{meal.name}</div>
                      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                        <span style={{ fontSize: 11, color: t.orange, fontWeight: 600 }}>{meal.protein}g P</span>
                        <span style={{ fontSize: 11, color: t.blue, fontWeight: 600 }}>{meal.carbs}g C</span>
                        <span style={{ fontSize: 11, color: t.purple, fontWeight: 600 }}>{meal.fat}g F</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: t.text }}>{meal.kcal}</div>
                        <div style={{ fontSize: 10, color: t.muted }}>kcal</div>
                      </div>
                      {!isLogged && !isSkipped && (
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button onClick={(e) => { e.stopPropagation(); logMeal(meal.type, meal, false); }} style={{ width: 28, height: 28, borderRadius: 8, background: `${t.accent}20`, border: `1px solid ${t.accent}44`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>✓</button>
                          <button onClick={(e) => { e.stopPropagation(); logMeal(meal.type, meal, true); }} style={{ width: 28, height: 28, borderRadius: 8, background: `${t.orange}15`, border: `1px solid ${t.orange}33`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>✗</button>
                        </div>
                      )}
                    </div>
                  </div>
                  {expanded === i && (
                    <div style={{ padding: '0 16px 14px', borderTop: `1px solid ${t.border}` }}>
                      <div style={{ paddingTop: 10 }}>
                        {meal.items.map((it, j) => (
                          <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', borderBottom: j < meal.items.length - 1 ? `1px solid ${t.border}` : 'none' }}>
                            <div style={{ width: 5, height: 5, borderRadius: '50%', background: MEAL_COLORS[meal.type], flexShrink: 0 }} />
                            <span style={{ fontSize: 12, color: t.sub }}>{it}</span>
                          </div>
                        ))}
                        {meal.tip && (
                          <div style={{ marginTop: 10, background: t.cardAlt, borderRadius: 8, padding: '8px 12px', display: 'flex', gap: 6 }}>
                            <span style={{ fontSize: 13 }}>💡</span>
                            <span style={{ fontSize: 11, color: t.sub, lineHeight: 1.5 }}>{meal.tip}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </>
        ) : (
          <>
            {/* Budget */}
            <div style={{ background: t.card, borderRadius: 14, padding: '16px', marginBottom: 16, border: `1px solid ${groceryTotal > budget ? t.orange : t.accent}44` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: t.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Weekly Budget</span>
                <div>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: groceryTotal > budget ? t.orange : t.accent }}>${groceryTotal.toFixed(2)}</span>
                  <span style={{ color: t.muted, fontSize: 12 }}> / ${budget} {GROCERY_CURRENCY}</span>
                </div>
              </div>
              <ProgressBar value={groceryTotal} max={budget} color={groceryTotal > budget ? t.orange : t.accent} height={5} />
              <div style={{ marginTop: 6, fontSize: 11, color: groceryTotal > budget ? t.orange : t.accent, fontWeight: 600 }}>
                {groceryTotal > budget ? `⚠ $${(groceryTotal - budget).toFixed(2)} over budget` : `$${(budget - groceryTotal).toFixed(2)} remaining`}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <button onClick={() => setChecked(new Set(allItems))} style={{ flex: 1, padding: '8px', background: '#0d2a1a', border: `1px solid #22c55e40`, borderRadius: 8, color: '#22c55e', fontFamily: "'Bebas Neue', sans-serif", fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>CHECK ALL</button>
              <button onClick={() => setChecked(new Set())} style={{ flex: 1, padding: '8px', background: t.card, border: `1px solid ${t.border}`, borderRadius: 8, color: t.muted, fontFamily: "'Bebas Neue', sans-serif", fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>CLEAR ALL</button>
            </div>

            {GROCERY_LIST.map(section => (
              <div key={section.section} style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 16 }}>{section.icon}</span>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, color: section.color, letterSpacing: '0.08em' }}>{section.section.toUpperCase()}</span>
                </div>
                {section.items.map((item, i) => {
                  const key = `${section.section}-${i}`;
                  const done = checked.has(key);
                  return (
                    <div key={i} onClick={() => setChecked(p => { const n = new Set(p); n.has(key) ? n.delete(key) : n.add(key); return n; })} style={{ background: done ? '#0d2a1a' : t.card, borderRadius: 10, padding: '11px 14px', marginBottom: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: `1px solid ${done ? '#22c55e30' : t.border}`, cursor: 'pointer', transition: 'all 0.15s' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${done ? '#22c55e' : t.border}`, background: done ? '#22c55e' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: t.bg, flexShrink: 0, transition: 'all 0.15s' }}>
                          {done ? '✓' : ''}
                        </div>
                        <div>
                          <span style={{ fontSize: 13, color: done ? t.muted : t.text, textDecoration: done ? 'line-through' : 'none', fontWeight: 600 }}>{item.name}</span>
                          <div style={{ fontSize: 10, color: section.color, marginTop: 1 }}>{item.qty}</div>
                        </div>
                      </div>
                      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontWeight: 700, fontSize: 14, color: done ? t.muted : t.accent }}>${item.est.toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// ─── PROGRESS SCREEN ──────────────────────────────────────────────────────────
export function ProgressScreen({ onNavigate }) {
  const { theme: t } = useTheme();
  const { history, prs, weeklyVolume, streak, adherence } = useTrackerData();
  const [weightLog, setWeightLog] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fitner_weight_log_v1') ?? '[]'); } catch { return []; }
  });
  const [showWeightInput, setShowWeightInput] = useState(false);
  const [weightInput, setWeightInput] = useState('');

  const logWeight = () => {
    const kg = parseFloat(weightInput);
    if (!isNaN(kg) && kg > 30 && kg < 300) {
      const entry = { date: new Date().toISOString().slice(0, 10), weightKg: kg };
      const filtered = weightLog.filter(w => w.date !== entry.date);
      const updated = [...filtered, entry].sort((a, b) => a.date.localeCompare(b.date));
      localStorage.setItem('fitner_weight_log_v1', JSON.stringify(updated));
      setWeightLog(updated);
      setShowWeightInput(false);
      setWeightInput('');
    }
  };

  // Last 8 weeks bar chart from weeklyVolume
  const now = new Date();
  const getISOWeek = (d) => {
    const jan1 = new Date(d.getFullYear(), 0, 1);
    return Math.ceil(((d - jan1) / 86400000 + jan1.getDay() + 1) / 7);
  };
  const weekBars = Array.from({ length: 8 }).map((_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (7 - i - 1) * 7);
    const key = `${d.getFullYear()}-W${String(getISOWeek(d)).padStart(2, '0')}`;
    const vol = weeklyVolume[key] ?? {};
    const total = Object.values(vol).reduce((a, v) => a + v, 0);
    return { key, total, label: `W${getISOWeek(d)}` };
  });
  const maxWeekVol = Math.max(...weekBars.map(w => w.total), 1);

  // Top 6 PRs
  const prList = Object.entries(prs).map(([id, pr]) => ({ id, ...pr }))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  const thisWeek = new Date();
  thisWeek.setDate(thisWeek.getDate() - 7);
  const thisWeekStr = thisWeek.toISOString().slice(0, 10);

  // Weight chart
  const wData = weightLog.slice(-8);
  const latestWeight = wData.length > 0 ? wData[wData.length - 1].weightKg : null;
  const startWeight = wData.length > 0 ? wData[0].weightKg : null;
  const goalWeight = 80;

  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }} className="screen-fade">
      <div style={{ padding: '14px 20px 12px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, letterSpacing: '0.06em' }}>PROGRESS</div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 80px' }}>
        {/* Stats */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          {[
            { label: 'Total Workouts', value: String(history.length), color: t.accent },
            { label: 'Streak', value: String(streak), unit: 'days', color: t.orange },
            { label: 'Adherence', value: adherence.rate != null ? `${adherence.rate}%` : '—', color: t.purple },
          ].map(s => (
            <div key={s.label} style={{ background: t.card, borderRadius: 14, padding: '14px 12px', border: `1px solid ${t.border}`, flex: 1 }}>
              <div style={{ color: t.muted, fontSize: 9, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 4 }}>{s.label}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: s.color, lineHeight: 1 }}>{s.value}</span>
                {s.unit && <span style={{ color: t.muted, fontSize: 10, fontWeight: 600 }}>{s.unit}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Adherence card */}
        {adherence.scheduled > 0 && (
          <div style={{ background: `${t.purple}12`, border: `1px solid ${t.purple}33`, borderRadius: 14, padding: '12px 16px', marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: t.purple, marginBottom: 6 }}>
              {adherence.rate ?? 0}% adherence — last 4 weeks
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ fontSize: 11, color: t.muted }}>{adherence.went} went</span>
              <span style={{ fontSize: 11, color: t.muted }}>·</span>
              <span style={{ fontSize: 11, color: t.orange }}>{adherence.skipped} skipped</span>
              <span style={{ fontSize: 11, color: t.muted }}>·</span>
              <span style={{ fontSize: 11, color: t.muted }}>{adherence.scheduled} scheduled</span>
            </div>
          </div>
        )}

        {/* Weekly volume bar chart */}
        <SectionHeader title="WEEKLY VOLUME (8 WEEKS)" />
        <div style={{ background: t.card, borderRadius: 14, padding: '16px', marginBottom: 20, border: `1px solid ${t.border}` }}>
          {weekBars.every(w => w.total === 0) ? (
            <div style={{ textAlign: 'center', padding: '20px 0', color: t.muted }}>
              <div style={{ fontSize: 11 }}>Log workouts to see volume trend</div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 80 }}>
              {weekBars.map((w, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: '100%', height: `${(w.total / maxWeekVol) * 64}px`, background: i === 7 ? t.accent : `${t.accent}44`, borderRadius: '4px 4px 0 0', minHeight: w.total > 0 ? 8 : 0, transition: 'height 0.5s ease' }} />
                  <div style={{ fontSize: 8, color: t.muted }}>{w.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Body weight sparkline */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: t.text, letterSpacing: '0.06em' }}>BODY WEIGHT</span>
          <button onClick={() => setShowWeightInput(true)} style={{ background: `${t.accent}15`, border: `1px solid ${t.accent}44`, borderRadius: 8, padding: '5px 10px', cursor: 'pointer', color: t.accent, fontSize: 11, fontWeight: 700 }}>+ LOG</button>
        </div>
        <div style={{ background: t.card, borderRadius: 14, padding: '16px', marginBottom: 20, border: `1px solid ${t.border}` }}>
          {wData.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px 0', color: t.muted }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>⚖️</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text, marginBottom: 4 }}>No weight logged yet</div>
              <div style={{ fontSize: 11 }}>Tap "+ LOG" to log today's weight</div>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: t.text }}>{latestWeight?.toFixed(1)}</span>
                  <span style={{ color: t.muted, fontSize: 12, marginLeft: 4 }}>kg</span>
                </div>
                {startWeight && latestWeight < startWeight && (
                  <Pill label={`▼ ${(startWeight - latestWeight).toFixed(1)} kg`} color={t.accent} />
                )}
              </div>
              {wData.length >= 2 && (() => {
                const minW = Math.min(...wData.map(w => w.weightKg)) - 0.5;
                const maxW = Math.max(...wData.map(w => w.weightKg)) + 0.5;
                const pts = wData.map((w, i) => {
                  const x = (i / (wData.length - 1)) * 260;
                  const y = ((w.weightKg - minW) / (maxW - minW)) * 40 + 4;
                  return `${x},${y}`;
                }).join(' ');
                return (
                  <svg width="100%" height="48" viewBox="0 0 260 48" preserveAspectRatio="none">
                    <polyline points={pts} fill="none" stroke={t.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    {wData.map((w, i) => {
                      const x = (i / (wData.length - 1)) * 260;
                      const y = ((w.weightKg - minW) / (maxW - minW)) * 40 + 4;
                      return <circle key={i} cx={x} cy={y} r={i === wData.length - 1 ? 4 : 2} fill={t.accent} />;
                    })}
                  </svg>
                );
              })()}
              <div style={{ marginTop: 10, padding: '8px 12px', background: `${t.accent}10`, borderRadius: 8, border: `1px solid ${t.accent}30` }}>
                <span style={{ fontSize: 11, color: t.accent, fontWeight: 600 }}>🎯 Goal: {goalWeight} kg{latestWeight ? ` · ${(latestWeight - goalWeight).toFixed(1)} kg to go` : ''}</span>
              </div>
            </>
          )}
        </div>

        {/* PRs */}
        <SectionHeader title="PERSONAL RECORDS" />
        {prList.length === 0 ? (
          <div style={{ background: t.card, borderRadius: 14, padding: '24px 20px', marginBottom: 8, border: `1px solid ${t.border}`, textAlign: 'center', color: t.muted }}>
            <div style={{ fontSize: 11 }}>Complete workouts to see your PRs here.</div>
          </div>
        ) : prList.map((pr, i) => {
          const isNew = pr.date >= thisWeekStr;
          return (
            <div key={pr.id} style={{ background: t.card, borderRadius: 12, padding: '14px 16px', marginBottom: 8, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', gap: 12, animation: `slideInUp 0.2s ${i * 0.05}s both` }}>
              <TrophyIcon size={20} color={t.orange} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: t.text }}>{pr.name}</span>
                  {isNew && <span style={{ padding: '1px 6px', borderRadius: 99, background: `${t.accent}22`, border: `1px solid ${t.accent}44`, color: t.accent, fontSize: 9, fontWeight: 700 }}>NEW</span>}
                </div>
                <div style={{ fontSize: 11, color: t.muted }}>{pr.date}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.orange }}>{pr.weight}</span>
                <span style={{ color: t.muted, fontSize: 11, marginLeft: 2 }}>lbs</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weight input modal */}
      {showWeightInput && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 500, background: 'rgba(7,9,15,0.85)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'flex-end', padding: '0 0 20px' }}>
          <div style={{ width: '100%', maxWidth: 390, margin: '0 auto', background: t.surface, borderRadius: '20px 20px 0 0', padding: '24px 20px 30px', border: `1px solid ${t.border}` }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: t.text, marginBottom: 16, letterSpacing: '0.06em' }}>LOG TODAY'S WEIGHT</div>
            <input
              type="number"
              step="0.1"
              value={weightInput}
              onChange={e => setWeightInput(e.target.value)}
              placeholder="e.g. 89.5"
              style={{ width: '100%', background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: '14px 16px', color: t.text, fontSize: 20, outline: 'none', textAlign: 'center', boxSizing: 'border-box', fontFamily: "'Bebas Neue', sans-serif" }}
              autoFocus
            />
            <div style={{ fontSize: 11, color: t.muted, textAlign: 'center', marginTop: 6, marginBottom: 16 }}>kilograms (kg)</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowWeightInput(false)} style={{ flex: 1, padding: '13px', borderRadius: 12, background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, cursor: 'pointer', fontWeight: 700 }}>Cancel</button>
              <button onClick={logWeight} style={{ flex: 1, padding: '13px', borderRadius: 12, background: t.accent, border: 'none', color: t.bg, cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: '0.06em' }}>SAVE</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PROFILE SCREEN ───────────────────────────────────────────────────────────
export function ProfileScreen({ profile, onReset, onNavigate }) {
  const { theme: t } = useTheme();
  const { history, streak } = useTrackerData();

  // Protein streak
  let proteinStreak = 0;
  try {
    const ml = JSON.parse(localStorage.getItem('fitner_meal_log_v1') ?? '{}');
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      if ((ml[key]?.totalProteinG ?? 0) >= 120) proteinStreak++;
      else break;
    }
  } catch {}

  const goalLabel = { muscle: 'Build Muscle', lose: 'Lose Weight', recomposition: '91→80 kg (Recomp)', endure: 'Endurance', health: 'Stay Healthy' };
  const levelLabel = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
  const rows = [
    { label: 'Goal',       value: goalLabel[profile.goal] || 'Recomposition',    color: t.accent  },
    { label: 'Level',      value: levelLabel[profile.level] || 'Intermediate',   color: t.purple  },
    { label: 'Days/Week',  value: `${profile.daysPerWeek || profile.days || 4} days`, color: t.orange },
    { label: 'Budget',     value: `$${profile.budget || 75}/wk CAD`,             color: t.blue    },
    { label: 'Weight',     value: `${profile.weightKg || profile.weight || 91} kg`, color: t.text },
    { label: 'Diet',       value: profile.diet?.length ? profile.diet.join(', ') : 'Vegetarian', color: t.text },
    { label: 'Corrective', value: profile.corrective || 'Genu valgum',           color: t.purple  },
  ];

  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }} className="screen-fade">
      <div style={{ padding: '14px 20px 12px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, letterSpacing: '0.06em' }}>PROFILE</div>
        <button onClick={() => onNavigate('tweaks')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <GearIcon size={22} color={t.muted} />
        </button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 80px' }}>
        {/* Avatar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: `linear-gradient(135deg, ${t.accent}44, ${t.purple}44)`, border: `2px solid ${t.accent}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, color: t.text }}>
            {(profile.name || 'A')[0].toUpperCase()}
          </div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, marginTop: 10, letterSpacing: '0.04em' }}>{profile.name?.toUpperCase() || 'ATHLETE'}</div>
          <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
            <span style={{ padding: '2px 8px', borderRadius: 99, background: `${t.orange}22`, border: `1px solid ${t.orange}44`, color: t.orange, fontSize: 10, fontWeight: 700 }}>{streak}-DAY STREAK</span>
            <span style={{ padding: '2px 8px', borderRadius: 99, background: `${t.accent}22`, border: `1px solid ${t.accent}44`, color: t.accent, fontSize: 10, fontWeight: 700 }}>{history.length} SESSIONS</span>
            {proteinStreak > 0 && <span style={{ padding: '2px 8px', borderRadius: 99, background: `${t.orange}22`, border: `1px solid ${t.orange}44`, color: t.orange, fontSize: 10, fontWeight: 700 }}>🥩 {proteinStreak}-DAY PROTEIN STREAK</span>}
          </div>
        </div>

        <SectionHeader title="YOUR PLAN" />
        <div style={{ background: t.card, borderRadius: 14, overflow: 'hidden', marginBottom: 20, border: `1px solid ${t.border}` }}>
          {rows.map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderBottom: i < rows.length - 1 ? `1px solid ${t.border}` : 'none' }}>
              <span style={{ fontSize: 13, color: t.muted }}>{r.label}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: r.color }}>{r.value}</span>
            </div>
          ))}
        </div>

        <button onClick={onReset} style={{ width: '100%', padding: '14px', borderRadius: 12, cursor: 'pointer', background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, fontWeight: 700, fontSize: 14, transition: 'border-color 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.borderColor = t.orange}
          onMouseLeave={e => e.currentTarget.style.borderColor = t.border}
        >Restart Onboarding</button>
      </div>
    </div>
  );
}
