import { createContext, useContext, useState } from 'react';

// ─── THEMES ───────────────────────────────────────────────────────────────────
export const DARK_THEME = {
  bg:      '#07090F',
  surface: '#0D1119',
  card:    '#131A26',
  cardAlt: '#0F1520',
  border:  'rgba(255,255,255,0.07)',
  accent:  '#C8FF00',
  orange:  '#FF5A33',
  purple:  '#8B5CF6',
  blue:    '#3B82F6',
  text:    '#EFF2FF',
  muted:   '#5B6882',
  sub:     '#8896AF',
  isDark:  true,
};

export const LIGHT_THEME = {
  bg:      '#F0F2F5',
  surface: '#FFFFFF',
  card:    '#FFFFFF',
  cardAlt: '#F8F9FB',
  border:  'rgba(0,0,0,0.08)',
  accent:  '#5B8A00',
  orange:  '#E04020',
  purple:  '#7C3AED',
  blue:    '#2563EB',
  text:    '#0F1117',
  muted:   '#8896AF',
  sub:     '#5B6882',
  isDark:  false,
};

// ─── THEME CONTEXT ────────────────────────────────────────────────────────────
export const ThemeContext = createContext({ theme: DARK_THEME, toggle: () => {} });
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    try { return localStorage.getItem('fitner_theme') !== 'light'; } catch { return true; }
  });
  const theme = isDark ? DARK_THEME : LIGHT_THEME;
  const toggle = () => {
    setIsDark(d => {
      localStorage.setItem('fitner_theme', d ? 'light' : 'dark');
      return !d;
    });
  };
  return <ThemeContext.Provider value={{ theme, toggle, isDark }}>{children}</ThemeContext.Provider>;
}

// Backwards-compat default export (dark) — used by files that haven't migrated
export const T = DARK_THEME;

// ─── ICONS ───────────────────────────────────────────────────────────────────
export function HomeIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
}
export function DumbellIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4v16M18 4v16M10 9h4M10 15h4M3 9h3M18 9h3M3 15h3M18 15h3"/></svg>;
}
export function AIIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 8v4l3 3"/><circle cx="18" cy="5" r="3" fill={color} stroke="none"/></svg>;
}
export function MealIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>;
}
export function ProfileIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
}
export function ChevronRight({ size = 16, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>;
}
export function FireIcon({ size = 16, color = '#FF5A33' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 23c-4.97 0-9-4.03-9-9 0-4.17 4.42-8.5 6-10 .5 3.5 3 4 4.5 2.5C15.5 5 17 3 17 3c.5 3 2.5 5.5 2.5 8.5A7.5 7.5 0 0 1 12 23z"/></svg>;
}
export function CheckIcon({ size = 16, color = '#C8FF00' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
}
export function PlusIcon({ size = 16, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
}
export function MinusIcon({ size = 16, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>;
}
export function SendIcon({ size = 16, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
}
export function TrophyIcon({ size = 16, color = '#C8FF00' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="8 21 12 17 16 21"/><line x1="12" y1="17" x2="12" y2="13"/><path d="M7 4h10l-1 8H8z"/><path d="M4 4h3v4H4z"/><path d="M17 4h3v4h-3z"/></svg>;
}
export function BellIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
}
export function SunIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>;
}
export function MoonIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>;
}
export function HistoryIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.95"/></svg>;
}
export function SlidersIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>;
}
export function GearIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
}
export function DropIcon({ size = 20, color = 'white' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 2C6.48 2 2 6.92 2 13c0 3.87 2.02 7.25 5.06 9.2.91.57 2.06.08 2.44-.92l.46-1.21A2 2 0 0 1 11.84 19h.32a2 2 0 0 1 1.88 1.07l.46 1.21c.38 1 1.53 1.49 2.44.92C19.98 20.25 22 16.87 22 13c0-6.08-4.48-11-10-11z"/></svg>;
}

// ─── LOGO ─────────────────────────────────────────────────────────────────────
export function FitnerLogo({ size = 32, showText = true }) {
  const { theme: t } = useTheme();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill={t.accent}/>
        <path d="M10 10 L10 30 L16 30 L16 22 L26 22 L26 17 L16 17 L16 15 L28 15 L28 10 Z" fill={t.bg}/>
        <path d="M26 23 L30 30 L24 30 L22 26 Z" fill={t.bg} opacity="0.6"/>
      </svg>
      {showText && <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: size * 0.85, letterSpacing: '0.08em', color: t.text, lineHeight: 1 }}>FITNER</span>}
    </div>
  );
}

// ─── BOTTOM NAV ───────────────────────────────────────────────────────────────
export function BottomNav({ active, onChange }) {
  const { theme: t } = useTheme();
  const tabs = [
    { id: 'home',    label: 'Home',    Icon: HomeIcon },
    { id: 'workout', label: 'Train',   Icon: DumbellIcon },
    { id: 'coach',   label: 'Coach',   Icon: AIIcon },
    { id: 'meals',   label: 'Meals',   Icon: MealIcon },
    { id: 'profile', label: 'Me',      Icon: ProfileIcon },
  ];
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: t.surface, borderTop: `1px solid ${t.border}`, display: 'flex', paddingBottom: 20, paddingTop: 8, zIndex: 100 }}>
      {tabs.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button key={id} onClick={() => onChange(id)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0' }}>
            <div style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, background: isActive ? `${t.accent}22` : 'transparent', transition: 'all 0.2s' }}>
              <Icon size={18} color={isActive ? t.accent : t.muted} />
            </div>
            <span style={{ fontSize: 10, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: isActive ? t.accent : t.muted, letterSpacing: '0.04em', transition: 'color 0.2s' }}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── SHARED ATOMS ─────────────────────────────────────────────────────────────
export function Pill({ label, color = '#C8FF00' }) {
  return <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 99, background: `${color}22`, border: `1px solid ${color}44`, color, fontSize: 10, fontWeight: 700, fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</span>;
}

export function ProgressBar({ value, max = 100, color = '#C8FF00', height = 4 }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ background: 'rgba(128,128,128,0.15)', borderRadius: 99, height, overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: `linear-gradient(90deg, ${color}, ${color}CC)`, borderRadius: 99, transition: 'width 0.5s ease' }} />
    </div>
  );
}

export function StatCard({ label, value, unit, color = '#C8FF00' }) {
  const { theme: t } = useTheme();
  return (
    <div style={{ background: t.card, borderRadius: 14, padding: '14px 16px', border: `1px solid ${t.border}`, flex: 1 }}>
      <div style={{ color: t.muted, fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color, lineHeight: 1 }}>{value}</span>
        {unit && <span style={{ color: t.muted, fontSize: 11, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{unit}</span>}
      </div>
    </div>
  );
}

export function SectionHeader({ title, action, onAction }) {
  const { theme: t } = useTheme();
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: t.text, letterSpacing: '0.06em' }}>{title}</span>
      {action && <button onClick={onAction} style={{ background: 'none', border: 'none', color: t.accent, fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>{action}</button>}
    </div>
  );
}

// ─── TOGGLE SWITCH ────────────────────────────────────────────────────────────
export function Toggle({ value, onChange, color = '#C8FF00' }) {
  return (
    <div onClick={() => onChange(!value)} style={{ width: 44, height: 26, borderRadius: 13, background: value ? color : 'rgba(128,128,128,0.25)', cursor: 'pointer', position: 'relative', transition: 'background 0.25s', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 3, left: value ? 21 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', transition: 'left 0.25s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
    </div>
  );
}
