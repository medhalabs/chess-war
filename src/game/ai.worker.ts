import { enemyMove, findHint } from './ai.ts';
import type { Level } from './types.ts';

export interface AiRequest { id: number; job: 'enemy' | 'hint'; level: Level; moves: number[] }

self.onmessage = (e: MessageEvent<AiRequest>) => {
  const { id, job, level, moves } = e.data;
  const result = job === 'enemy' ? enemyMove(level, moves) : findHint(level, moves);
  self.postMessage({ id, result });
};
