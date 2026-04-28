
// ─── FITNER DESIGN TOKENS ───────────────────────────────────────────────────
const T = {
  bg:      '#07090F',
  surface: '#0D1119',
  card:    '#131A26',
  cardAlt: '#0F1520',
  border:  'rgba(255,255,255,0.07)',
  accent:  '#C8FF00',   // electric lime
  orange:  '#FF5A33',   // hot orange
  purple:  '#8B5CF6',   // electric purple
  blue:    '#3B82F6',
  text:    '#EFF2FF',
  muted:   '#5B6882',
  sub:     '#8896AF',
};

// ─── LOGO ────────────────────────────────────────────────────────────────────
function FitnerLogo({ size = 32, showText = true }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill={T.accent} />
        <path d="M10 10 L10 30 L16 30 L16 22 L26 22 L26 17 L16 17 L16 15 L28 15 L28 10 Z" fill={T.bg} />
        <path d="M26 23 L30 30 L24 30 L22 26 Z" fill={T.bg} opacity="0.6" />
      </svg>
      {showText && (
        <span style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: size * 0.85,
          letterSpacing: '0.08em',
          color: T.text,
          lineHeight: 1,
        }}>FITNER</span>
      )}
    </div>
  );
}

// ─── BOTTOM NAV ──────────────────────────────────────────────────────────────
function BottomNav({ active, onChange }) {
  const tabs = [
    { id: 'home',    label: 'Home',    icon: HomeIcon },
    { id: 'workout', label: 'Train',   icon: DumbellIcon },
    { id: 'coach',   label: 'Coach',   icon: AIIcon },
    { id: 'meals',   label: 'Meals',   icon: MealIcon },
    { id: 'profile', label: 'Me',      icon: ProfileIcon },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: T.surface,
      borderTop: `1px solid ${T.border}`,
      display: 'flex',
      paddingBottom: 20,
      paddingTop: 8,
      zIndex: 100,
    }}>
      {tabs.map(tab => {
        const isActive = active === tab.id;
        const Icon = tab.icon;
        return (
          <button key={tab.id} onClick={() => onChange(tab.id)}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 3, background: 'none', border: 'none', cursor: 'pointer',
              padding: '4px 0',
            }}>
            <div style={{
              width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: 8,
              background: isActive ? `${T.accent}22` : 'transparent',
              transition: 'all 0.2s',
            }}>
              <Icon size={18} color={isActive ? T.accent : T.muted} />
            </div>
            <span style={{
              fontSize: 10, fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
              color: isActive ? T.accent : T.muted,
              letterSpacing: '0.04em',
            }}>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── PILL / TAG ───────────────────────────────────────────────────────────────
function Pill({ label, color = T.accent }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: 99,
      background: `${color}22`,
      border: `1px solid ${color}44`,
      color,
      fontSize: 10,
      fontWeight: 700,
      fontFamily: "'DM Sans', sans-serif",
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    }}>{label}</span>
  );
}

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────
function ProgressBar({ value, max = 100, color = T.accent, height = 4 }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ background: T.border, borderRadius: 99, height, overflow: 'hidden' }}>
      <div style={{
        width: `${pct}%`, height: '100%',
        background: `linear-gradient(90deg, ${color}, ${color}CC)`,
        borderRadius: 99,
        transition: 'width 0.5s ease',
      }} />
    </div>
  );
}

// ─── STAT CARD ────────────────────────────────────────────────────────────────
function StatCard({ label, value, unit, color = T.accent, icon }) {
  return (
    <div style={{
      background: T.card,
      borderRadius: 14,
      padding: '14px 16px',
      border: `1px solid ${T.border}`,
      flex: 1,
    }}>
      <div style={{ color: T.muted, fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color, lineHeight: 1 }}>{value}</span>
        {unit && <span style={{ color: T.muted, fontSize: 11, fontWeight: 600 }}>{unit}</span>}
      </div>
    </div>
  );
}

// ─── SECTION HEADER ──────────────────────────────────────────────────────────
function SectionHeader({ title, action, onAction }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: T.text, letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{title}</span>
      {action && (
        <button onClick={onAction} style={{ background: 'none', border: 'none', color: T.accent, fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
          {action}
        </button>
      )}
    </div>
  );
}

// ─── ICON SET ─────────────────────────────────────────────────────────────────
function HomeIcon({ size = 20, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}
function DumbellIcon({ size = 20, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4v16M18 4v16M10 9h4M10 15h4M3 9h3M18 9h3M3 15h3M18 15h3"/>
    </svg>
  );
}
function AIIcon({ size = 20, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 8v4l3 3"/><circle cx="18" cy="5" r="3" fill={color} stroke="none"/>
    </svg>
  );
}
function MealIcon({ size = 20, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l19-9-9 19-2-8-8-2z"/>
    </svg>
  );
}
function ProfileIcon({ size = 20, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  );
}
function ChevronRight({ size = 16, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  );
}
function FireIcon({ size = 16, color = T.orange }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 23c-4.97 0-9-4.03-9-9 0-4.17 4.42-8.5 6-10 .5 3.5 3 4 4.5 2.5C15.5 5 17 3 17 3c.5 3 2.5 5.5 2.5 8.5A7.5 7.5 0 0 1 12 23z"/>
    </svg>
  );
}
function CheckIcon({ size = 16, color = T.accent }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}
function PlusIcon({ size = 16, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  );
}
function MinusIcon({ size = 16, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  );
}
function SendIcon({ size = 16, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  );
}
function StarIcon({ size = 16, color = T.accent }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}
function TrophyIcon({ size = 16, color = T.accent }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="8 21 12 17 16 21"/><line x1="12" y1="17" x2="12" y2="13"/><path d="M7 4h10l-1 8H8z"/><path d="M4 4h3v4H4z"/><path d="M17 4h3v4h-3z"/>
    </svg>
  );
}

// Export everything to window
Object.assign(window, {
  T, FitnerLogo, BottomNav, Pill, ProgressBar, StatCard, SectionHeader,
  HomeIcon, DumbellIcon, AIIcon, MealIcon, ProfileIcon,
  ChevronRight, FireIcon, CheckIcon, PlusIcon, MinusIcon, SendIcon, StarIcon, TrophyIcon,
});
