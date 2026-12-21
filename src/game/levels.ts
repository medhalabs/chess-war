import campaignData from '../data/campaign.json' with { type: 'json' };
import practiceData from '../data/practice.json' with { type: 'json' };
import chapterData from '../data/chapters.json' with { type: 'json' };
import type { Chapter, Difficulty, Level } from './types.ts';

export const campaign: Level[] = campaignData.map(l => ({
  mode: 'campaign', number: l.level, name: l.name, difficulty: l.difficulty as Difficulty,
  kind: l.goal as Level['kind'], target: l.captureTarget, moveLimit: l.moveLimit,
  white: l.white, black: l.black, solution: l.solution,
}));

export const practice: Level[] = practiceData.map(l => ({
  mode: 'practice', number: l.level, name: l.name, difficulty: l.difficulty as Difficulty,
  kind: l.goal === 'mate' ? 'regicide' : 'wipeout', target: l.goal === 'mate' ? null : l.black.length,
  moveLimit: l.moveLimit, white: l.white, black: l.black, solution: l.solution,
}));

export const campaignChapters: Chapter[] = chapterData.campaign;
export const practiceChapters: Chapter[] = chapterData.practice;
