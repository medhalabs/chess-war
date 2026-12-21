import dailyData from '../data/daily.json' with { type: 'json' };
import type { Difficulty, Level } from './types.ts';

// Day 1 of the daily battle. The pool repeats after every battle has been used once.
const FIRST_DAY = Date.UTC(2026, 11, 21);
const DAY = 86_400_000;

/** Number of the daily battle for the player's own calendar date. */
export function dayNumber(now: Date): number {
  return Math.max(1, Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - FIRST_DAY) / DAY) + 1);
}

export const dailyPoolSize = dailyData.length;

export function dailyLevel(day: number): Level {
  const l = dailyData[(day - 1) % dailyData.length];
  return {
    mode: 'daily', number: day, name: `Daily Battle ${day}`, difficulty: l.difficulty as Difficulty,
    kind: l.goal as Level['kind'], target: l.captureTarget, moveLimit: l.moveLimit,
    white: l.white, black: l.black, solution: l.solution,
  };
}
