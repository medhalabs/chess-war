'use client';
import { useEffect, useState } from 'react';
import { dailyLevel, dayNumber } from '@/game/daily';
import { useSave } from '@/game/storage';
import { GameScreen } from './GameScreen';

export function DailyBattle() {
  const [day, setDay] = useState<number | null>(null);
  const save = useSave();
  useEffect(() => setDay(dayNumber(new Date())), []);
  if (day === null) return <main className="page narrow"><p>Loading today’s battle…</p></main>;
  let streak = 0;
  for (let d = save.daily[day]?.won ? day : day - 1; d > 0 && save.daily[d]?.won; d--) streak++;
  return (
    <>
      <GameScreen level={dailyLevel(day)} title={`Daily battle · streak ${streak}`} backHref="/" backLabel="Back to home" nextHref={null} />
      {save.daily[day]?.won && <p className="daily-done">You won today’s battle. A new one arrives at midnight.</p>}
    </>
  );
}
