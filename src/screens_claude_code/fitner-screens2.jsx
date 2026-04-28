
// ─── AI COACH CHAT SCREEN ─────────────────────────────────────────────────────
function AICoachScreen({ profile }) {
  const [messages, setMessages] = React.useState([
    {
      role: 'assistant',
      content: `Hey ${profile.name || 'there'}! 💪 I'm your Fitner AI Coach. I know your plan — ${profile.goal === 'muscle' ? 'building muscle' : profile.goal === 'lose' ? 'losing weight' : 'staying fit'}, ${profile.level || 'intermediate'} level, ${profile.days || 4} days/week.\n\nAsk me anything — workout tweaks, nutrition advice, form tips, recovery. I've got you.`,
    }
  ]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const scrollRef = React.useRef(null);
  const suggestions = [
    'How should I warm up for Push Day?',
    'Am I eating enough protein?',
    'What if I miss a workout?',
    'Tips to improve bench press?',
  ];

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');
    const userMsg = { role: 'user', content: msg };
    setMessages(m => [...m, userMsg]);
    setLoading(true);

    const systemPrompt = `You are Fitner AI, a personal fitness coach inside the Fitner app. Be concise, motivating, and practical. Use short paragraphs. The user's profile: Goal: ${profile.goal || 'build muscle'}, Level: ${profile.level || 'intermediate'}, ${profile.days || 4} days/week, Budget: $${profile.budget || 80}/week. Their current workout is a ${profile.days || 4}-day Push/Pull/Legs split. Keep responses under 150 words. Use 1-2 relevant emojis.`;

    try {
      const reply = await window.claude.complete({
        messages: [
          ...messages.slice(-6).map(m => ({ role: m.role, content: m.content })),
          { role: 'user', content: msg }
        ],
        system: systemPrompt,
      });
      setMessages(m => [...m, { role: 'assistant', content: reply }]);
    } catch (e) {
      setMessages(m => [...m, { role: 'assistant', content: 'Sorry, I had a connection issue. Try again in a moment!' }]);
    }
    setLoading(false);
  };

  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '14px 20px 12px', background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: `${T.purple}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AIIcon size={20} color={T.purple} />
          </div>
          <div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: T.text, letterSpacing: '0.06em' }}>AI COACH</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: T.accent }} />
              <span style={{ fontSize: 11, color: T.accent, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 0' }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
            marginBottom: 12,
          }}>
            {m.role === 'assistant' && (
              <div style={{ width: 28, height: 28, borderRadius: 8, background: `${T.purple}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 8, flexShrink: 0, alignSelf: 'flex-end' }}>
                <AIIcon size={14} color={T.purple} />
              </div>
            )}
            <div style={{
              maxWidth: '78%',
              background: m.role === 'user' ? T.accent : T.card,
              borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              padding: '10px 14px',
              border: `1px solid ${m.role === 'user' ? T.accent : T.border}`,
            }}>
              <div style={{
                fontSize: 13, lineHeight: 1.55,
                color: m.role === 'user' ? T.bg : T.text,
                fontFamily: "'DM Sans',sans-serif",
                whiteSpace: 'pre-wrap',
              }}>{m.content}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: `${T.purple}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AIIcon size={14} color={T.purple} />
            </div>
            <div style={{ background: T.card, borderRadius: '16px 16px 16px 4px', padding: '12px 16px', border: `1px solid ${T.border}` }}>
              <div style={{ display: 'flex', gap: 4 }}>
                {[0,1,2].map(i => (
                  <div key={i} style={{
                    width: 6, height: 6, borderRadius: '50%', background: T.purple,
                    animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                  }} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Suggestions (only if few messages) */}
        {messages.length <= 2 && !loading && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Sans',sans-serif", fontWeight: 600, marginBottom: 8, letterSpacing: '0.05em' }}>QUICK QUESTIONS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {suggestions.map((s, i) => (
                <button key={i} onClick={() => send(s)} style={{
                  background: T.card, border: `1px solid ${T.border}`,
                  borderRadius: 10, padding: '9px 14px', cursor: 'pointer', textAlign: 'left',
                  fontSize: 12, color: T.sub, fontFamily: "'DM Sans',sans-serif", fontWeight: 500,
                }}>{s}</button>
              ))}
            </div>
          </div>
        )}
        <div style={{ height: 8 }} />
      </div>

      {/* Input */}
      <div style={{ padding: '10px 16px 90px', borderTop: `1px solid ${T.border}`, background: T.surface }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Ask your coach anything..."
            rows={1}
            style={{
              flex: 1, background: T.card, border: `1px solid ${T.border}`,
              borderRadius: 12, padding: '10px 14px', color: T.text,
              fontSize: 13, fontFamily: "'DM Sans',sans-serif", outline: 'none',
              resize: 'none', lineHeight: 1.5, maxHeight: 90,
            }}
          />
          <button onClick={() => send()} disabled={!input.trim() || loading} style={{
            width: 40, height: 40, borderRadius: 12, flexShrink: 0,
            background: input.trim() && !loading ? T.accent : T.card,
            border: `1px solid ${input.trim() && !loading ? T.accent : T.border}`,
            cursor: input.trim() && !loading ? 'pointer' : 'default',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.15s',
          }}>
            <SendIcon size={15} color={input.trim() && !loading ? T.bg : T.muted} />
          </button>
        </div>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:0.3;transform:scale(0.8)} 50%{opacity:1;transform:scale(1)} }`}</style>
    </div>
  );
}

