import { Budget, type Game } from './engine.mjs';
import { newGame } from './battle.ts';
import type { Level } from './types.ts';

export type Hint = { kind: 'move'; move: number } | { kind: 'lost' } | { kind: 'unknown' };

const VALUE = [0, 1, 3, 3, 5, 9, 0];

function setUp(level: Level, moves: number[]) {
  const game = newGame(level, 1, 18);
  let onMainLine = true;
  moves.forEach((m, i) => { if (game.san(m) !== level.solution[i]) onMainLine = false; game.make(m); });
  return { game, onMainLine, movesLeft: level.moveLimit - Math.ceil(moves.length / 2) };
}

/** Runs a solver question with a limited effort. null = not settled in time. */
function ask(game: Game, effort: number, question: () => boolean): boolean | null {
  const depth = snapshot(game);
  game.budget = game.nodes + effort;
  try { return question(); } catch (e) {
    if (!(e instanceof Budget)) throw e;
    restore(game, depth);
    return null;
  }
}

// When the solver stops half way, the board must be put back exactly as it was.
type Snapshot = Record<string, unknown>;
function snapshot(g: Game): Snapshot {
  const x = g as unknown as Record<string, unknown>;
  return { b: Int8Array.from(g.b), h1: x.h1, h2: x.h2, ep: x.ep, wc: x.wc, bc: x.bc, wk: x.wk, bk: x.bk };
}
function restore(g: Game, s: Snapshot) {
  const { b, ...rest } = s;
  g.b.set(b as Int8Array);
  Object.assign(g, rest);
}

/**
 * The enemy. It looks for a reply that makes the battle unwinnable. If every reply
 * still loses, it picks the one that holds out longest and fights back on the way.
 */
export function enemyMove(level: Level, moves: number[], maxMs = 1400): number | null {
  const { game, onMainLine, movesLeft } = setUp(level, moves);
  const replies = game.order(game.legal(false), false);
  if (!replies.length) return null;
  if (onMainLine) {
    const book = replies.find(m => game.san(m) === level.solution[moves.length]);
    if (book !== undefined) return book;
  }
  const mate = level.kind === 'regicide';
  const end = Date.now() + maxMs;
  const solve = (n: number) => (mate ? game.force(n) : game.win(n));
  let best = replies[0], bestScore = -1;
  for (const m of replies) {
    const capture = VALUE[Math.abs(game.b[(m >> 6) & 63])];
    const u = game.make(m);
    let score: number;
    const beaten = ask(game, 2500, () => solve(movesLeft));
    if (beaten === false) {
      // For checkmate levels also look for quiet winning moves the fast proof does not see.
      const quiet = mate && movesLeft > 1 ? ask(game, 1500, () => game.win(movesLeft)) : false;
      score = quiet === false ? 1000 : quiet === null ? 900 : 300;
    } else if (beaten === null) score = 500;
    else {
      let d = 1;
      while (d < movesLeft && ask(game, 2500, () => solve(d)) === false) d++;
      score = d * 10;
    }
    score += capture;
    game.undo(u);
    if (score > bestScore) { bestScore = score; best = m; }
    // Replies are sorted with captures first, so the first full refutation is good enough.
    if (bestScore >= 1000 || Date.now() > end) break;
  }
  return best;
}

/** Finds a winning move from the current position, if one can be found quickly. */
export function findHint(level: Level, moves: number[], effort = 60_000): Hint {
  const { game, onMainLine, movesLeft } = setUp(level, moves);
  const legal = game.legal(true);
  if (onMainLine) {
    const book = legal.find(m => game.san(m) === level.solution[moves.length]);
    if (book !== undefined) return { kind: 'move', move: book };
  }
  const mate = level.kind === 'regicide';
  let settled = true;
  for (let n = 1; n <= movesLeft; n++) {
    const won = ask(game, effort, () => (mate ? game.force(n) : game.win(n)));
    if (won === null) { settled = false; break; }
    if (won) {
      for (const m of game.order(legal.slice(), true)) {
        if (mate) { const u = game.make(m), check = game.inCheck(false); game.undo(u); if (!check) continue; }
        if (ask(game, effort, () => (mate ? game.forces(m, n) : game.wins(m, n)))) return { kind: 'move', move: m };
      }
    }
  }
  if (mate) {
    settled = true;
    for (let n = 2; n <= movesLeft; n++) {
      const won = ask(game, effort * 2, () => game.win(n));
      if (won === null) { settled = false; break; }
      if (won) for (const m of game.order(legal.slice(), true)) if (ask(game, effort * 2, () => game.wins(m, n))) return { kind: 'move', move: m };
    }
  }
  return { kind: settled ? 'lost' : 'unknown' };
}
