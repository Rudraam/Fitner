import { useState, useEffect, useRef } from 'react';
import { useTheme, Pill, ProgressBar, SectionHeader, CheckIcon, PlusIcon, MinusIcon, TrophyIcon, HistoryIcon } from './design';
import { WORKOUT_TEMPLATES, WARMUP, COOLDOWN } from './trackerData';
import { useTrackerData } from './hooks/useTrackerData';
import { useCorrectiveCycle } from './hooks/useCorrectiveCycle';

// Knee-dominant exercises that need corrective cues
const KNEE_CUE_MAP = {
  leg_press:    'Drive knees out — track over 2nd toe',
  bss:          'Drive knees out — track over 2nd toe',
  wall_sit:     'Drive knees out — track over 2nd toe',
  hip_thrust:   "Squeeze glutes, don't let knees cave",
  pull_through: "Squeeze glutes, don't let knees cave",
  rdl:          'Neutral spine, soft knee bend, push floor away',
};

function CueChip({ cue, t }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginTop: 4 }}>
      <button onClick={() => setOpen(o => !o)} style={{ background: `${t.purple}18`, border: `1px solid ${t.purple}44`, borderRadius: 99, padding: '2px 10px', cursor: 'pointer', fontSize: 10, color: t.purple, fontWeight: 700 }}>
        🦵 Knee cue {open ? '▲' : '▼'}
      </button>
      {open && <div style={{ marginTop: 6, background: `${t.purple}12`, borderRadius: 8, padding: '8px 12px', fontSize: 11, color: t.sub, lineHeight: 1.5 }}>{cue}</div>}
    </div>
  );
}

