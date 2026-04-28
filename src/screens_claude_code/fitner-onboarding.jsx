
// ─── ONBOARDING FLOW ─────────────────────────────────────────────────────────
function Onboarding({ onComplete }) {
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({
    goal: '', level: '', days: 4, budget: 80,
    age: '', weight: '', height: '', diet: [],
  });

  const update = (key, val) => setData(d => ({ ...d, [key]: val }));
  const next = () => step < 3 ? setStep(s => s + 1) : onComplete(data);
  const back = () => step > 0 && setStep(s => s - 1);

  const canNext = [
    () => data.goal !== '',
    () => data.level !== '',
    () => data.age !== '' && data.weight !== '' && data.height !== '',
    () => true,
  ][step]();

  const goals = [
    { id: 'muscle', label: 'Build Muscle', emoji: '💪', desc: 'Gain strength & size' },
    { id: 'lose',   label: 'Lose Weight',  emoji: '🔥', desc: 'Burn fat, get lean' },
    { id: 'endure', label: 'Endurance',    emoji: '⚡', desc: 'Improve stamina' },
    { id: 'health', label: 'Stay Healthy', emoji: '🌿', desc: 'General wellness' },
  ];
  const levels = [
    { id: 'beginner',     label: 'Beginner',     desc: 'Less than 1 year' },
    { id: 'intermediate', label: 'Intermediate',  desc: '1–3 years' },
    { id: 'advanced',     label: 'Advanced',      desc: '3+ years' },
  ];
  const diets = ['No restrictions', 'Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'Keto', 'Paleo'];

  const steps = [
    // STEP 0 — Goal
    <div key="goal">
      <div style={{ marginBottom: 8 }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: T.text, lineHeight: 1.1 }}>
          WHAT'S YOUR<br/><span style={{ color: T.accent }}>MAIN GOAL?</span>
        </div>
        <div style={{ color: T.sub, fontSize: 13, marginTop: 8, fontFamily: "'DM Sans',sans-serif" }}>
          We'll personalize everything around this.
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 24 }}>
        {goals.map(g => (
          <button key={g.id} onClick={() => update('goal', g.id)} style={{
            background: data.goal === g.id ? `${T.accent}15` : T.card,
            border: `1.5px solid ${data.goal === g.id ? T.accent : T.border}`,
            borderRadius: 14, padding: '14px 16px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
            transition: 'all 0.15s',
          }}>
            <span style={{ fontSize: 28 }}>{g.emoji}</span>
            <div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 15, color: data.goal === g.id ? T.accent : T.text }}>{g.label}</div>
              <div style={{ fontSize: 12, color: T.muted, marginTop: 1 }}>{g.desc}</div>
            </div>
            {data.goal === g.id && (
              <div style={{ marginLeft: 'auto' }}><CheckIcon /></div>
            )}
          </button>
        ))}
      </div>
    </div>,

    // STEP 1 — Level
    <div key="level">
      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: T.text, lineHeight: 1.1 }}>
        YOUR FITNESS<br/><span style={{ color: T.accent }}>EXPERIENCE</span>
      </div>
      <div style={{ color: T.sub, fontSize: 13, marginTop: 8, fontFamily: "'DM Sans',sans-serif" }}>
        Honest answer = better plan. No judgement.
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 24 }}>
        {levels.map(l => (
          <button key={l.id} onClick={() => update('level', l.id)} style={{
            background: data.level === l.id ? `${T.accent}15` : T.card,
            border: `1.5px solid ${data.level === l.id ? T.accent : T.border}`,
            borderRadius: 14, padding: '18px 20px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            transition: 'all 0.15s',
          }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, color: data.level === l.id ? T.accent : T.text, letterSpacing: '0.04em' }}>{l.label}</div>
              <div style={{ fontSize: 12, color: T.muted, fontFamily: "'DM Sans',sans-serif" }}>{l.desc}</div>
            </div>
            {data.level === l.id && <CheckIcon />}
          </button>
        ))}
      </div>
      <div style={{ marginTop: 24 }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, color: T.sub, letterSpacing: '0.06em', marginBottom: 12 }}>DAYS PER WEEK</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[2,3,4,5,6].map(d => (
            <button key={d} onClick={() => update('days', d)} style={{
              flex: 1, padding: '10px 0', borderRadius: 10, cursor: 'pointer',
              background: data.days === d ? T.accent : T.card,
              border: `1px solid ${data.days === d ? T.accent : T.border}`,
              fontFamily: "'Bebas Neue',sans-serif", fontSize: 18,
              color: data.days === d ? T.bg : T.text,
              transition: 'all 0.15s',
            }}>{d}</button>
          ))}
        </div>
      </div>
    </div>,

    // STEP 2 — Body Stats
    <div key="body">
      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: T.text, lineHeight: 1.1 }}>
        ABOUT<br/><span style={{ color: T.accent }}>YOUR BODY</span>
      </div>
      <div style={{ color: T.sub, fontSize: 13, marginTop: 8, fontFamily: "'DM Sans',sans-serif" }}>
        Used to calibrate calorie & macros targets.
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
        {[
          { key: 'age', label: 'Age', placeholder: '25', unit: 'yrs' },
          { key: 'weight', label: 'Weight', placeholder: '165', unit: 'lbs' },
          { key: 'height', label: 'Height', placeholder: '5\'10"', unit: '' },
        ].map(f => (
          <div key={f.key}>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{f.label}</div>
            <div style={{ position: 'relative' }}>
              <input
                type={f.key === 'height' ? 'text' : 'number'}
                placeholder={f.placeholder}
                value={data[f.key]}
                onChange={e => update(f.key, e.target.value)}
                style={{
                  width: '100%', boxSizing: 'border-box',
                  background: T.card, border: `1.5px solid ${data[f.key] ? T.accent : T.border}`,
                  borderRadius: 12, padding: '13px 16px', paddingRight: f.unit ? 44 : 16,
                  color: T.text, fontSize: 16, fontFamily: "'DM Sans',sans-serif",
                  outline: 'none', transition: 'border-color 0.15s',
                }}
              />
              {f.unit && (
                <span style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: T.muted, fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans',sans-serif" }}>{f.unit}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>,

    // STEP 3 — Diet & Budget
    <div key="diet">
      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: T.text, lineHeight: 1.1 }}>
        FOOD &amp;<br/><span style={{ color: T.accent }}>BUDGET</span>
      </div>
      <div style={{ color: T.sub, fontSize: 13, marginTop: 8, fontFamily: "'DM Sans',sans-serif" }}>
        We'll build a meal plan that works for you.
      </div>
      <div style={{ marginTop: 24 }}>
        <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>Weekly Grocery Budget</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 42, color: T.accent }}>${data.budget}</span>
          <span style={{ color: T.muted, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>/week</span>
        </div>
        <input type="range" min="30" max="200" step="5" value={data.budget} onChange={e => update('budget', Number(e.target.value))}
          style={{ width: '100%', accentColor: T.accent }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', color: T.muted, fontSize: 11, fontFamily: "'DM Sans',sans-serif", marginTop: 2 }}>
          <span>$30</span><span>$200</span>
        </div>
      </div>
      <div style={{ marginTop: 24 }}>
        <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>Dietary Preferences</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {diets.map(d => {
            const sel = data.diet.includes(d);
            return (
              <button key={d} onClick={() => update('diet', sel ? data.diet.filter(x => x !== d) : [...data.diet, d])} style={{
                padding: '7px 14px', borderRadius: 99, cursor: 'pointer', fontSize: 13,
                fontFamily: "'DM Sans',sans-serif", fontWeight: 600,
                background: sel ? `${T.accent}20` : T.card,
                border: `1.5px solid ${sel ? T.accent : T.border}`,
                color: sel ? T.accent : T.sub,
                transition: 'all 0.15s',
              }}>{d}</button>
            );
          })}
        </div>
      </div>
    </div>,
  ];

  return (
    <div style={{
      width: '100%', height: '100%', background: T.bg,
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
    }}>
      {/* Top bar */}
      <div style={{ padding: '16px 24px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <FitnerLogo size={28} />
        {step > 0 && (
          <button onClick={back} style={{ background: 'none', border: 'none', color: T.muted, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>← Back</button>
        )}
      </div>

      {/* Progress dots */}
      <div style={{ padding: '8px 24px 0', display: 'flex', gap: 6 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{
            height: 3, flex: i <= step ? (i === step ? 2 : 1) : 1,
            background: i <= step ? T.accent : T.card,
            borderRadius: 99, transition: 'all 0.3s',
          }} />
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 24px 0' }}>
        {steps[step]}
      </div>

      {/* CTA */}
      <div style={{ padding: '16px 24px 32px' }}>
        <button onClick={next} disabled={!canNext} style={{
          width: '100%', padding: '16px', borderRadius: 14, cursor: canNext ? 'pointer' : 'not-allowed',
          background: canNext ? T.accent : T.card,
          border: 'none', color: canNext ? T.bg : T.muted,
          fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: '0.08em',
          transition: 'all 0.2s', fontWeight: 400,
        }}>
          {step === 3 ? 'BUILD MY PLAN →' : 'CONTINUE →'}
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { Onboarding });
