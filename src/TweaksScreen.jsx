import { useState, useEffect } from 'react';
import { useTheme, Toggle, SectionHeader, BellIcon, SunIcon, MoonIcon, SlidersIcon } from './design';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const DEFAULT_REMINDERS = [
  { id: 'workout', label: 'Workout Reminder',    icon: '🏋️', enabled: true,  time: '07:00', days: [0,1,3,4] },
  { id: 'meal',    label: 'Meal Prep Reminder',  icon: '🥗', enabled: true,  time: '18:00', days: [6]       },
  { id: 'water',   label: 'Hydration Reminder',  icon: '💧', enabled: false, time: '10:00', days: [0,1,2,3,4,5,6] },
  { id: 'sleep',   label: 'Sleep Reminder',      icon: '😴', enabled: false, time: '22:30', days: [0,1,2,3,4,5,6] },
  { id: 'weigh',   label: 'Weigh-In Reminder',   icon: '⚖️', enabled: true,  time: '08:00', days: [0]       },
];

function NotifToast({ notif, onDismiss }) {
  const { theme: t } = useTheme();
  return (
    <div style={{ position: 'absolute', top: 12, left: 16, right: 16, zIndex: 300, background: t.card, border: `1px solid ${t.accent}44`, borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${t.accent}22`, animation: 'slideInUp 0.3s cubic-bezier(0.34,1.56,0.64,1) both' }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: `${t.accent}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{notif.icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: t.text }}>{notif.label}</div>
        <div style={{ fontSize: 11, color: t.muted, marginTop: 1 }}>{notif.message}</div>
      </div>
      <button onClick={onDismiss} style={{ background: 'none', border: 'none', color: t.muted, cursor: 'pointer', fontSize: 16, padding: 4, lineHeight: 1 }}>✕</button>
    </div>
  );
}

const NOTIF_MESSAGES = {
  workout: "Time to train 💪 — your session is tonight",
  meal:    "Prep your meals now — 10 min saves your whole day",
  water:   "Drink a glass of water 💧",
  sleep:   "Wind down — you've got a workout tomorrow",
  weigh:   "Log your weight to track your progress",
};

export default function TweaksScreen({ onBack }) {
  const { theme: t, toggle: toggleTheme, isDark } = useTheme();
  const [reminders, setReminders] = useState(DEFAULT_REMINDERS);
  const [sound, setSound] = useState(true);
  const [vibration, setVibration] = useState(true);
  const [previewNotif, setPreviewNotif] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [notifPermission, setNotifPermission] = useState(() => {
    try { return Notification.permission; } catch { return 'unsupported'; }
  });
  const [showNotifExplainer, setShowNotifExplainer] = useState(false);

  // Units and display toggles
  const [useLbs, setUseLbs] = useState(() => localStorage.getItem('fitner_units') !== 'kg');
  const [compact, setCompact] = useState(() => localStorage.getItem('fitner_compact') === '1');
  const [animations, setAnimations] = useState(() => localStorage.getItem('fitner_animations') !== '0');

  useEffect(() => {
    localStorage.setItem('fitner_units', useLbs ? 'lbs' : 'kg');
  }, [useLbs]);
  useEffect(() => {
    localStorage.setItem('fitner_compact', compact ? '1' : '0');
    document.documentElement.classList.toggle('compact', compact);
  }, [compact]);
  useEffect(() => {
    localStorage.setItem('fitner_animations', animations ? '1' : '0');
    document.documentElement.classList.toggle('no-animations', !animations);
  }, [animations]);

  const requestNotifPermission = async () => {
    try {
      const perm = await Notification.requestPermission();
      setNotifPermission(perm);
      setShowNotifExplainer(false);
    } catch {
      setNotifPermission('unsupported');
    }
  };

  const scheduleReminders = () => {
    try { localStorage.setItem('fitner_reminders', JSON.stringify(reminders)); } catch {}
  };

  const updateReminder = (id, patch) =>
    setReminders(rs => rs.map(r => r.id === id ? { ...r, ...patch } : r));

  const toggleDay = (id, dayIdx) => {
    const r = reminders.find(r => r.id === id);
    const days = r.days.includes(dayIdx) ? r.days.filter(d => d !== dayIdx) : [...r.days, dayIdx];
    updateReminder(id, { days });
  };

  const firePreview = (r) => {
    setPreviewNotif({ ...r, message: `Time to ${r.label.toLowerCase().replace(' reminder', '')}! Stay on track 💪` });
    setTimeout(() => setPreviewNotif(null), 3500);
  };

  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }} className="screen-fade">
      {/* Header */}
      <div style={{ padding: '14px 20px 14px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: t.muted, cursor: 'pointer', fontSize: 20, lineHeight: 1, padding: 0 }}>←</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <SlidersIcon size={18} color={t.accent} />
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: t.text, letterSpacing: '0.06em' }}>TWEAKS</span>
        </div>
      </div>

      {/* Preview notification */}
      {previewNotif && <NotifToast notif={previewNotif} onDismiss={() => setPreviewNotif(null)} />}

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 40px' }}>

        {/* ── APPEARANCE ── */}
        <SectionHeader title="APPEARANCE" />
        <div style={{ background: t.card, borderRadius: 14, overflow: 'hidden', border: `1px solid ${t.border}`, marginBottom: 24 }}>
          <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: isDark ? '#1a1f2e' : '#FFF9E6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {isDark ? <MoonIcon size={18} color={t.accent} /> : <SunIcon size={18} color="#F59E0B" />}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: t.text }}>{isDark ? 'Dark Mode' : 'Light Mode'}</div>
                <div style={{ fontSize: 11, color: t.muted, marginTop: 1 }}>{isDark ? 'Easy on the eyes at night' : 'Bright and clean'}</div>
              </div>
            </div>
            <Toggle value={isDark} onChange={toggleTheme} color={t.accent} />
          </div>

          {/* Theme preview strip */}
          <div style={{ margin: '0 16px 14px', borderRadius: 10, overflow: 'hidden', border: `1px solid ${t.border}`, display: 'flex', height: 48 }}>
            {[
              { bg: '#07090F', label: 'Dark' },
              { bg: '#131A26', label: '' },
              { bg: '#C8FF00', label: '' },
              { bg: '#F0F2F5', label: 'Light' },
              { bg: '#FFFFFF', label: '' },
              { bg: '#5B8A00', label: '' },
            ].map((s, i) => (
              <div key={i} style={{ flex: 1, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {s.label && <span style={{ fontSize: 8, fontWeight: 700, color: i < 3 ? '#C8FF00' : '#5B8A00', letterSpacing: '0.05em' }}>{s.label}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* ── NOTIFICATIONS ── */}
        <SectionHeader title="REMINDERS" />

        {/* Notification permission banner */}
        {notifPermission === 'default' && (
          <div style={{ background: `${t.accent}12`, border: `1px solid ${t.accent}33`, borderRadius: 12, padding: '12px 14px', marginBottom: 12 }}>
            {showNotifExplainer ? (
              <>
                <div style={{ fontSize: 12, color: t.text, lineHeight: 1.5, marginBottom: 10 }}>
                  Fitner uses notifications for workout and meal reminders. You can configure them here and turn them off at any time.
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => setShowNotifExplainer(false)} style={{ flex: 1, padding: '8px', background: 'transparent', border: `1px solid ${t.border}`, borderRadius: 8, color: t.muted, cursor: 'pointer', fontWeight: 600, fontSize: 12 }}>Not now</button>
                  <button onClick={requestNotifPermission} style={{ flex: 1, padding: '8px', background: t.accent, border: 'none', borderRadius: 8, color: t.bg, cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, letterSpacing: '0.06em' }}>ALLOW</button>
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ fontSize: 12, color: t.text }}>🔔 Enable notifications for reminders</div>
                <button onClick={() => setShowNotifExplainer(true)} style={{ background: t.accent, border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, color: t.bg, letterSpacing: '0.04em', flexShrink: 0 }}>ENABLE</button>
              </div>
            )}
          </div>
        )}
        {notifPermission === 'granted' && (
          <div style={{ background: `${t.accent}12`, border: `1px solid ${t.accent}33`, borderRadius: 10, padding: '8px 12px', marginBottom: 12, fontSize: 11, color: t.accent, fontWeight: 600 }}>
            ✓ Notifications enabled
          </div>
        )}
        {notifPermission === 'denied' && (
          <div style={{ background: `${t.orange}12`, border: `1px solid ${t.orange}33`, borderRadius: 10, padding: '8px 12px', marginBottom: 12, fontSize: 11, color: t.orange }}>
            Notifications blocked. Enable in browser settings.
          </div>
        )}

        {/* Global toggles */}
        <div style={{ background: t.card, borderRadius: 14, overflow: 'hidden', border: `1px solid ${t.border}`, marginBottom: 12 }}>
          {[
            { label: 'Sound', sub: 'Play alert sound', val: sound, set: setSound, icon: '🔔' },
            { label: 'Vibration', sub: 'Haptic feedback', val: vibration, set: setVibration, icon: '📳' },
          ].map((row, i, arr) => (
            <div key={row.label} style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: i < arr.length - 1 ? `1px solid ${t.border}` : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 18 }}>{row.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: t.text }}>{row.label}</div>
                  <div style={{ fontSize: 11, color: t.muted }}>{row.sub}</div>
                </div>
              </div>
              <Toggle value={row.val} onChange={row.set} color={t.accent} />
            </div>
          ))}
        </div>

        {/* Per-reminder cards */}
        {reminders.map(r => (
          <div key={r.id} style={{ background: t.card, borderRadius: 14, overflow: 'hidden', border: `1px solid ${r.enabled ? t.accent + '33' : t.border}`, marginBottom: 10, transition: 'border-color 0.2s' }}>
            {/* Row header */}
            <div style={{ padding: '13px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: r.enabled ? `${t.accent}18` : `${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, transition: 'background 0.2s' }}>{r.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: r.enabled ? t.text : t.muted }}>{r.label}</div>
                <div style={{ fontSize: 11, color: t.muted, marginTop: 1 }}>
                  {r.enabled ? `${r.time} · ${r.days.map(d => DAYS[d]).join(', ')}` : 'Disabled'}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {r.enabled && (
                  <button onClick={() => setExpandedId(expandedId === r.id ? null : r.id)} style={{ background: 'none', border: 'none', color: t.muted, cursor: 'pointer', fontSize: 13, padding: '2px 6px' }}>
                    {expandedId === r.id ? '▲' : '▼'}
                  </button>
                )}
                <Toggle value={r.enabled} onChange={v => updateReminder(r.id, { enabled: v })} color={t.accent} />
              </div>
            </div>

            {/* Expanded editor */}
            {r.enabled && expandedId === r.id && (
              <div style={{ padding: '0 16px 14px', borderTop: `1px solid ${t.border}` }}>
                {/* Time picker */}
                <div style={{ marginTop: 12, marginBottom: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: t.muted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Time</div>
                  <input
                    type="time"
                    value={r.time}
                    onChange={e => updateReminder(r.id, { time: e.target.value })}
                    style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 10, padding: '10px 14px', color: t.text, fontSize: 16, fontFamily: "'DM Sans', sans-serif", outline: 'none', width: '100%', cursor: 'pointer' }}
                  />
                </div>

                {/* Day picker */}
                <div style={{ fontSize: 11, fontWeight: 700, color: t.muted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Days</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {DAYS.map((d, i) => {
                    const active = r.days.includes(i);
                    return (
                      <button key={d} onClick={() => toggleDay(r.id, i)} style={{ flex: 1, padding: '7px 0', borderRadius: 8, cursor: 'pointer', background: active ? t.accent : t.bg, border: `1px solid ${active ? t.accent : t.border}`, fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, color: active ? t.bg : t.muted, transition: 'all 0.15s' }}>{d}</button>
                    );
                  })}
                </div>

                {/* Preview button */}
                <button onClick={() => firePreview(r)} style={{ marginTop: 12, width: '100%', padding: '9px', borderRadius: 10, background: `${t.accent}15`, border: `1px solid ${t.accent}44`, color: t.accent, fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, cursor: 'pointer', letterSpacing: '0.06em' }}>
                  🔔 PREVIEW NOTIFICATION
                </button>
              </div>
            )}
          </div>
        ))}

        {/* ── DISPLAY ── */}
        <div style={{ marginTop: 12 }}>
          <SectionHeader title="DISPLAY" />
          <div style={{ background: t.card, borderRadius: 14, overflow: 'hidden', border: `1px solid ${t.border}` }}>
            {[
              { label: 'Show weight in lbs', sub: 'Toggle kg / lbs', icon: '⚖️', val: useLbs, set: setUseLbs },
              { label: 'Compact exercise cards', sub: 'Less padding, more exercises visible', icon: '📋', val: compact, set: setCompact },
              { label: 'Animated transitions', sub: 'Screen slide animations', icon: '✨', val: animations, set: setAnimations },
            ].map((row, i, arr) => (
              <div key={row.label} style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: i < arr.length - 1 ? `1px solid ${t.border}` : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 18 }}>{row.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: t.text }}>{row.label}</div>
                    <div style={{ fontSize: 11, color: t.muted }}>{row.sub}</div>
                  </div>
                </div>
                <Toggle value={row.val} onChange={row.set} color={t.accent} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
