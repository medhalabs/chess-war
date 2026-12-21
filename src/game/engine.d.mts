export class Budget extends Error {}
export class Game {
  constructor(white: string[], black: string[], goal?: 'clear' | 'mate', budget?: number, ttBits?: number, kills?: number);
  b: Int8Array;
  wc: number;
  bc: number;
  nodes: number;
  budget: number;
  readonly left: number;
  legal(white: boolean, capturesOnly?: boolean): number[];
  make(move: number): { c: number; cs: number };
  undo(u: unknown): void;
  attacked(square: number, byWhite: boolean): boolean;
  inCheck(white: boolean): boolean;
  hasK(white: boolean): boolean;
  order(moves: number[], white: boolean): number[];
  checksFirst(moves: number[], only: boolean): number[];
  win(n: number): boolean;
  wins(move: number, n: number): boolean;
  force(n: number): boolean;
  forces(move: number, n: number): boolean;
  san(move: number): string;
}
export function sqName(square: number): string;
export function sqOf(name: string): number;
export function rng(seed: number): () => number;
