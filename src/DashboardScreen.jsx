import { useState } from 'react';
import { useTheme, FitnerLogo, FireIcon, CheckIcon, ChevronRight, AIIcon, Pill, ProgressBar, StatCard, SectionHeader } from './design';
import { WORKOUT_TEMPLATES } from './trackerData';
import { useTrackerData } from './hooks/useTrackerData';

const SCHEDULE = ['push', 'legs', null, 'pull', 'legs2', null, null];
const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TODAY = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

const QUOTES = [
  '"The only bad workout is the one that didn\'t happen."',
  '"Push harder than yesterday if you want a different tomorrow."',
  '"Your body can stand almost anything. It\'s your mind you have to convince."',
  '"Fall down seven times, get up eight."',
  '"Success starts with self-discipline."',
  '"Be stronger than your excuses."',
];

const REST_TIPS = [
  "Today is a recovery day. Walk 20 min, stretch your hips & hammies.",
  "Rest days build muscle — your fibres are repairing right now.",
  "Foam roll your quads and IT band for 10 minutes today.",
  "Sleep 8 hours tonight. It's the best anabolic thing you can do.",
  "Stay active on rest days — a light walk keeps the metabolism up.",
];

const SKIP_REASONS = ['Too tired', 'Feeling sick', 'Travelling', 'No time', 'Injury / pain', 'Other'];