// ─── CORRECTIVE BLOCK DISPLAY ─────────────────────────────────────────────────
function CorrectiveBlock({ cycle, t }) {
  const [expandedIdx, setExpandedIdx] = useState(null);
  return (
    <div style={{ marginTop: 20 }}>
      <div style={{ background: `${t.purple}15`, border: `1px solid ${t.purple}44`, borderRadius: 12, padding: '10px 14px', marginBottom: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, color: t.purple, letterSpacing: '0.08em' }}>CORRECTIVE — KNEE ALIGNMENT</div>
          <div style={{ fontSize: 11, color: t.sub, marginTop: 1 }}>{cycle.label} · Week {Math.min(cycle.weekNumber, 16)} of 16</div>
        </div>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: `${t.purple}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🦵</div>
      </div>
      {cycle.exercises.map((ex, i) => (
        <div key={i} style={{ background: `${t.purple}08`, border: `1px solid ${t.purple}33`, borderRadius: 12, padding: '12px 14px', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: `${t.purple}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <TrophyIcon size={13} color={t.purple} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{ex.name}</div>
              <div style={{ fontSize: 11, color: t.purple, marginTop: 1 }}>{ex.sets} sets × {ex.reps}</div>
            </div>
            <span style={{ color: t.muted, fontSize: 11 }}>{expandedIdx === i ? '▲' : '▼'}</span>
          </div>
          {expandedIdx === i && (
            <div style={{ marginTop: 8, padding: '8px 10px', background: `${t.purple}10`, borderRadius: 8, fontSize: 11, color: t.sub, lineHeight: 1.5 }}>
              🦵 Keep knees tracking over 2nd toe throughout. Stop if you feel pain.
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── WORKOUT PLAN SCREEN ──────────────────────────────────────────────────────
export function WorkoutPlanScreen({ onNavigate }) {
  const { theme: t } = useTheme();
  const [selectedId, setSelectedId] = useState(WORKOUT_TEMPLATES[0].id);
  const workout = WORKOUT_TEMPLATES.find(w => w.id === selectedId);

  const programStart = (() => {
    try { return JSON.parse(localStorage.getItem('fitner_profile_v2') ?? '{}').programStartDate ?? '2025-07-14'; } catch { return '2025-07-14'; }
  })();
  const corrective = useCorrectiveCycle(programStart);

  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }} className="screen-fade">
      {/* Header */}
      <div style={{ padding: '16px 20px 12px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, letterSpacing: '0.06em' }}>WORKOUT PLAN</div>
          <button onClick={() => onNavigate('history')} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: `1px solid ${t.border}`, borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: t.muted, fontSize: 12, fontWeight: 600 }}>
            <HistoryIcon size={14} color={t.muted} /> History
          </button>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {WORKOUT_TEMPLATES.map(w => {
            const isSel = selectedId === w.id;
            return (
              <button key={w.id} onClick={() => setSelectedId(w.id)} style={{ flex: 1, padding: '10px 4px', borderRadius: 10, cursor: 'pointer', background: isSel ? `${w.color}25` : t.card, border: `1.5px solid ${isSel ? w.color : t.border}`, transition: 'all 0.15s' }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: isSel ? w.color : t.muted }}>{w.short.split('+')[0].trim().charAt(0)}</div>
                <div style={{ fontSize: 9, color: t.muted, marginTop: 1, fontWeight: 600 }}>{w.short.split(' ')[0]}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
              {workout.muscles.map(m => <Pill key={m} label={m} color={workout.color} />)}
            </div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: t.text, letterSpacing: '0.04em' }}>
              {workout.label.split('—')[1]?.trim().toUpperCase() ?? workout.label.toUpperCase()}
            </div>
          </div>
          <button onClick={() => onNavigate('active', workout.id)} style={{ padding: '10px 18px', borderRadius: 10, background: workout.color, border: 'none', cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, color: t.bg, letterSpacing: '0.06em', transition: 'transform 0.1s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >START</button>
        </div>

        {workout.exercises.map((ex, i) => (
          <div key={i} style={{ background: t.card, borderRadius: 14, padding: '14px 16px', marginBottom: 10, border: `1px solid ${t.border}`, animation: `slideInUp 0.2s ${i * 0.04}s both` }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${workout.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: workout.color, flexShrink: 0 }}>{i + 1}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: t.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ex.name}</span>
                  {ex.tag === 'corrective' && <TrophyIcon size={13} color={t.purple} />}
                </div>
                <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>
                  {ex.sets} sets × {ex.defaultReps} reps
                </div>
                {KNEE_CUE_MAP[ex.id] && <CueChip cue={KNEE_CUE_MAP[ex.id]} t={t} />}
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: ex.defaultWeight > 0 ? workout.color : t.muted }}>
                  {ex.defaultWeight > 0 ? ex.defaultWeight : '—'}
                </div>
                {ex.defaultWeight > 0 && <div style={{ fontSize: 10, color: t.muted }}>lbs</div>}
              </div>
            </div>
          </div>
        ))}

        <CorrectiveBlock cycle={corrective} t={t} />
      </div>
    </div>
  );
}

// ─── WARMUP SCREEN ────────────────────────────────────────────────────────────
function WarmupScreen({ workout, onStart, t }) {
  const [checked, setChecked] = useState(new Set());
  const [timer, setTimer] = useState(300);
  useEffect(() => {
    if (timer <= 0) return;
    const id = setInterval(() => setTimer(s => s - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 20px 14px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, letterSpacing: '0.06em' }}>WARM UP FIRST</div>
        <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>5 min warm-up before {workout.label.split('—')[1]?.trim()}</div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 64, color: timer > 60 ? t.accent : t.orange, lineHeight: 1 }}>{fmt(timer)}</div>
          <div style={{ fontSize: 12, color: t.muted, marginTop: 4 }}>countdown timer</div>
        </div>
        {WARMUP.map((item, i) => {
          const done = checked.has(i);
          return (
            <div key={i} onClick={() => setChecked(p => { const n = new Set(p); n.has(i) ? n.delete(i) : n.add(i); return n; })} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px solid ${t.border}`, cursor: 'pointer' }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${done ? t.accent : t.border}`, background: done ? t.accent : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.15s' }}>
                {done && <CheckIcon size={12} color={t.bg} />}
              </div>
              <span style={{ fontSize: 13, color: done ? t.muted : t.text, textDecoration: done ? 'line-through' : 'none' }}>{item}</span>
            </div>
          );
        })}
        <button onClick={onStart} style={{ width: '100%', padding: '16px', borderRadius: 14, background: t.accent, border: 'none', cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: '0.08em', color: t.bg, marginTop: 24 }}>
          START WORKOUT →
        </button>
      </div>
    </div>
  );
}

