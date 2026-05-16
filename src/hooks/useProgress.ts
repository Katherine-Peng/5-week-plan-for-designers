import { useEffect, useState, useCallback } from 'react';
import { WEEKS } from '../content/weeks';

function taskKeysForWeek(n: number): string[] {
  const week = WEEKS.find((w) => w.n === n);
  if (!week) return [];
  return [
    `takeseat:task:week-${n}:build`,
    `takeseat:task:week-${n}:recall`,
    ...week.reads.map((_, i) => `takeseat:task:week-${n}:read-${i}`),
  ];
}

function readAll(n: number) {
  const keys = taskKeysForWeek(n);
  let completed = 0;
  for (const k of keys) {
    try {
      if (window.localStorage.getItem(k) === 'true') completed += 1;
    } catch {
      // ignore
    }
  }
  return { completed, total: keys.length };
}

export function useWeekProgress(n: number) {
  const [state, setState] = useState(() =>
    typeof window === 'undefined' ? { completed: 0, total: taskKeysForWeek(n).length } : readAll(n),
  );

  const refresh = useCallback(() => setState(readAll(n)), [n]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!e.key || !e.key.startsWith(`takeseat:task:week-${n}:`)) return;
      refresh();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [n, refresh]);

  return state;
}
