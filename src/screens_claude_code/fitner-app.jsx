
// ─── MAIN APP ────────────────────────────────────────────────────────────────
function FitnerApp() {
  const [screen, setScreen] = React.useState('home');
  const [onboarded, setOnboarded] = React.useState(() => {
    try { return !!JSON.parse(localStorage.getItem('fitner_profile')); } catch { return false; }
  });
  const [profile, setProfile] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('fitner_profile')) || {}; } catch { return {}; }
  });
  const [prevScreen, setPrevScreen] = React.useState(null);

  const completeOnboarding = (data) => {
    const p = { ...data, name: 'Alex' };
    localStorage.setItem('fitner_profile', JSON.stringify(p));
    setProfile(p);
    setOnboarded(true);
    setScreen('home');
  };

  const resetOnboarding = () => {
    localStorage.removeItem('fitner_profile');
    setOnboarded(false);
    setProfile({});
    setScreen('home');
  };

  const navigate = (s) => {
    setPrevScreen(screen);
    setScreen(s);
  };

  const goBack = () => {
    setScreen(prevScreen || 'home');
    setPrevScreen(null);
  };

  if (!onboarded) {
    return <Onboarding onComplete={completeOnboarding} />;
  }

  const renderScreen = () => {
    switch (screen) {
      case 'home':    return <DashboardScreen onNavigate={navigate} profile={profile} />;
      case 'workout': return <WorkoutPlanScreen onNavigate={navigate} />;
      case 'active':  return <ActiveWorkoutScreen onBack={goBack} />;
      case 'coach':   return <AICoachScreen profile={profile} />;
      case 'meals':   return <MealPlanScreen profile={profile} />;
      case 'progress':return <ProgressScreen />;
      case 'profile': return <ProfileScreen profile={profile} onReset={resetOnboarding} />;
      default:        return <DashboardScreen onNavigate={navigate} profile={profile} />;
    }
  };

  const navScreens = ['home','workout','coach','meals','profile'];
  const activeNav = navScreens.includes(screen) ? screen : (screen === 'active' ? 'workout' : 'home');

  const handleNav = (s) => {
    if (s === 'profile') { setScreen('profile'); return; }
    setScreen(s);
    setPrevScreen(null);
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', background: T.bg }}>
      <div style={{ position: 'absolute', inset: 0, overflowY: 'hidden' }}>
        {renderScreen()}
      </div>
      {screen !== 'active' && (
        <BottomNav active={activeNav} onChange={handleNav} />
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<FitnerApp />);