// ─── COOLDOWN SCREEN ──────────────────────────────────────────────────────────
function CooldownScreen({ onSave, t }) {
  const [checked, setChecked] = useState(new Set());
  const [timer, setTimer] = useState(180);
  useEffect(() => {
    if (timer <= 0) return;
    const id = setInterval(() => setTimer(s => s - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 20px 14px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.accent, letterSpacing: '0.06em' }}>COOL DOWN 🎉</div>
        <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>Great workout! Stretch it out.</div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 64, color: t.blue, lineHeight: 1 }}>{fmt(timer)}</div>
        </div>
        {COOLDOWN.map((item, i) => {
          const done = checked.has(i);
          return (
            <div key={i} onClick={() => setChecked(p => { const n = new Set(p); n.has(i) ? n.delete(i) : n.add(i); return n; })} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px solid ${t.border}`, cursor: 'pointer' }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${done ? t.blue : t.border}`, background: done ? t.blue : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.15s' }}>
                {done && <CheckIcon size={12} color={t.bg} />}
              </div>
              <span style={{ fontSize: 13, color: done ? t.muted : t.text, textDecoration: done ? 'line-through' : 'none' }}>{item}</span>
            </div>
          );
        })}
        <button onClick={onSave} style={{ width: '100%', padding: '16px', borderRadius: 14, background: t.accent, border: 'none', cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: '0.08em', color: t.bg, marginTop: 24 }}>
          DONE — SAVE WORKOUT ✓
        </button>
      </div>
    </div>
  );
}

