'use client';
import { useSyncExternalStore } from 'react';
import type { Mode } from './types.ts';

export interface Settings { sound: boolean; effects: boolean; danger: boolean; unlockAll: boolean }
export interface Save {
  stars: Record<Mode, Record<number, number>>;
  /** Daily battles: day number -> attempts used to win (0 = not won yet). */
  daily: Record<number, { attempts: number; won: boolean; stars: number }>;
  wins: number;
  settings: Settings;
}

const KEY = 'chess-war:v1';
const fresh = (): Save => ({
  stars: { campaign: {}, practice: {}, daily: {} }, daily: {}, wins: 0,
  settings: { sound: true, effects: true, danger: true, unlockAll: false },
});

let cache: Save | null = null;
const listeners = new Set<() => void>();

function load(): Save {
  if (cache) return cache;
  const base = fresh();
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Save> | null;
    cache = raw ? { ...base, ...raw, stars: { ...base.stars, ...raw.stars }, settings: { ...base.settings, ...raw.settings } } : base;
  } catch { cache = base; }
  return cache;
}

export function update(change: (s: Save) => void) {
  const next = structuredClone(load());
  change(next);
  cache = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: keep it for this visit */ }
  listeners.forEach(l => l());
}

const SERVER = fresh();
export function useSave(): Save {
  return useSyncExternalStore(
    l => { listeners.add(l); const s = (e: StorageEvent) => { if (e.key === KEY) { cache = null; l(); } }; window.addEventListener('storage', s); return () => { listeners.delete(l); window.removeEventListener('storage', s); }; },
    load,
    () => SERVER,
  );
}

export function recordWin(mode: Mode, number: number, stars: number) {
  update(s => {
    s.stars[mode][number] = Math.max(s.stars[mode][number] ?? 0, stars);
    s.wins++;
  });
}

/** Levels you may play: everything up to three past your furthest win. */
export function unlockedUpTo(save: Save, mode: Mode): number {
  if (save.settings.unlockAll && process.env.NODE_ENV !== 'production') return 100;
  const won = Object.keys(save.stars[mode]).map(Number);
  return Math.min(100, (won.length ? Math.max(...won) : 0) + 3);
}
