import { useState, useEffect, useRef } from 'react';
import { useTheme, AIIcon, SendIcon } from './design';

const HISTORY_KEY = 'fitner_coach_history_v1';

const CANNED = {
  'How should I warm up for Push Day?': "Start with 5 min light cardio, then arm circles and band pull-aparts. Do 2 warm-up sets on bench at 40% and 60% of your working weight before your first heavy set. 💪",
  'Am I eating enough protein?': "At 91 kg targeting recomposition, you need ~150g protein/day minimum. Your current plan hits that. Key tip: spread it across 4 meals — your body can only use ~40g per sitting for muscle synthesis. 🥩",
  'What if I miss a workout?': "Don't try to make it up — just continue the schedule. Missing one session won't hurt progress. Missing the next one because you're stressed about the first one will. Consistency > perfection. ⚡",
  'Tips to improve bench press?': "Three things: 1) Retract your scapula before unracking. 2) Drive your feet into the floor. 3) Think 'push yourself away from the bar' not 'push the bar up'. Add 2.5kg every week you hit all reps. 🏋️",
  "I skipped today — what should I do?": "It happens — don't spiral. Your muscles are still recovering from your last session anyway. Focus on nailing your nutrition today, get a good night's sleep, and come back stronger tomorrow. The streak starts again now.",
  "What should I eat on rest days?": "Same protein target (150g), slightly fewer carbs (~120-130g instead of 160g). Your muscles are repairing — they still need the protein. Great options: paneer, Greek yogurt, dal, tofu scramble. Stay hydrated.",
};

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data)) return data.slice(-20); // keep last 20
    }
  } catch {}
  return [];
}

function saveHistory(msgs) {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(msgs.slice(-20))); } catch {}
}

