import { useState } from 'react';
import { useTheme, FitnerLogo, CheckIcon } from './design';

const GOALS = [
  { id: 'lose',   label: 'Lose Weight',  emoji: '🔥', desc: 'Burn fat, get lean' },
  { id: 'muscle', label: 'Build Muscle', emoji: '💪', desc: 'Gain strength & size' },
  { id: 'endure', label: 'Endurance',    emoji: '⚡', desc: 'Improve stamina' },
  { id: 'health', label: 'Stay Healthy', emoji: '🌿', desc: 'General wellness' },
];
const LEVELS = [
  { id: 'beginner',     label: 'Beginner',     desc: 'Less than 1 year' },
  { id: 'intermediate', label: 'Intermediate', desc: '1–3 years' },
  { id: 'advanced',     label: 'Advanced',     desc: '3+ years' },
];
const DIETS = ['No restrictions', 'Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'Keto'];

export default function Onboarding({ onComplete }) {
  const { theme: T } = useTheme();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState('right');
  const [data, setData] = useState({ goal: '', level: '', days: 4, budget: 75, age: '', weight: '', height: '', diet: [] });

  const update = (k, v) => setData(d => ({ ...d, [k]: v }));

  const canNext = [
    () => data.goal !== '',
    () => data.level !== '',
    () => data.age !== '' && data.weight !== '' && data.height !== '',
    () => true,
  ][step]();

  const next = () => {
    if (!canNext) return;
    if (step < 3) { setDir('right'); setStep(s => s + 1); }
    else onComplete(data);
  };
  const back = () => { setDir('left'); setStep(s => s - 1); };

  const anim = dir === 'right' ? 'screen-enter' : 'screen-enter-left';

  const steps = [
    // Step 0 — Goal
    <div key="goal" className={anim}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 34, color: T.text, lineHeight: 1.1 }}>
          WHAT'S YOUR<br/><span style={{ color: T.accent }}>MAIN GOAL?</span>
        </div>
        <div style={{ color: T.sub, fontSize: 13, marginTop: 8 }}>We'll personalize everything around this.</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {GOALS.map(g => (
          <button key={g.id} onClick={() => update('goal', g.id)} style={{ background: data.goal === g.id ? `${T.accent}15` : T.card, border: `1.5px solid ${data.goal === g.id ? T.accent : T.border}`, borderRadius: 14, padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left', transition: 'all 0.15s', width: '100%' }}>
            <span style={{ fontSize: 28 }}>{g.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: data.goal === g.id ? T.accent : T.text }}>{g.label}</div>
              <div style={{ fontSize: 12, color: T.muted, marginTop: 1 }}>{g.desc}</div>
            </div>
            {data.goal === g.id && <CheckIcon />}
          </button>
        ))}
      </div>
    </div>,

    // Step 1 — Level + Days
    <div key="level" className={anim}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 34, color: T.text, lineHeight: 1.1 }}>
          YOUR FITNESS<br/><span style={{ color: T.accent }}>EXPERIENCE</span>
        </div>
        <div style={{ color: T.sub, fontSize: 13, marginTop: 8 }}>Honest answer = better plan. No judgement.</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {LEVELS.map(l => (
          <button key={l.id} onClick={() => update('level', l.id)} style={{ background: data.level === l.id ? `${T.accent}15` : T.card, border: `1.5px solid ${data.level === l.id ? T.accent : T.border}`, borderRadius: 14, padding: '18px 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all 0.15s', width: '100%' }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: data.level === l.id ? T.accent : T.text, letterSpacing: '0.04em' }}>{l.label}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{l.desc}</div>
            </div>
            {data.level === l.id && <CheckIcon />}
          </button>
        ))}
      </div>
      <div>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: T.sub, letterSpacing: '0.06em', marginBottom: 12 }}>DAYS PER WEEK</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[2,3,4,5,6].map(d => (
            <button key={d} onClick={() => update('days', d)} style={{ flex: 1, padding: '10px 0', borderRadius: 10, cursor: 'pointer', background: data.days === d ? T.accent : T.card, border: `1px solid ${data.days === d ? T.accent : T.border}`, fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: data.days === d ? T.bg : T.text, transition: 'all 0.15s' }}>{d}</button>
          ))}
        </div>
      </div>
    </div>,

    // Step 2 — Body Stats
    <div key="body" className={anim}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 34, color: T.text, lineHeight: 1.1 }}>
          ABOUT<br/><span style={{ color: T.accent }}>YOUR BODY</span>
        </div>
        <div style={{ color: T.sub, fontSize: 13, marginTop: 8 }}>Used to calibrate calorie & macro targets.</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {[
          { key: 'age',    label: 'Age',    placeholder: '22',    unit: 'yrs' },
          { key: 'weight', label: 'Weight', placeholder: '91',    unit: 'kg'  },
          { key: 'height', label: 'Height', placeholder: "5'10\"", unit: ''   },
        ].map(f => (
          <div key={f.key}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{f.label}</div>
            <div style={{ position: 'relative' }}>
              <input
                type={f.key === 'height' ? 'text' : 'number'}
                placeholder={f.placeholder}
                value={data[f.key]}
                onChange={e => update(f.key, e.target.value)}
                style={{ width: '100%', background: T.card, border: `1.5px solid ${data[f.key] ? T.accent : T.border}`, borderRadius: 12, padding: '13px 16px', paddingRight: f.unit ? 44 : 16, color: T.text, fontSize: 16, outline: 'none', transition: 'border-color 0.15s' }}
              />
              {f.unit && <span style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: T.muted, fontSize: 13, fontWeight: 600 }}>{f.unit}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>,

    // Step 3 — Diet + Budget
    <div key="diet" className={anim}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 34, color: T.text, lineHeight: 1.1 }}>
          FOOD &amp;<br/><span style={{ color: T.accent }}>BUDGET</span>
        </div>
        <div style={{ color: T.sub, fontSize: 13, marginTop: 8 }}>We'll build a meal plan that works for you.</div>
      </div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>Weekly Grocery Budget</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, color: T.accent, lineHeight: 1 }}>${data.budget}</span>
          <span style={{ color: T.muted, fontSize: 13 }}>/week CAD</span>
        </div>
        <input type="range" min="30" max="200" step="5" value={data.budget} onChange={e => update('budget', Number(e.target.value))} style={{ width: '100%' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', color: T.muted, fontSize: 11, marginTop: 4 }}>
          <span>$30</span><span>$200</span>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>Dietary Preferences</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {DIETS.map(d => {
            const sel = data.diet.includes(d);
            return (
              <button key={d} onClick={() => update('diet', sel ? data.diet.filter(x => x !== d) : [...data.diet, d])} style={{ padding: '7px 14px', borderRadius: 99, cursor: 'pointer', fontSize: 13, fontWeight: 600, background: sel ? `${T.accent}20` : T.card, border: `1.5px solid ${sel ? T.accent : T.border}`, color: sel ? T.accent : T.sub, transition: 'all 0.15s' }}>{d}</button>
            );
          })}
        </div>
      </div>
    </div>,
  ];

  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Top bar */}
      <div style={{ padding: '16px 24px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <FitnerLogo size={28} />
        {step > 0 && <button onClick={back} style={{ background: 'none', border: 'none', color: T.muted, cursor: 'pointer', fontSize: 14 }}>← Back</button>}
      </div>

      {/* Progress bar */}
      <div style={{ padding: '8px 24px 0', display: 'flex', gap: 6, flexShrink: 0 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{ height: 3, flex: i <= step ? (i === step ? 2 : 1) : 1, background: i <= step ? T.accent : T.card, borderRadius: 99, transition: 'all 0.3s' }} />
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 24px 0' }}>
        {steps[step]}
      </div>

      {/* CTA */}
      <div style={{ padding: '16px 24px 32px', flexShrink: 0 }}>
        <button onClick={next} disabled={!canNext} style={{ width: '100%', padding: '16px', borderRadius: 14, cursor: canNext ? 'pointer' : 'not-allowed', background: canNext ? T.accent : T.card, border: 'none', color: canNext ? T.bg : T.muted, fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: '0.08em', transition: 'all 0.2s' }}>
          {step === 3 ? 'BUILD MY PLAN →' : 'CONTINUE →'}
        </button>
      </div>
    </div>
  );
}