function CheckInCard({ todayWorkout, todayCheckin, onCheckin, t }) {
  const [showSkipModal, setShowSkipModal] = useState(false);
  const [selectedReason, setSelectedReason] = useState('');

  if (!todayWorkout) {
    const tip = REST_TIPS[TODAY % REST_TIPS.length];
    return (
      <div style={{ background: `${t.blue}15`, border: `1px solid ${t.blue}44`, borderRadius: 16, padding: '16px', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <span style={{ fontSize: 20 }}>🔋</span>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: t.blue, letterSpacing: '0.06em' }}>REST DAY</span>
        </div>
        <div style={{ fontSize: 12, color: t.sub, lineHeight: 1.5 }}>{tip}</div>
      </div>
    );
  }

  if (todayCheckin?.status === 'went') {
    return (
      <div style={{ background: `${t.accent}15`, border: `1px solid ${t.accent}44`, borderRadius: 16, padding: '16px', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckIcon size={18} color={t.bg} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: t.text }}>Gym ✓ — {todayWorkout.label.split('—')[1]?.trim()}</div>
            <div style={{ fontSize: 11, color: t.muted, marginTop: 1 }}>Logged today at {new Date(todayCheckin.loggedAt).toLocaleTimeString('en-CA', { hour: '2-digit', minute: '2-digit' })}</div>
          </div>
        </div>
      </div>
    );
  }

  if (todayCheckin?.status === 'skipped') {
    return (
      <div style={{ background: `${t.orange}12`, border: `1px solid ${t.orange}33`, borderRadius: 16, padding: '16px', marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: t.orange, marginBottom: 4 }}>Skipped today — {todayCheckin.skipReason ?? 'no reason given'}</div>
        <div style={{ fontSize: 11, color: t.muted }}>Tomorrow is a new day. Get back on track 💪</div>
      </div>
    );
  }

  return (
    <>
      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: '16px', marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: t.muted, fontWeight: 600, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Today — {todayWorkout.label}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => onCheckin({ status: 'went', workoutId: todayWorkout.id })}
            style={{ flex: 1, padding: '13px', borderRadius: 12, background: t.accent, border: 'none', cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: t.bg, letterSpacing: '0.06em', transition: 'transform 0.1s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >I WENT 💪</button>
          <button
            onClick={() => setShowSkipModal(true)}
            style={{ flex: 1, padding: '13px', borderRadius: 12, background: 'transparent', border: `1px solid ${t.border}`, cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: t.muted, letterSpacing: '0.06em' }}
          >I SKIPPED</button>
        </div>
      </div>

      {showSkipModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(7,9,15,0.85)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'flex-end', padding: '0 0 20px' }}>
          <div style={{ width: '100%', maxWidth: 390, margin: '0 auto', background: t.surface, borderRadius: '20px 20px 0 0', padding: '20px 20px 30px', border: `1px solid ${t.border}` }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: t.text, marginBottom: 4, letterSpacing: '0.06em' }}>WHY DID YOU SKIP?</div>
            <div style={{ fontSize: 12, color: t.muted, marginBottom: 16 }}>No judgement — this helps us adapt your plan.</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
              {SKIP_REASONS.map(r => (
                <button key={r} onClick={() => setSelectedReason(r)} style={{ padding: '8px 14px', borderRadius: 99, cursor: 'pointer', background: selectedReason === r ? t.orange : t.card, border: `1px solid ${selectedReason === r ? t.orange : t.border}`, color: selectedReason === r ? t.bg : t.muted, fontSize: 12, fontWeight: 600, transition: 'all 0.15s' }}>{r}</button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowSkipModal(false)} style={{ flex: 1, padding: '12px', borderRadius: 12, background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, cursor: 'pointer', fontWeight: 700 }}>Cancel</button>
              <button
                onClick={() => { if (selectedReason) { onCheckin({ status: 'skipped', skipReason: selectedReason }); setShowSkipModal(false); } }}
                disabled={!selectedReason}
                style={{ flex: 1, padding: '12px', borderRadius: 12, background: selectedReason ? t.orange : t.card, border: 'none', color: t.bg, cursor: selectedReason ? 'pointer' : 'default', fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: '0.06em', opacity: selectedReason ? 1 : 0.5 }}
              >CONFIRM SKIP</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function DashboardScreen({ onNavigate, profile }) {
  const { theme: t } = useTheme();
  const { history, streak, thisWeekSessions, todayCheckin, saveCheckin } = useTrackerData();

  const todayKey = SCHEDULE[TODAY];
  const todayWorkout = todayKey ? WORKOUT_TEMPLATES.find(w => w.id === todayKey) : null;

  const d = new Date();
  const jan1 = new Date(d.getFullYear(), 0, 1);
  const wk = Math.ceil(((d - jan1) / 86400000 + jan1.getDay() + 1) / 7);
  const quote = QUOTES[wk % QUOTES.length];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'GOOD MORNING' : hour < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING';

  // Which past days this week have a workout in history
  const historyDates = new Set(history.map(h => (h.date ?? '').slice(0, 10)));
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - TODAY);

  const handleCheckin = (data) => {
    saveCheckin({
      date: new Date().toISOString().slice(0, 10),
      status: data.status,
      skipReason: data.skipReason ?? null,
      workoutId: data.workoutId ?? null,
      loggedAt: new Date().toISOString(),
    });
    if (navigator.vibrate) navigator.vibrate([10]);
  };

  // Meal log for today's macros
  let mealLog = null;
  try {
    const raw = localStorage.getItem('fitner_meal_log_v1');
    if (raw) {
      const all = JSON.parse(raw);
      mealLog = all[new Date().toISOString().slice(0, 10)] ?? null;
    }
  } catch {}
  const proteinToday = mealLog?.totalProteinG ?? 0;
  const kcalToday = mealLog?.totalKcal ?? 0;
  const proteinTarget = profile?.targetProteinG ?? 150;
  const kcalTarget = profile?.targetKcal ?? 1850;

  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, overflowY: 'auto', paddingBottom: 80 }} className="screen-fade">
      {/* Header */}
      <div style={{ padding: '16px 20px 20px', background: `linear-gradient(180deg, ${t.surface} 0%, transparent 100%)` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: t.muted, fontSize: 12, fontWeight: 600, letterSpacing: '0.06em' }}>{greeting}</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: t.text, letterSpacing: '0.04em' }}>
              {profile.name ? profile.name.toUpperCase() : 'ATHLETE'} 👋
            </div>
          </div>
          <FitnerLogo size={30} showText={false} />
        </div>

        {/* Quote */}
        <div style={{ marginTop: 14, background: t.card, borderRadius: 12, padding: '12px 16px', borderLeft: `3px solid ${t.accent}` }}>
          <div style={{ fontSize: 12, fontStyle: 'italic', color: t.sub, lineHeight: 1.5 }}>{quote}</div>
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Check-in card */}
        <CheckInCard todayWorkout={todayWorkout} todayCheckin={todayCheckin} onCheckin={handleCheckin} t={t} />

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <div style={{ flex: 1.2, background: `linear-gradient(135deg, ${t.accent}20, ${t.accent}08)`, border: `1px solid ${t.accent}44`, borderRadius: 14, padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <FireIcon size={18} />
              <span style={{ color: t.muted, fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Streak</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, color: t.accent, lineHeight: 1 }}>{streak}</span>
              <span style={{ color: t.muted, fontSize: 12 }}>days</span>
            </div>
          </div>
          <StatCard label="This Week" value={String(thisWeekSessions.length)} unit="workouts" color={t.purple} />
          <StatCard label="Total" value={String(history.length)} unit="sessions" color={t.blue} />
        </div>

        {/* Weekly schedule */}
        <SectionHeader title="THIS WEEK" />
        <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
          {DAY_NAMES.map((dayName, i) => {
            const wKey = SCHEDULE[i];
            const isToday = i === TODAY;
            const isRest = !wKey;
            const isPast = i < TODAY;
            const wt = !isRest ? WORKOUT_TEMPLATES.find(w => w.id === wKey) : null;
            const dayDate = new Date(weekStart);
            dayDate.setDate(weekStart.getDate() + i);
            const dayStr = dayDate.toISOString().slice(0, 10);
            const hasDone = historyDates.has(dayStr);
            return (
              <div key={dayName} style={{ flex: 1, borderRadius: 10, padding: '8px 4px', background: isToday ? `${t.accent}20` : t.card, border: `1px solid ${isToday ? t.accent : t.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, transition: 'all 0.2s' }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: isToday ? t.accent : t.muted, letterSpacing: '0.04em' }}>{dayName}</div>
                <div style={{ width: 22, height: 22, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', background: hasDone ? `${t.accent}40` : isToday ? t.accent : isRest ? 'transparent' : t.card }}>
                  {hasDone ? <CheckIcon size={12} color={t.bg} /> :
                   isRest ? <span style={{ color: t.muted, fontSize: 10 }}>–</span> :
                   <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, color: isToday ? t.bg : (wt?.color ?? t.accent) }}>{wKey[0].toUpperCase()}</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Today's workout */}
        <SectionHeader title="TODAY'S PLAN" action="Start →" onAction={() => onNavigate('workout')} />
        {todayWorkout ? (
          <div onClick={() => onNavigate('workout')} style={{ background: `linear-gradient(135deg, ${todayWorkout.color}22, ${todayWorkout.color}08)`, border: `1px solid ${todayWorkout.color}55`, borderRadius: 16, padding: '18px', marginBottom: 20, cursor: 'pointer', transition: 'transform 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.01)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <Pill label={todayWorkout.short} color={todayWorkout.color} />
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, marginTop: 6, letterSpacing: '0.04em' }}>{todayWorkout.label.split('—')[1]?.trim().toUpperCase() ?? todayWorkout.label.toUpperCase()}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                  {todayWorkout.muscles.map(m => <Pill key={m} label={m} color={t.sub} />)}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: todayWorkout.color }}>{todayWorkout.exercises.length}</div>
                <div style={{ color: t.muted, fontSize: 11 }}>exercises</div>
              </div>
            </div>
            <div style={{ marginTop: 14 }}>
              <ProgressBar value={0} max={todayWorkout.exercises.length} color={todayWorkout.color} height={3} />
            </div>
          </div>
        ) : (
          <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: '18px', marginBottom: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🔋</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: t.muted }}>REST DAY</div>
            <div style={{ fontSize: 12, color: t.muted, marginTop: 4 }}>Recovery is part of the plan. Stretch, walk, hydrate.</div>
          </div>
        )}

        {/* AI Coach prompt */}
        <div onClick={() => onNavigate('coach')} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, padding: '14px 16px', marginBottom: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, transition: 'background 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.background = t.cardAlt}
          onMouseLeave={e => e.currentTarget.style.background = t.card}
        >
          <div style={{ width: 36, height: 36, borderRadius: 10, background: `${t.purple}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AIIcon size={18} color={t.purple} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: t.text }}>Ask your AI Coach</div>
            <div style={{ fontSize: 11, color: t.muted, marginTop: 1 }}>"How should I warm up for today?"</div>
          </div>
          <ChevronRight color={t.muted} />
        </div>

        {/* Macros today */}
        <SectionHeader title="TODAY'S MACROS" action="Full Plan →" onAction={() => onNavigate('meals')} />
        <div onClick={() => onNavigate('meals')} style={{ background: t.card, borderRadius: 14, padding: '16px', marginBottom: 20, border: `1px solid ${t.border}`, cursor: 'pointer' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: kcalToday >= kcalTarget * 0.8 ? t.accent : kcalToday >= kcalTarget * 0.5 ? '#F59E0B' : t.orange }}>{kcalToday.toLocaleString()}</span>
              <span style={{ color: t.muted, fontSize: 12, marginLeft: 4 }}>/ {kcalTarget.toLocaleString()} kcal</span>
            </div>
            <Pill label={kcalToday >= kcalTarget * 0.8 ? 'On track' : kcalToday > 0 ? 'In progress' : 'Not logged'} color={kcalToday >= kcalTarget * 0.8 ? t.accent : t.muted} />
          </div>
          <ProgressBar value={kcalToday} max={kcalTarget} color={kcalToday >= kcalTarget * 0.8 ? t.accent : kcalToday >= kcalTarget * 0.5 ? '#F59E0B' : t.orange} height={6} />
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 10, color: t.muted, fontWeight: 600 }}>Protein</span>
                <span style={{ fontSize: 10, color: t.orange, fontWeight: 700 }}>{proteinToday}g / {proteinTarget}g</span>
              </div>
              <ProgressBar value={proteinToday} max={proteinTarget} color={t.orange} height={3} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