export default function AICoachScreen({ profile }) {
  const { theme: t } = useTheme();

  const savedHistory = loadHistory();
  const initialMessages = savedHistory.length > 0 ? savedHistory : [{
    role: 'assistant',
    content: `Hey ${profile.name || 'there'}! 💪 I'm your Fitner AI Coach.\n\nI know your plan — body recomposition (91→80 kg), intermediate level, 4 days/week. Diet: vegetarian, no eggs.\n\nAsk me anything — workout tweaks, nutrition, form tips, recovery.`,
  }];

  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  // Today's context
  let todayCheckin = null, mealLog = null;
  try {
    const ci = JSON.parse(localStorage.getItem('fitner_checkins_v1') ?? '[]');
    todayCheckin = ci.find(c => c.date === new Date().toISOString().slice(0, 10)) ?? null;
  } catch {}
  try {
    const ml = JSON.parse(localStorage.getItem('fitner_meal_log_v1') ?? '{}');
    mealLog = ml[new Date().toISOString().slice(0, 10)] ?? null;
  } catch {}

  const SCHEDULE = ['push', 'legs', null, 'pull', 'legs2', null, null];
  const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
  const todayWorkoutId = SCHEDULE[todayIdx];
  const isRestDay = !todayWorkoutId;
  const didSkip = todayCheckin?.status === 'skipped';

  const quickPrompts = isRestDay
    ? ["What should I eat on rest days?", "Help me plan tomorrow's session", "How do I stay active on rest days?"]
    : didSkip
      ? ["I skipped today — what should I do?", "How do I get back on track?", "What should I eat after missing training?"]
      : ["How should I warm up for today?", "What should I eat after training?", "How many reps should I push for?", "Check my form on squats"];

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const buildSystemPrompt = () => {
    const proteinToday = mealLog?.totalProteinG ?? 0;
    const kcalToday = mealLog?.totalKcal ?? 0;
    let trackerStreak = 0;
    try {
      const ts = JSON.parse(localStorage.getItem('polaris_tracker_v1') ?? '{}');
      // simple streak from history count
      trackerStreak = (ts.history ?? []).length;
    } catch {}

    return `You are Fitner, a personal AI fitness coach.

ATHLETE PROFILE:
- Goal: Body recomposition (lose fat + build muscle simultaneously), 91kg → 80kg
- Timeline: 4 months | Level: Intermediate | Schedule: 4 days/week
- Diet: Vegetarian, no eggs, no meat, no fish
- Budget: $75 CAD/week | Occupation: Sedentary (AI/ML engineer)
- Corrective need: Genu valgum (knock knees) — VMO, glute med, hip abductors

TODAY'S STATUS:
- Gym check-in: ${todayCheckin?.status ?? 'not logged yet'}${todayCheckin?.skipReason ? ` (${todayCheckin.skipReason})` : ''}
- Protein today: ${proteinToday}g / 150g
- Calories today: ${kcalToday} / 1850 kcal
- Today is a ${isRestDay ? 'rest day' : 'workout day'}

COACHING RULES:
- Always be specific — responses must feel written for this exact athlete.
- Corrective exercises: always include knee alignment cues (drive knees out, track over 2nd toe).
- Vegetarian protein sources: paneer, Greek yogurt, lentils, chickpeas, tofu, tempeh, cottage cheese.
- Never recommend eggs, meat, or fish.
- When athlete skips, acknowledge without guilt, redirect to recovery or tomorrow.
- Keep responses mobile-friendly — use bullet points over long paragraphs.
- Max 200 words per response.`.trim();
  };

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');
    setError(null);
    const newMessages = [...messages, { role: 'user', content: msg }];
    setMessages(newMessages);
    saveHistory(newMessages);
    setLoading(true);

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

    if (!apiKey) {
      // Fallback to canned responses when no API key
      setTimeout(() => {
        const reply = CANNED[msg] ?? "Great question! Focus on progressive overload — add a little weight or one more rep each week. Track everything, sleep 7–8 hours, and stay consistent. That's 90% of the formula. 🔥";
        const updated = [...newMessages, { role: 'assistant', content: reply }];
        setMessages(updated);
        saveHistory(updated);
        setLoading(false);
      }, 800 + Math.random() * 500);
      return;
    }

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 400,
          system: buildSystemPrompt(),
          messages: newMessages.slice(-10).map(m => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error?.message ?? `API error ${res.status}`);
      }

      const data = await res.json();
      const reply = data.content?.[0]?.text ?? 'Sorry, I could not generate a response.';
      const updated = [...newMessages, { role: 'assistant', content: reply }];
      setMessages(updated);
      saveHistory(updated);
    } catch (e) {
      setError(e.message ?? 'Network error');
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    const fresh = [{ role: 'assistant', content: `Hey ${profile.name || 'there'}! 💪 Chat cleared. Ask me anything about your training or nutrition.` }];
    setMessages(fresh);
    saveHistory(fresh);
    setError(null);
  };

  return (
    <div style={{ width: '100%', height: '100%', background: t.bg, display: 'flex', flexDirection: 'column' }} className="screen-fade">
      {/* Header */}
      <div style={{ padding: '14px 20px 12px', background: t.surface, borderBottom: `1px solid ${t.border}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, background: `${t.purple}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AIIcon size={20} color={t.purple} />
            </div>
            <div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: t.text, letterSpacing: '0.06em' }}>AI COACH</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: t.accent }} />
                <span style={{ fontSize: 11, color: t.accent, fontWeight: 600 }}>Online</span>
              </div>
            </div>
          </div>
          <button onClick={clearChat} style={{ background: 'none', border: `1px solid ${t.border}`, borderRadius: 8, padding: '5px 10px', cursor: 'pointer', color: t.muted, fontSize: 11, fontWeight: 600 }}>Clear</button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 0' }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', marginBottom: 12, animation: 'slideInUp 0.2s ease both' }}>
            {m.role === 'assistant' && (
              <div style={{ width: 28, height: 28, borderRadius: 8, background: `${t.purple}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 8, flexShrink: 0, alignSelf: 'flex-end' }}>
                <AIIcon size={14} color={t.purple} />
              </div>
            )}
            <div style={{ maxWidth: '78%', background: m.role === 'user' ? t.accent : t.card, borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px', padding: '10px 14px', border: `1px solid ${m.role === 'user' ? t.accent : t.border}` }}>
              <div style={{ fontSize: 13, lineHeight: 1.55, color: m.role === 'user' ? t.bg : t.text, whiteSpace: 'pre-wrap' }}>{m.content}</div>
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: `${t.purple}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AIIcon size={14} color={t.purple} />
            </div>
            <div style={{ background: t.card, borderRadius: '16px 16px 16px 4px', padding: '12px 16px', border: `1px solid ${t.border}` }}>
              <div style={{ display: 'flex', gap: 4 }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: t.purple, animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div style={{ background: `${t.orange}15`, border: `1px solid ${t.orange}44`, borderRadius: 12, padding: '12px 14px', marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: t.orange, marginBottom: 6 }}>⚠ {error}</div>
            <button onClick={() => { setError(null); send(messages[messages.length - 1]?.content ?? ''); }} style={{ fontSize: 11, color: t.orange, background: 'none', border: `1px solid ${t.orange}44`, borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontWeight: 600 }}>Retry</button>
          </div>
        )}

        {messages.length <= 1 && !loading && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: t.muted, fontWeight: 600, marginBottom: 8, letterSpacing: '0.05em' }}>QUICK QUESTIONS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {quickPrompts.map((s, i) => (
                <button key={i} onClick={() => send(s)} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 10, padding: '9px 14px', cursor: 'pointer', textAlign: 'left', fontSize: 12, color: t.sub, fontWeight: 500, transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = t.cardAlt}
                  onMouseLeave={e => e.currentTarget.style.background = t.card}
                >{s}</button>
              ))}
            </div>
          </div>
        )}
        <div style={{ height: 8 }} />
      </div>

      {/* Input */}
      <div style={{ padding: '10px 16px 16px', borderTop: `1px solid ${t.border}`, background: t.surface, flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Ask your coach anything..."
            rows={1}
            style={{ flex: 1, background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: '10px 14px', color: t.text, fontSize: 13, outline: 'none', resize: 'none', lineHeight: 1.5, maxHeight: 90, fontFamily: "'DM Sans', sans-serif" }}
          />
          <button onClick={() => send()} disabled={!input.trim() || loading} style={{ width: 40, height: 40, borderRadius: 12, flexShrink: 0, background: input.trim() && !loading ? t.accent : t.card, border: `1px solid ${input.trim() && !loading ? t.accent : t.border}`, cursor: input.trim() && !loading ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s' }}>
            <SendIcon size={15} color={input.trim() && !loading ? t.bg : t.muted} />
          </button>
        </div>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:0.3;transform:scale(0.8)}50%{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}
