import { useState } from 'react';
import { useTheme, TrophyIcon, SectionHeader } from './design';
import { WORKOUT_TEMPLATES, MUSCLE_COLORS } from './trackerData';
import { useTrackerData } from './hooks/useTrackerData';

function fmt(mins) {
  if (!mins) return '—';
  if (mins >= 60) return `${Math.floor(mins / 60)}h ${mins % 60}m`;
  return `${mins}m`;
}

function dateLabel(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  const today = new Date();
  const diff = Math.floor((today - d) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return `${diff} days ago`;
  return d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
}

export default function WorkoutHistoryScreen({ onBack }) {
  const { theme: t } = useTheme();
  const { history, prs } = useTrackerData();
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');

  const sorted = [...history].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
  const templates = ['all', ...WORKOUT_TEMPLATES.map(w => w.id)];
  const filtered = filter === 'all' ? sorted : sorted.filter(h => (h.templateId ?? h.workoutId) === filter);

  const today = new Date().toISOString().slice(0, 10);
  const sevenDaysAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);

  const totalSets = history.reduce((a, h) => a + h.exercises.reduce((b, ex) => b + (ex.sets?.length ?? ex.totalSets ?? 0), 0), 0);
  const totalPRs = history.reduce((a, h) => a + h.exercises.filter(ex => ex.pr).length, 0);

  if (history.length === 0) {
    return (
      <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }} className="screen-fade">
        <div style={{ padding: '14px 20px 12px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', color: t.muted, cursor: 'pointer', fontSize: 20, lineHeight: 1, padding: 0 }}>←</button>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, letterSpacing: '0.06em' }}>WORKOUT HISTORY</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 40 }}>
          <div style={{ fontSize: 48 }}>📋</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, textAlign: 'center' }}>NO WORKOUTS YET</div>
          <div style={{ fontSize: 13, color: t.muted, textAlign: 'center', lineHeight: 1.5 }}>Tap Train to start your first session. Your history will appear here.</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }} className="screen-fade">
      {/* Header */}
      <div style={{ padding: '14px 20px 12px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', color: t.muted, cursor: 'pointer', fontSize: 20, lineHeight: 1, padding: 0 }}>←</button>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, letterSpacing: '0.06em' }}>WORKOUT HISTORY</span>
        </div>

        {/* Summary pills */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {[
            { label: `${history.length} sessions`, color: t.accent },
            { label: `${totalSets} total sets`,     color: t.blue   },
            { label: `${totalPRs} PRs hit`,         color: t.orange },
          ].map(p => (
            <span key={p.label} style={{ padding: '3px 10px', borderRadius: 99, background: `${p.color}18`, border: `1px solid ${p.color}44`, color: p.color, fontSize: 11, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>{p.label}</span>
          ))}
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
          {templates.map(id => {
            const wt = WORKOUT_TEMPLATES.find(w => w.id === id);
            const label = id === 'all' ? 'All' : wt?.short ?? id;
            const color = id === 'all' ? t.accent : (wt?.color ?? t.accent);
            const active = filter === id;
            return (
              <button key={id} onClick={() => setFilter(id)} style={{ flexShrink: 0, padding: '5px 12px', borderRadius: 8, cursor: 'pointer', background: active ? color : t.card, border: `1px solid ${active ? color : t.border}`, fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, color: active ? t.bg : t.muted, transition: 'all 0.15s' }}>
                {label.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 40px' }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: t.muted }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📋</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18 }}>NO SESSIONS YET</div>
          </div>
        )}

        {filtered.map((session, si) => {
          const templateId = session.templateId ?? session.workoutId;
          const wt = WORKOUT_TEMPLATES.find(w => w.id === templateId);
          const color = wt?.color ?? t.accent;
          const hasPR = session.exercises.some(ex => ex.pr);
          const isOpen = expanded === session.id;
          const dur = session.duration ?? (session.durationSeconds ? Math.round(session.durationSeconds / 60) : null);

          return (
            <div key={session.id} style={{ background: t.card, borderRadius: 14, marginBottom: 10, border: `1px solid ${hasPR ? color + '44' : t.border}`, overflow: 'hidden', animation: `slideInUp 0.2s ${si * 0.04}s both` }}>
              {/* Session header */}
              <div onClick={() => setExpanded(isOpen ? null : session.id)} style={{ padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, color }}>{wt?.short?.charAt(0) ?? '?'}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                    <span style={{ fontWeight: 700, fontSize: 14, color: t.text }}>{wt?.label?.split('—')[1]?.trim() ?? (session.workoutName ?? templateId)}</span>
                    {hasPR && <span style={{ fontSize: 13 }}>🏆</span>}
                  </div>
                  <div style={{ display: 'flex', gap: 10, fontSize: 11, color: t.muted, flexWrap: 'wrap' }}>
                    <span>{dateLabel(session.date)}</span>
                    {dur && <><span>·</span><span>{fmt(dur)}</span></>}
                  </div>
                  {/* Exercise pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
                    {session.exercises.slice(0, 4).map((ex, i) => {
                      const mc = MUSCLE_COLORS[ex.muscle] ?? t.accent;
                      return (
                        <span key={i} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 99, background: `${mc}18`, color: mc, border: `1px solid ${mc}33`, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                          {ex.pr && '🏆 '}{ex.name?.split(' ')[0]}
                        </span>
                      );
                    })}
                    {session.exercises.length > 4 && (
                      <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 99, background: t.border, color: t.muted, fontFamily: "'DM Sans', sans-serif" }}>+{session.exercises.length - 4}</span>
                    )}
                  </div>
                </div>
                <span style={{ color: t.muted, fontSize: 12, marginTop: 2 }}>{isOpen ? '▲' : '▼'}</span>
              </div>

              {/* Expanded detail */}
              {isOpen && (
                <div style={{ borderTop: `1px solid ${t.border}`, padding: '12px 16px 14px' }}>
                  {session.exercises.map((ex, i) => {
                    const mc = MUSCLE_COLORS[ex.muscle] ?? t.accent;
                    const setsArr = ex.sets ?? [];
                    const bestW = ex.bestWeight ?? (setsArr.length > 0 ? Math.max(...setsArr.map(s => s.w ?? 0)) : 0);
                    const setsCount = ex.totalSets ?? setsArr.length;
                    return (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: i < session.exercises.length - 1 ? `1px solid ${t.border}` : 'none' }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: mc, flexShrink: 0 }} />
                        <span style={{ flex: 1, fontSize: 13, color: t.text, fontWeight: 600 }}>{ex.name}</span>
                        {ex.pr && <TrophyIcon size={13} color={t.orange} />}
                        {setsCount > 0 && <span style={{ fontSize: 12, color: t.muted }}>{setsCount} sets</span>}
                        {bestW > 0 && (
                          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, color: mc, minWidth: 40, textAlign: 'right' }}>{bestW} lbs</span>
                        )}
                      </div>
                    );
                  })}
                  {session.notes && (
                    <div style={{ marginTop: 10, padding: '8px 12px', background: t.bg, borderRadius: 8, fontSize: 12, color: t.sub, fontStyle: 'italic' }}>
                      💬 {session.notes}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
