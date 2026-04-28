import { useMemo } from 'react';
import { weeklyState } from '../weeklyState';

const CORRECTIVE_CYCLES = weeklyState.correctiveCycles;

export function getWeeksSince(startDateStr) {
  if (!startDateStr) return 0;
  const start = new Date(startDateStr + 'T00:00:00');
  const now = new Date();
  return Math.floor((now - start) / (7 * 24 * 60 * 60 * 1000));
}

export function useCorrectiveCycle(programStartDate) {
  return useMemo(() => {
    const weekNumber = getWeeksSince(programStartDate);
    const cycleIndex = Math.floor(weekNumber / 4) % 4;
    const cycle = CORRECTIVE_CYCLES[cycleIndex];
    return {
      ...cycle,
      weekNumber: weekNumber + 1,
      cycleIndex,
    };
  }, [programStartDate]);
}
