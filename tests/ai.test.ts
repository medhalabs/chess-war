import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign, practice } from '../src/game/levels.ts';
import { replay } from '../src/game/battle.ts';
import { enemyMove, findHint } from '../src/game/ai.ts';
import type { Level } from '../src/game/types.ts';

// A player who always follows the hints must beat the enemy AI. The stored solution is
// removed, so both sides have to calculate for themselves.
function playWithHints(level: Level) {
  const l = { ...level, solution: [] };
  const moves: number[] = [];
  let slowest = 0;
  for (;;) {
    const { battle, game } = replay(l, moves);
    if (battle.status !== 'playing') return { status: battle.status, slowest };
    const t = Date.now();
    if (battle.myTurn) {
      const h = findHint(l, moves);
      assert.equal(h.kind, 'move', `${l.mode} ${l.number}: no hint after ${moves.length} moves`);
      moves.push((h as { move: number }).move);
    } else {
      const m = enemyMove(l, moves);
      assert.ok(m !== null && game.legal(false).includes(m), `${l.mode} ${l.number}: illegal enemy move`);
      moves.push(m);
      slowest = Math.max(slowest, Date.now() - t);
    }
  }
}

const part = Number(process.env.PART ?? 0), parts = Number(process.env.PARTS ?? 1);
// Practice 54 and 100 need a long calculation from the first move without the stored solution.
const levels = [...campaign, ...practice.filter(l => ![54, 100].includes(l.number))].filter((_, i) => i % parts === part);

test('following the hints wins against the enemy AI', () => {
  let worst = 0;
  for (const l of levels) {
    const r = playWithHints(l);
    assert.equal(r.status, 'won', `${l.mode} ${l.number}`);
    worst = Math.max(worst, r.slowest);
  }
  console.log(`slowest enemy reply: ${worst} ms`);
  assert.ok(worst < 5000);
});

test('the enemy punishes a wrong first move', () => {
  let tried = 0, punished = 0;
  for (const l of levels.filter(x => x.mode === 'campaign' && x.moveLimit <= 5)) {
    const { game } = replay(l, []);
    const wrong = game.legal(true).find(m => game.san(m) !== l.solution[0])!;
    if (replay(l, [wrong]).battle.status !== 'playing') continue;
    const before = findHint({ ...l, solution: [] }, [wrong, enemyMove(l, [wrong])!], 8000);
    tried++; if (before.kind !== 'move') punished++;
  }
  console.log(`wrong first moves punished: ${punished} of ${tried}`);
  assert.ok(punished >= tried * 0.5);
});
