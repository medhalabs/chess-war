'use client';
import Link from 'next/link';
import { useSave } from '@/game/storage';

export function Continue() {
  const save = useSave();
  const won = Object.keys(save.stars.campaign).map(Number);
  // The first battle not won yet.
  let next = 1;
  while (next < 100 && save.stars.campaign[next]) next++;
  return <Link className="btn primary big" href={`/campaign/${next}/`}>{won.length ? `Continue: battle ${next}` : 'Start the war'}</Link>;
}
