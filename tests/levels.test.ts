import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign, practice } from '../src/game/levels.ts';
import { dailyLevel, dailyPoolSize, dayNumber } from '../src/game/daily.ts';
import { replay } from '../src/game/battle.ts';
import type { Level } from '../src/game/types.ts';

const daily = Array.from({ length: dailyPoolSize }, (_, i) => dailyLevel(i + 1));
const label = (l: Level) => `${l.mode} ${l.number}`;

/** Turns written moves back into engine moves by playing them. */
export function encode(level: Level, line: string[]): number[] {
  const moves: number[] = [];
  for (const s of line) {
    const { battle, game } = replay(level, moves);
    const m = game.legal(battle.myTurn).find(x => game.san(x) === s);
    assert.notEqual(m, undefined, `${label(level)}: illegal move ${s}`);
    moves.push(m!);
  }
  return moves;
}

test('there are 100 campaign and 100 practice levels, numbered in order', () => {
  for (const set of [campaign, practice]) assert.deepEqual(set.map(l => l.number), Array.from({ length: 100 }, (_, i) => i + 1));
  assert.equal(new Set(campaign.map(l => l.name)).size, 100);
});

test('every stored solution wins in the real game rules', () => {
  for (const l of [...campaign, ...practice, ...daily]) {
    const moves = encode(l, l.solution);
    assert.equal(replay(l, moves).battle.status, 'won', label(l));
    // The battle must not end early, before the last move.
    assert.equal(replay(l, moves.slice(0, -1)).battle.status, 'playing', label(l));
  }
});

test('every campaign battle is heavily outnumbered', () => {
  for (const l of campaign) assert.ok(l.black.length > l.white.length * 2, label(l));
});

test('pieces keep their identity and never share a square', () => {
  for (const l of campaign) {
    const moves = encode(l, l.solution);
    for (let i = 0; i <= moves.length; i++) {
      const { battle } = replay(l, moves.slice(0, i));
      assert.equal(new Set(battle.pieces.map(p => p.square)).size, battle.pieces.length, label(l));
      assert.equal(battle.pieces.length + battle.captures + battle.lost, l.white.length + l.black.length, label(l));
    }
  }
});

test('running out of moves loses', () => {
  const l = { ...campaign[0], moveLimit: 1 };
  const { game } = replay(l, []);
  assert.equal(replay(l, [game.legal(true)[0]]).battle.status, 'lost');
});

test('daily battle changes at local midnight and repeats after the pool ends', () => {
  assert.equal(dayNumber(new Date(2026, 11, 21, 0, 1)), 1);
  assert.equal(dayNumber(new Date(2026, 11, 21, 23, 59)), 1);
  assert.equal(dayNumber(new Date(2026, 11, 22, 0, 1)), 2);
  assert.deepEqual(dailyLevel(1).white, dailyLevel(1 + dailyPoolSize).white);
});
