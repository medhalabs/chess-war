import { Game, sqOf } from './engine.mjs';
import type { Level, PieceType } from './types.ts';

export interface PieceState { id: number; type: PieceType; mine: boolean; square: number }
export type LossReason = 'moves' | 'target' | 'army' | 'stalemate' | 'stuck' | 'mated';

export interface LastMove {
  from: number; to: number; mine: boolean; moverId: number;
  captured: { type: PieceType; mine: boolean; square: number } | null;
  promoted: boolean;
}

export interface Battle {
  pieces: PieceState[];
  myTurn: boolean;
  movesLeft: number;
  captures: number;
  /** My captures on consecutive moves, up to now. */
  streak: number;
  bestStreak: number;
  lost: number;
  status: 'playing' | 'won' | 'lost';
  reason: LossReason | null;
  enemyInCheck: boolean;
  iAmInCheck: boolean;
  last: LastMove | null;
}

const TYPES = ' PNBRQK';
export const from = (m: number) => m & 63;
export const to = (m: number) => (m >> 6) & 63;
export const promotion = (m: number) => TYPES[(m >> 12) & 7].trim() as PieceType | '';

export function newGame(level: Level, budget = 1, tableBits = 4): Game {
  return new Game(level.white, level.black, level.kind === 'regicide' ? 'mate' : 'clear', budget, tableBits, level.target ?? 0);
}

/** Rebuilds the whole battle from its list of moves (mine, enemy, mine...). */
export function replay(level: Level, moves: number[]): { battle: Battle; game: Game } {
  const game = newGame(level);
  let id = 0;
  const parse = (mine: boolean) => (t: string): PieceState => ({ id: id++, type: t[0] as PieceType, mine, square: sqOf(t.slice(1)) });
  let pieces = [...level.white.map(parse(true)), ...level.black.map(parse(false))];
  const b: Battle = {
    pieces, myTurn: true, movesLeft: level.moveLimit, captures: 0, streak: 0, bestStreak: 0, lost: 0,
    status: 'playing', reason: null, enemyInCheck: false, iAmInCheck: false, last: null,
  };
  const lose = (r: LossReason) => { b.status = 'lost'; b.reason = r; };

  for (const m of moves) {
    const mine = b.myTurn;
    // Ignore a move that does not fit the position (should never happen, but never crash the battle).
    if (!pieces.some(p => p.square === from(m) && p.mine === mine) || !game.legal(mine).includes(m)) break;
    const u = game.make(m);
    const hit = u.c ? pieces.find(p => p.square === u.cs)! : null;
    const mover = pieces.find(p => p.square === from(m) && p.mine === mine)!;
    const promo = promotion(m);
    pieces = pieces.filter(p => p !== hit).map(p => p === mover ? { ...p, square: to(m), type: promo || p.type } : p);
    b.last = {
      from: from(m), to: to(m), mine, moverId: mover.id, promoted: !!promo,
      captured: hit && { type: hit.type, mine: hit.mine, square: hit.square },
    };
    if (mine) {
      b.movesLeft--;
      if (hit) { b.captures++; b.streak++; b.bestStreak = Math.max(b.bestStreak, b.streak); } else b.streak = 0;
    } else if (hit) b.lost++;
    b.myTurn = !mine;
  }
  b.pieces = pieces;
  b.enemyInCheck = game.inCheck(false);
  b.iAmInCheck = game.inCheck(true);

  const regicide = level.kind === 'regicide';
  if (!b.myTurn) {
    const enemyMoves = game.legal(false).length;
    if (regicide ? !enemyMoves && b.enemyInCheck : game.left <= 0) b.status = 'won';
    else if (!enemyMoves) lose('stalemate');
    else if (b.movesLeft === 0) lose('moves');
    else if (!regicide && game.left > b.movesLeft) lose('target');
  } else if (game.wc === 0) lose('army');
  else if (!game.legal(true).length) lose(b.iAmInCheck ? 'mated' : 'stuck');
  return { battle: b, game };
}

export function starsFor(helpUsed: number): 1 | 2 | 3 {
  return helpUsed === 0 ? 3 : helpUsed === 1 ? 2 : 1;
}
