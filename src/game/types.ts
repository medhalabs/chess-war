export type Mode = 'campaign' | 'practice' | 'daily';
export type Kind = 'rampage' | 'regicide' | 'wipeout';
export type Difficulty = 'Very Easy' | 'Easy' | 'Medium' | 'Hard' | 'Very Hard' | 'Extreme';
export type PieceType = 'P' | 'N' | 'B' | 'R' | 'Q' | 'K';

export interface Level {
  mode: Mode;
  number: number;
  name: string;
  difficulty: Difficulty;
  kind: Kind;
  /** Enemies to capture. null for regicide. */
  target: number | null;
  moveLimit: number;
  white: string[];
  black: string[];
  /** One proven winning line: your move, enemy move, your move... */
  solution: string[];
}

export interface Chapter { number: number; name: string; text: string }
