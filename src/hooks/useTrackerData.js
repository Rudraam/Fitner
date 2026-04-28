import { useState, useEffect, useMemo } from 'react';
import {
  loadTrackerState, saveTrackerState,
  computePRs, computeStreak, computeWeeklyVolume,
  computeExerciseTrends, flagPRsInSession, computeCheckinStreak, computeAdherence,
} from '../trackerData';

const CI_KEY = 'fitner_checkins_v1';

function loadCheckins() {
  try {
    const raw = localStorage.getItem(CI_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data)) return data;
    }
  } catch {}
  return [];
}

export function useTrackerData() {
  const [trackerState, setTrackerState] = useState(() => loadTrackerState());
  const [checkins, setCheckins] = useState(() => loadCheckins());

  // Re-read from localStorage when focus returns (another tab may have updated it)
  useEffect(() => {
    const onFocus = () => {
      setTrackerState(loadTrackerState());
      setCheckins(loadCheckins());
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  const history = trackerState.history ?? [];

  const prs = useMemo(() => computePRs(history), [history]);
  const streak = useMemo(() => computeCheckinStreak(checkins, history), [checkins, history]);
  const weeklyVolume = useMemo(() => computeWeeklyVolume(history), [history]);
  const exerciseTrends = useMemo(() => computeExerciseTrends(history), [history]);
  const adherence = useMemo(() => computeAdherence(checkins, 4), [checkins]);

  const todayStr = new Date().toISOString().slice(0, 10);
  const todaySession = history.find(h => (h.date ?? '').slice(0, 10) === todayStr) ?? null;
  const todayCheckin = checkins.find(c => c.date === todayStr) ?? null;

  const getISOWeek = (d) => {
    const jan1 = new Date(d.getFullYear(), 0, 1);
    return Math.ceil(((d - jan1) / 86400000 + jan1.getDay() + 1) / 7);
  };
  const now = new Date();
  const thisWeekKey = `${now.getFullYear()}-W${String(getISOWeek(now)).padStart(2, '0')}`;
  const thisWeekSessions = history.filter(h => {
    const d = new Date(h.date ?? h.date);
    const k = `${d.getFullYear()}-W${String(getISOWeek(d)).padStart(2, '0')}`;
    return k === thisWeekKey;
  });

  const addSession = (session) => {
    const newHistory = [...history, session];
    const newState = { ...trackerState, history: newHistory };
    saveTrackerState(newState);
    setTrackerState(newState);
  };

  const saveCheckin = (checkin) => {
    const filtered = checkins.filter(c => c.date !== checkin.date);
    const newCheckins = [...filtered, checkin];
    try { localStorage.setItem(CI_KEY, JSON.stringify(newCheckins)); } catch {}
    setCheckins(newCheckins);
  };

  return {
    history,
    prs,
    streak,
    weeklyVolume,
    exerciseTrends,
    adherence,
    todaySession,
    todayCheckin,
    thisWeekSessions,
    addSession,
    saveCheckin,
    flagPRsInSession: (session) => flagPRsInSession(session, prs),
  };
}
