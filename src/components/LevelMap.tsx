'use client';
import Link from 'next/link';
import { unlockedUpTo, useSave } from '@/game/storage';
import type { Chapter, Level, Mode } from '@/game/types';
import { Difficulty } from './Difficulty';

export function LevelMap({ levels, chapters, mode, base }: { levels: Level[]; chapters: Chapter[]; mode: Mode; base: string }) {
  const save = useSave();
  const open = mode === 'campaign' ? unlockedUpTo(save, mode) : 100;
  const stars = save.stars[mode];
  const total = Object.values(stars).reduce((a, b) => a + b, 0);
  return (
    <>
      <p className="map-total">{total} of 300 stars · {Object.keys(stars).length} of 100 won</p>
      {chapters.map(c => (
        <section key={c.number} className="chapter" aria-labelledby={`ch${c.number}`}>
          <div className="chapter-head">
            <span className="chapter-no">{String(c.number).padStart(2, '0')}</span>
            <div><h2 id={`ch${c.number}`}>{c.name}</h2><p>{c.text}</p></div>
          </div>
          <ol className="tiles">
            {levels.slice((c.number - 1) * 5, c.number * 5).map(l => {
              const locked = l.number > open, s = stars[l.number] ?? 0;
              const body = (
                <>
                  <span className="tile-no">{l.number}</span>
                  <span className="tile-name">{locked ? 'Locked' : l.name}</span>
                  <span className="tile-odds">{l.white.length} vs {l.black.length}</span>
                  <span className="tile-foot">
                    <Difficulty value={l.difficulty} compact />
                    <span className="tile-stars" aria-label={`${s} stars`}>{'★'.repeat(s)}<span className="dim">{'★'.repeat(3 - s)}</span></span>
                  </span>
                </>
              );
              return (
                <li key={l.number}>
                  {locked
                    ? <span className="tile locked" aria-disabled="true">{body}</span>
                    : <Link className={`tile ${s ? 'won' : ''}`} href={`${base}${l.number}/`}>{body}</Link>}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </>
  );
}
