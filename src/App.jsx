import { useState, useEffect } from 'react';
import { useTheme, BottomNav } from './design';
import Onboarding from './Onboarding';
import DashboardScreen from './DashboardScreen';
import { WorkoutPlanScreen, ActiveWorkoutScreen } from './WorkoutScreens';
import AICoachScreen from './AICoachScreen';
import { MealPlanScreen, ProgressScreen, ProfileScreen } from './OtherScreens';
import TweaksScreen from './TweaksScreen';
import WorkoutHistoryScreen from './WorkoutHistoryScreen';

function loadProfile() {
  try { return JSON.parse(localStorage.getItem('fitner_profile_v2')) || null; } catch { return null; }
}
function saveProfile(p) {
  try { localStorage.setItem('fitner_profile_v2', JSON.stringify(p)); } catch {}
}

// ─── PHONE SHELL ──────────────────────────────────────────────────────────────
function PhoneShell({ children }) {
  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `radial-gradient(ellipse at 30% 20%, #1a1f2e 0%, #07090F 60%)` }}>
      {/* Glow */}
      <div style={{ position: 'fixed', bottom: '20%', left: '50%', transform: 'translateX(-50%)', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,255,0,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', width: 390, height: 844, borderRadius: 50, background: '#0D1119', boxShadow: '0 0 0 10px #1a1f2e, 0 0 0 11px #0a0d16, 0 40px 120px rgba(0,0,0,0.9), 0 0 60px rgba(200,255,0,0.06)', overflow: 'hidden', flexShrink: 0 }}>
        {/* Hardware buttons */}
        <div style={{ position: 'absolute', right: -13, top: 140, width: 4, height: 70, borderRadius: '0 3px 3px 0', background: '#1a1f2e' }} />
        <div style={{ position: 'absolute', left: -13, top: 120, width: 4, height: 40, borderRadius: '3px 0 0 3px', background: '#1a1f2e' }} />
        <div style={{ position: 'absolute', left: -13, top: 175, width: 4, height: 65, borderRadius: '3px 0 0 3px', background: '#1a1f2e' }} />
        <div style={{ position: 'absolute', left: -13, top: 250, width: 4, height: 65, borderRadius: '3px 0 0 3px', background: '#1a1f2e' }} />

        {/* Notch */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 120, height: 34, background: '#0D1119', borderRadius: '0 0 22px 22px', zIndex: 210 }} />

        {/* Status bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 48, zIndex: 200, display: 'flex', alignItems: 'flex-end', padding: '0 28px 8px', justifyContent: 'space-between', background: 'linear-gradient(180deg, rgba(13,17,25,0.95) 0%, transparent 100%)' }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#EFF2FF' }}>9:41</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
              <rect x="0" y="3" width="3" height="9" rx="1" fill="white" opacity="0.4"/>
              <rect x="4.5" y="2" width="3" height="10" rx="1" fill="white" opacity="0.6"/>
              <rect x="9" y="0" width="3" height="12" rx="1" fill="white" opacity="0.8"/>
              <rect x="13.5" y="0" width="3" height="12" rx="1" fill="white"/>
            </svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
              <path d="M8 2.4C10.2 2.4 12.2 3.3 13.6 4.8L15 3.4C13.2 1.3 10.7 0 8 0S2.8 1.3 1 3.4L2.4 4.8C3.8 3.3 5.8 2.4 8 2.4z" opacity="0.6"/>
              <path d="M8 5.6C9.5 5.6 10.8 6.2 11.8 7.2L13.2 5.8C11.8 4.4 9.9 3.6 8 3.6S4.2 4.4 2.8 5.8L4.2 7.2C5.2 6.2 6.5 5.6 8 5.6z" opacity="0.8"/>
              <circle cx="8" cy="10" r="2"/>
            </svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="white" strokeOpacity="0.35"/>
              <rect x="2" y="2" width="17" height="8" rx="2" fill="white"/>
              <path d="M23 4v4a2 2 0 000-4z" fill="white" fillOpacity="0.4"/>
            </svg>
          </div>
        </div>

        {/* App content */}
        <div style={{ position: 'absolute', top: 44, left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>
          {children}
        </div>

        {/* Home indicator */}
        <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', width: 120, height: 5, background: 'rgba(255,255,255,0.25)', borderRadius: 3, zIndex: 200 }} />
      </div>
    </div>
  );
}

// ─── INSTALL BANNER ───────────────────────────────────────────────────────────
function InstallBanner() {
  const { theme: t } = useTheme();
  const [show, setShow] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches;

  useEffect(() => {
    if (isStandalone) return;
    if (isIOS) {
      const dismissed = localStorage.getItem('fitner_install_dismissed');
      if (!dismissed) setShow(true);
      return;
    }
    const handler = (e) => { e.preventDefault(); setDeferredPrompt(e); setShow(true); };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (!show) return null;

  const dismiss = () => {
    setShow(false);
    localStorage.setItem('fitner_install_dismissed', '1');
  };

  const install = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
    }
    dismiss();
  };

  return (
    <div style={{ position: 'absolute', bottom: 80, left: 12, right: 12, zIndex: 400, background: t.surface, border: `1px solid ${t.accent}44`, borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: `0 8px 32px rgba(0,0,0,0.4)` }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: t.bg, flexShrink: 0 }}>F</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: t.text }}>Install Fitner</div>
        <div style={{ fontSize: 10, color: t.muted, marginTop: 1 }}>
          {isIOS ? 'Tap Share → Add to Home Screen' : 'Add to home screen for the best experience'}
        </div>
      </div>
      {!isIOS && deferredPrompt && (
        <button onClick={install} style={{ background: t.accent, border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, color: t.bg, letterSpacing: '0.04em', flexShrink: 0 }}>INSTALL</button>
      )}
      <button onClick={dismiss} style={{ background: 'none', border: 'none', color: t.muted, cursor: 'pointer', fontSize: 16, padding: '2px 4px', flexShrink: 0 }}>✕</button>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [profile, setProfile] = useState(() => loadProfile());
  const [screen, setScreen] = useState('home');
  const [activeWorkoutId, setActiveWorkoutId] = useState(null);
  const [prevScreen, setPrevScreen] = useState(null);

  const completeOnboarding = (data) => {
    const p = { ...data, name: 'Athlete' };
    saveProfile(p);
    setProfile(p);
    setScreen('home');
  };

  const resetOnboarding = () => {
    localStorage.removeItem('fitner_profile_v2');
    setProfile(null);
    setScreen('home');
  };

  const navigate = (s, payload) => {
    setPrevScreen(screen);
    if (s === 'active') { setActiveWorkoutId(payload); }
    setScreen(s);
  };

  const goBack = () => {
    setScreen(prevScreen || 'home');
    setPrevScreen(null);
  };

  const handleNav = (s) => {
    setPrevScreen(null);
    setScreen(s);
  };

  const NAV_SCREENS = ['home', 'workout', 'coach', 'meals', 'profile'];
  const activeNav = NAV_SCREENS.includes(screen) ? screen : screen === 'active' ? 'workout' : 'home';

  const renderScreen = () => {
    if (!profile) return <Onboarding onComplete={completeOnboarding} />;
    switch (screen) {
      case 'home':     return <DashboardScreen onNavigate={navigate} profile={profile} />;
      case 'workout':  return <WorkoutPlanScreen onNavigate={navigate} />;
      case 'active':   return <ActiveWorkoutScreen onBack={goBack} workoutId={activeWorkoutId} onNavigate={navigate} />;
      case 'coach':    return <AICoachScreen profile={profile} />;
      case 'meals':    return <MealPlanScreen profile={profile} />;
      case 'progress': return <ProgressScreen onNavigate={navigate} />;
      case 'profile':  return <ProfileScreen profile={profile} onReset={resetOnboarding} onNavigate={navigate} />;
      case 'tweaks':   return <TweaksScreen onBack={goBack} />;
      case 'history':  return <WorkoutHistoryScreen onBack={goBack} />;
      default:         return <DashboardScreen onNavigate={navigate} profile={profile} />;
    }
  };

  return (
    <PhoneShell>
      <div style={{ position: 'absolute', inset: 0, overflowY: 'hidden' }}>
        {renderScreen()}
      </div>
      {profile && screen !== 'active' && (
        <BottomNav active={activeNav} onChange={handleNav} />
      )}
      {profile && <InstallBanner />}
    </PhoneShell>
  );
}