// ─── MEAL PLAN SCREEN ────────────────────────────────────────────────────────
function MealPlanScreen({ profile }) {
  const [tab, setTab] = React.useState('plan');
  const [expanded, setExpanded] = React.useState(null);
  const totalCals = MEALS.reduce((a, m) => a + m.calories, 0);
  const totalProtein = MEALS.reduce((a, m) => a + m.protein, 0);
  const totalCarbs = MEALS.reduce((a, m) => a + m.carbs, 0);
  const totalFat = MEALS.reduce((a, m) => a + m.fat, 0);
  const groceryTotal = GROCERY.reduce((a, g) => a + g.cost, 0);
  const budget = profile.budget || 80;
  const cats = [...new Set(GROCERY.map(g => g.cat))];

  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '14px 20px 0', background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: T.text, letterSpacing: '0.06em', marginBottom: 12 }}>MEAL PLAN</div>
        <div style={{ display: 'flex', gap: 0, borderBottom: `1px solid ${T.border}` }}>
          {['plan','grocery'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: '10px 0', background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: "'Bebas Neue',sans-serif", fontSize: 15, letterSpacing: '0.06em',
              color: tab === t ? T.accent : T.muted,
              borderBottom: `2px solid ${tab === t ? T.accent : 'transparent'}`,
              marginBottom: -1, transition: 'color 0.15s',
            }}>{t === 'plan' ? 'DAILY PLAN' : 'GROCERY LIST'}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 80px' }}>
        {tab === 'plan' ? (
          <>
            {/* Daily totals */}
            <div style={{ background: T.card, borderRadius: 14, padding: '14px 16px', marginBottom: 20, border: `1px solid ${T.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Daily Totals</span>
                <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, color: T.accent }}>{totalCals} kcal</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { l: 'Protein', v: totalProtein, c: T.orange },
                  { l: 'Carbs',   v: totalCarbs,   c: T.blue },
                  { l: 'Fat',     v: totalFat,      c: T.purple },
                ].map(m => (
                  <div key={m.l} style={{ flex: 1, background: `${m.c}15`, borderRadius: 10, padding: '10px 12px', textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: m.c }}>{m.v}g</div>
                    <div style={{ fontSize: 10, color: T.muted, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>{m.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Meals */}
            {MEALS.map((meal, i) => (
              <div key={i} style={{ background: T.card, borderRadius: 14, marginBottom: 12, border: `1px solid ${T.border}`, overflow: 'hidden' }}>
                <div onClick={() => setExpanded(expanded === i ? null : i)} style={{ padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: `${T.orange}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: 18 }}>
                      {meal.label === 'Breakfast' ? '🍳' : meal.label === 'Lunch' ? '🥗' : meal.label === 'Snack' ? '🫐' : '🍽️'}
                    </span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 6, marginBottom: 3 }}>
                      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{meal.label}</span>
                      <span style={{ fontSize: 10, color: T.muted, fontFamily: "'DM Sans',sans-serif" }}>{meal.time}</span>
                    </div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, color: T.text }}>{meal.name}</div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                      <span style={{ fontSize: 11, color: T.orange, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>{meal.protein}g P</span>
                      <span style={{ fontSize: 11, color: T.blue, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>{meal.carbs}g C</span>
                      <span style={{ fontSize: 11, color: T.purple, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>{meal.fat}g F</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: T.text }}>{meal.calories}</div>
                    <div style={{ fontSize: 10, color: T.muted, fontFamily: "'DM Sans',sans-serif" }}>kcal</div>
                  </div>
                </div>
                {expanded === i && (
                  <div style={{ padding: '0 16px 14px', borderTop: `1px solid ${T.border}` }}>
                    <div style={{ paddingTop: 12 }}>
                      {meal.tags.map(tag => <Pill key={tag} label={tag} color={T.accent} />)}
                      <div style={{ marginTop: 10 }}>
                        {meal.items.map((it, j) => (
                          <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', borderBottom: j < meal.items.length - 1 ? `1px solid ${T.border}` : 'none' }}>
                            <div style={{ width: 5, height: 5, borderRadius: '50%', background: T.accent, flexShrink: 0 }} />
                            <span style={{ fontSize: 12, color: T.sub, fontFamily: "'DM Sans',sans-serif" }}>{it}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </>
        ) : (
          <>
            {/* Budget tracker */}
            <div style={{ background: T.card, borderRadius: 14, padding: '16px', marginBottom: 20, border: `1px solid ${groceryTotal > budget ? T.orange : T.accent}44` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Weekly Budget</span>
                <div>
                  <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: groceryTotal > budget ? T.orange : T.accent }}>${groceryTotal.toFixed(2)}</span>
                  <span style={{ color: T.muted, fontSize: 12, fontFamily: "'DM Sans',sans-serif" }}> / ${budget}</span>
                </div>
              </div>
              <ProgressBar value={groceryTotal} max={budget} color={groceryTotal > budget ? T.orange : T.accent} height={5} />
              <div style={{ marginTop: 6, fontSize: 11, color: groceryTotal > budget ? T.orange : T.accent, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>
                {groceryTotal > budget ? `⚠ $${(groceryTotal - budget).toFixed(2)} over budget` : `$${(budget - groceryTotal).toFixed(2)} remaining`}
              </div>
            </div>

            {/* Grouped grocery list */}
            {cats.map(cat => (
              <div key={cat} style={{ marginBottom: 18 }}>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, color: T.muted, letterSpacing: '0.08em', marginBottom: 8 }}>{cat.toUpperCase()}</div>
                {GROCERY.filter(g => g.cat === cat).map((item, i) => (
                  <div key={i} style={{
                    background: T.card, borderRadius: 10, padding: '12px 14px', marginBottom: 6,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    border: `1px solid ${T.border}`,
                  }}>
                    <span style={{ fontSize: 13, color: T.text, fontFamily: "'DM Sans',sans-serif" }}>{item.item}</span>
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, color: T.accent }}>${item.cost.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// ─── PROGRESS SCREEN ─────────────────────────────────────────────────────────
function ProgressScreen() {
  const prs = [
    { name: 'Bench Press', weight: 185, date: 'Apr 22', color: T.accent },
    { name: 'Deadlift', weight: 275, date: 'Apr 19', color: T.purple },
    { name: 'Back Squat', weight: 225, date: 'Apr 15', color: T.orange },
    { name: 'Overhead Press', weight: 115, date: 'Apr 8', color: T.blue },
  ];
  const weeklyVol = [3, 4, 3, 4, 4, 3, 4];
  const weightData = [185, 183, 182, 181, 180, 179, 179];
  const maxVol = Math.max(...weeklyVol);

  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px 12px', background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: T.text, letterSpacing: '0.06em' }}>PROGRESS</div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 80px' }}>
        {/* Summary stats */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <StatCard label="Total Workouts" value="47" color={T.accent} />
          <StatCard label="This Month" value="12" color={T.purple} />
          <StatCard label="Streak" value="12" unit="days" color={T.orange} />
        </div>

        {/* Weekly Volume Chart */}
        <SectionHeader title="WEEKLY WORKOUTS" />
        <div style={{ background: T.card, borderRadius: 14, padding: '16px', marginBottom: 20, border: `1px solid ${T.border}` }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 80 }}>
            {weeklyVol.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{
                  width: '100%', height: `${(v / maxVol) * 64}px`,
                  background: i === 6 ? T.accent : `${T.accent}44`,
                  borderRadius: '4px 4px 0 0', minHeight: 8,
                  transition: 'height 0.3s',
                }} />
                <div style={{ fontSize: 9, color: T.muted, fontFamily: "'DM Sans',sans-serif" }}>{DAY_NAMES[i]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Body Weight */}
        <SectionHeader title="BODY WEIGHT" />
        <div style={{ background: T.card, borderRadius: 14, padding: '16px', marginBottom: 20, border: `1px solid ${T.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: T.text }}>179</span>
              <span style={{ color: T.muted, fontSize: 12, fontFamily: "'DM Sans',sans-serif", marginLeft: 4 }}>lbs</span>
            </div>
            <Pill label="▼ 6 lbs" color={T.accent} />
          </div>
          {/* Mini sparkline */}
          <svg width="100%" height="40" viewBox="0 0 260 40" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={T.accent} stopOpacity="0.3" />
                <stop offset="100%" stopColor={T.accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            <polyline
              points={weightData.map((w, i) => {
                const x = (i / (weightData.length - 1)) * 260;
                const y = ((w - 178) / (186 - 178)) * 36 + 2;
                return `${x},${y}`;
              }).join(' ')}
              fill="none" stroke={T.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: T.muted, fontFamily: "'DM Sans',sans-serif" }}>
            <span>Apr 1</span><span>Today</span>
          </div>
        </div>

        {/* PRs */}
        <SectionHeader title="PERSONAL RECORDS" />
        {prs.map((pr, i) => (
          <div key={i} style={{
            background: T.card, borderRadius: 12, padding: '14px 16px', marginBottom: 8,
            border: `1px solid ${T.border}`,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <TrophyIcon size={20} color={pr.color} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, color: T.text }}>{pr.name}</div>
              <div style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Sans',sans-serif" }}>{pr.date}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: pr.color }}>{pr.weight}</span>
              <span style={{ color: T.muted, fontSize: 11, fontFamily: "'DM Sans',sans-serif", marginLeft: 2 }}>lbs</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PROFILE SCREEN ──────────────────────────────────────────────────────────
function ProfileScreen({ profile, onReset }) {
  const goalLabel = { muscle: 'Build Muscle', lose: 'Lose Weight', endure: 'Endurance', health: 'Stay Healthy' };
  const levelLabel = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
  const rows = [
    { label: 'Goal', value: goalLabel[profile.goal] || '—', color: T.accent },
    { label: 'Level', value: levelLabel[profile.level] || '—', color: T.purple },
    { label: 'Days/Week', value: `${profile.days || 4} days`, color: T.orange },
    { label: 'Budget', value: `$${profile.budget || 80}/wk`, color: T.blue },
    { label: 'Weight', value: profile.weight ? `${profile.weight} lbs` : '—', color: T.text },
    { label: 'Height', value: profile.height || '—', color: T.text },
    { label: 'Diet', value: profile.diet?.length ? profile.diet.join(', ') : 'No restrictions', color: T.text },
  ];

  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 20px 12px', background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: T.text, letterSpacing: '0.06em' }}>PROFILE</div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 80px' }}>
        {/* Avatar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20,
            background: `linear-gradient(135deg, ${T.accent}44, ${T.purple}44)`,
            border: `2px solid ${T.accent}66`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Bebas Neue',sans-serif", fontSize: 30, color: T.text,
          }}>
            {(profile.name || 'A')[0].toUpperCase()}
          </div>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: T.text, marginTop: 10, letterSpacing: '0.04em' }}>{profile.name || 'ATHLETE'}</div>
          <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
            <Pill label="12-day streak" color={T.orange} />
            <Pill label="47 sessions" color={T.accent} />
          </div>
        </div>

        <SectionHeader title="YOUR PLAN" />
        <div style={{ background: T.card, borderRadius: 14, overflow: 'hidden', marginBottom: 20, border: `1px solid ${T.border}` }}>
          {rows.map((r, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '12px 16px',
              borderBottom: i < rows.length - 1 ? `1px solid ${T.border}` : 'none',
            }}>
              <span style={{ fontSize: 13, color: T.muted, fontFamily: "'DM Sans',sans-serif" }}>{r.label}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: r.color, fontFamily: "'DM Sans',sans-serif" }}>{r.value}</span>
            </div>
          ))}
        </div>

        <button onClick={onReset} style={{
          width: '100%', padding: '14px', borderRadius: 12, cursor: 'pointer',
          background: 'transparent', border: `1px solid ${T.border}`,
          color: T.muted, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14,
        }}>Restart Onboarding</button>
      </div>
    </div>
  );
}

Object.assign(window, { AICoachScreen, MealPlanScreen, ProgressScreen, ProfileScreen });