// ─── ACTIVE WORKOUT SCREEN ────────────────────────────────────────────────────
export function ActiveWorkoutScreen({ onBack, workoutId, onNavigate }) {
  const { theme: t } = useTheme();
  const { addSession } = useTrackerData();
  const workout = WORKOUT_TEMPLATES.find(w => w.id === workoutId) ?? WORKOUT_TEMPLATES[0];

  const programStart = (() => {
    try { return JSON.parse(localStorage.getItem('fitner_profile_v2') ?? '{}').programStartDate ?? '2025-07-14'; } catch { return '2025-07-14'; }
  })();
  const corrective = useCorrectiveCycle(programStart);

  // Merge corrective exercises into the exercise list
  const correctiveExercises = corrective.exercises.map((ex, i) => ({
    id: `corrective_${i}`,
    name: ex.name,
    muscle: 'VMO/Glutes',
    sets: ex.sets ?? 3,
    defaultWeight: 0,
    defaultReps: ex.reps,
    tag: 'corrective',
  }));
  const allExercises = [...workout.exercises, ...correctiveExercises];

  const [phase, setPhase] = useState('warmup'); // warmup | workout | cooldown
  const [exIdx, setExIdx] = useState(0);
  const [setsDone, setSetsDone] = useState({});
  const [completedSets, setCompletedSets] = useState({}); // { exId: [{weight, reps}] }
  const [resting, setResting] = useState(false);
  const [restSecs, setRestSecs] = useState(90);
  const [elapsed, setElapsed] = useState(0);
  const [weights, setWeights] = useState(() =>
    Object.fromEntries(allExercises.map(e => [e.id, e.defaultWeight]))
  );
  const restRef = useRef(null);

  useEffect(() => {
    if (phase !== 'workout') return;
    const id = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (!resting) return;
    if (restSecs <= 0) { setResting(false); setRestSecs(90); return; }
    restRef.current = setTimeout(() => setRestSecs(s => s - 1), 1000);
    return () => clearTimeout(restRef.current);
  }, [resting, restSecs]);

  const ex = allExercises[exIdx];
  const done = setsDone[ex?.id] || 0;
  const totalSets = ex?.sets ?? 3;
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const totalCompleted = Object.values(setsDone).reduce((a, b) => a + b, 0);
  const totalSetsAll = allExercises.reduce((a, e) => a + (e.sets ?? 3), 0);
  const prog = totalSetsAll ? (totalCompleted / totalSetsAll) * 100 : 0;
  const allDone = totalCompleted >= totalSetsAll;
  const isCorrectivePhase = exIdx >= workout.exercises.length;

  const logSet = () => {
    if (!ex) return;
    const newDone = done + 1;
    setSetsDone(s => ({ ...s, [ex.id]: newDone }));
    const setData = { weight: weights[ex.id] ?? 0, reps: ex.defaultReps, completed: true };
    setCompletedSets(cs => ({ ...cs, [ex.id]: [...(cs[ex.id] ?? []), setData] }));
    if (navigator.vibrate) navigator.vibrate([10]);
    if (newDone >= totalSets && exIdx < allExercises.length - 1) {
      setResting(true); setRestSecs(90);
      setTimeout(() => setExIdx(i => i + 1), 100);
    } else if (newDone < totalSets) {
      setResting(true); setRestSecs(60);
    }
  };

  const adjWeight = delta => setWeights(w => ({ ...w, [ex.id]: Math.max(0, (w[ex.id] || 0) + delta) }));

  const handleFinish = () => {
    if (!allDone) { logSet(); return; }
    setPhase('cooldown');
  };

  const saveAndExit = () => {
    const session = {
      id: `s_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      workoutId: workout.id,
      workoutName: workout.label,
      templateId: workout.id,
      label: workout.label,
      date: new Date().toISOString().slice(0, 10),
      durationSeconds: elapsed,
      duration: Math.round(elapsed / 60),
      exercises: allExercises.map(ex => ({
        id: ex.id,
        name: ex.name,
        muscle: ex.muscle,
        sets: (completedSets[ex.id] ?? []).map(s => ({ w: s.weight, r: s.reps })),
        bestWeight: Math.max(0, ...(completedSets[ex.id] ?? []).map(s => s.weight)),
        totalSets: (completedSets[ex.id] ?? []).length,
        pr: false,
      })),
    };
    addSession(session);
    if (navigator.vibrate) navigator.vibrate([30, 20, 30]);
    onBack();
  };

  if (phase === 'warmup') {
    return <WarmupScreen workout={workout} onStart={() => setPhase('workout')} t={t} />;
  }

  if (phase === 'cooldown') {
    return <CooldownScreen onSave={saveAndExit} t={t} />;
  }

  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column', position: 'relative' }} className="screen-enter-up">
      {/* Header */}
      <div style={{ padding: '14px 20px 12px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', color: t.muted, cursor: 'pointer', fontSize: 22, lineHeight: 1 }}>←</button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: t.text, letterSpacing: '0.06em' }}>
              {workout.label.split('—')[1]?.trim().toUpperCase() ?? workout.label.toUpperCase()}
            </div>
            <div style={{ fontSize: 12, color: t.accent, fontWeight: 700 }}>{fmt(elapsed)}</div>
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 700, color: isCorrectivePhase ? t.purple : t.accent }}>{exIdx + 1}/{allExercises.length}</div>
        </div>
        <div style={{ marginTop: 10 }}>
          <ProgressBar value={prog} color={workout.color} height={3} />
        </div>
      </div>

      {/* Rest Timer Overlay */}
      {resting && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 50, background: 'rgba(7,9,15,0.92)', backdropFilter: 'blur(8px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }} className="screen-fade">
          <div style={{ color: t.muted, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Rest Period</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 80, color: t.accent, lineHeight: 1 }}>{fmt(restSecs)}</div>
          <div style={{ width: 200 }}>
            <ProgressBar value={90 - restSecs} max={90} color={t.accent} height={4} />
          </div>
          <button onClick={() => { setResting(false); setRestSecs(90); }} style={{ padding: '12px 32px', borderRadius: 12, background: t.card, border: `1px solid ${t.border}`, color: t.sub, fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>Skip Rest</button>
        </div>
      )}

      {/* Exercise content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 20px' }}>
        {/* Exercise nav dots */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
          {allExercises.map((e, i) => {
            const isCorr = i >= workout.exercises.length;
            const dotColor = isCorr ? t.purple : workout.color;
            return (
              <div key={i} onClick={() => setExIdx(i)} style={{ flex: 1, height: 4, borderRadius: 99, cursor: 'pointer', background: i < exIdx ? dotColor : i === exIdx ? `${dotColor}88` : t.card, transition: 'background 0.3s' }} />
            );
          })}
        </div>

        {/* Corrective section label */}
        {isCorrectivePhase && (
          <div style={{ background: `${t.purple}15`, border: `1px solid ${t.purple}44`, borderRadius: 10, padding: '8px 12px', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 14 }}>🦵</span>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, color: t.purple, letterSpacing: '0.08em' }}>CORRECTIVE — KNEE ALIGNMENT</span>
          </div>
        )}

        {/* Current exercise card */}
        <div style={{ background: isCorrectivePhase ? `${t.purple}12` : `${workout.color}12`, border: `1px solid ${isCorrectivePhase ? t.purple : workout.color}44`, borderRadius: 16, padding: '20px', marginBottom: 20 }} className="screen-scale">
          <Pill label={isCorrectivePhase ? 'Corrective' : `Exercise ${exIdx + 1}`} color={isCorrectivePhase ? t.purple : workout.color} />
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: t.text, marginTop: 8, letterSpacing: '0.04em' }}>{ex.name.toUpperCase()}</div>
          <div style={{ color: t.muted, fontSize: 13, marginTop: 4 }}>{ex.defaultReps} reps · {ex.muscle}</div>
          {KNEE_CUE_MAP[ex.id] && (
            <div style={{ marginTop: 8, background: `${t.purple}15`, borderRadius: 8, padding: '6px 10px', fontSize: 11, color: t.purple }}>
              🦵 {KNEE_CUE_MAP[ex.id]}
            </div>
          )}

          {/* Weight adjuster */}
          {ex.defaultWeight > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, marginTop: 20 }}>
              <button onClick={() => adjWeight(-5)} style={{ width: 44, height: 44, borderRadius: 12, background: t.card, border: `1px solid ${t.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.1s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <MinusIcon color={t.text} />
              </button>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 52, color: workout.color, lineHeight: 1 }}>{weights[ex.id]}</div>
                <div style={{ color: t.muted, fontSize: 12 }}>lbs</div>
              </div>
              <button onClick={() => adjWeight(5)} style={{ width: 44, height: 44, borderRadius: 12, background: t.card, border: `1px solid ${t.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.1s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <PlusIcon color={t.text} />
              </button>
            </div>
          )}
        </div>

        {/* Sets */}
        <SectionHeader title="SETS" />
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {Array.from({ length: totalSets }).map((_, i) => {
            const isComp = i < done;
            return (
              <div key={i} style={{ flex: 1, aspectRatio: '1', borderRadius: 10, background: isComp ? workout.color : t.card, border: `1px solid ${isComp ? workout.color : t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                {isComp
                  ? <CheckIcon size={16} color={t.bg} />
                  : <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: t.muted }}>{i + 1}</span>}
              </div>
            );
          })}
        </div>

        <button onClick={handleFinish} style={{ width: '100%', padding: '16px', borderRadius: 14, background: allDone ? t.accent : done >= totalSets ? `${isCorrectivePhase ? t.purple : workout.color}60` : (isCorrectivePhase ? t.purple : workout.color), border: 'none', cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: '0.08em', color: t.bg, transition: 'all 0.2s' }}>
          {allDone ? '🎉 FINISH WORKOUT' : done >= totalSets ? '→ NEXT EXERCISE' : `LOG SET ${done + 1}`}
        </button>
      </div>
    </div>
  );
}
