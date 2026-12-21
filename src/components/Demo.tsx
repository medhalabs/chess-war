'use client';
import { useEffect, useMemo, useState } from 'react';
import { replay } from '@/game/battle';
import { dailyLevel } from '@/game/daily';
import { Board } from './Board';

// A real battle from the daily pool (3 queens against 16 rooks) plays itself on the home page.
const level = dailyLevel(10);

export function Demo() {
  const line = useMemo(() => {
    const moves: number[] = [];
    for (const s of level.solution) {
      const { battle, game } = replay(level, moves);
      const m = game.legal(battle.myTurn).find(x => game.san(x) === s);
      if (m === undefined) break;
      moves.push(m);
    }
    return moves;
  }, []);
  const [n, setN] = useState(0);
  const [motion, setMotion] = useState(true);
  useEffect(() => setMotion(!matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  useEffect(() => {
    if (!motion) return;
    const t = setTimeout(() => setN(x => (x >= line.length ? 0 : x + 1)), n === 0 ? 1600 : n >= line.length ? 3200 : 1000);
    return () => clearTimeout(t);
  }, [n, line.length, motion]);
  const { battle } = useMemo(() => replay(level, line.slice(0, n)), [line, n]);
  return (
    <div className="demo">
      <Board decorative battle={battle} ply={n} legal={[]} interactive={false} showDanger={false} danger={() => false} hint={null} effects={motion}
        label={`Example battle: ${level.white.length} pieces against ${level.black.length}`} />
      <p className="demo-cap" aria-hidden="true">{level.white.length} vs {level.black.length} · {level.kind === 'regicide' ? 'checkmate the king' : `capture ${level.target}`} in {level.moveLimit} moves</p>
    </div>
  );
}
