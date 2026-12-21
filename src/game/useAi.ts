'use client';
import { useCallback, useEffect, useRef } from 'react';
import type { AiRequest } from './ai.worker.ts';
import type { Hint } from './ai.ts';
import type { Level } from './types.ts';

type Job = { job: 'enemy'; result: number | null } | { job: 'hint'; result: Hint };

/** Runs the enemy and the hint search off the main thread so the board never freezes. */
export function useAi() {
  const worker = useRef<Worker | null>(null);
  const waiting = useRef(new Map<number, (r: unknown) => void>());
  const next = useRef(1);

  useEffect(() => {
    const pending = waiting.current;
    try {
      const w = new Worker(new URL('./ai.worker.ts', import.meta.url), { type: 'module' });
      w.onmessage = (e: MessageEvent<{ id: number; result: unknown }>) => { pending.get(e.data.id)?.(e.data.result); pending.delete(e.data.id); };
      worker.current = w;
    } catch { worker.current = null; }
    return () => { worker.current?.terminate(); worker.current = null; pending.clear(); };
  }, []);

  // Stable between renders, so effects that use it do not re-run.
  return useCallback(function run<J extends Job['job']>(job: J, level: Level, moves: number[]): Promise<Extract<Job, { job: J }>['result']> {
    const id = next.current++;
    const w = worker.current;
    if (!w) return import('./ai.ts').then(m => (job === 'enemy' ? m.enemyMove(level, moves) : m.findHint(level, moves)) as never);
    return new Promise(resolve => {
      waiting.current.set(id, resolve as (r: unknown) => void);
      w.postMessage({ id, job, level, moves } satisfies AiRequest);
    });
  }, []);
}
