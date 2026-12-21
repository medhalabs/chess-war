import type { PieceType } from '@/game/types';

// Original piece drawings (45 x 45), so the game does not depend on system chess fonts.
const SHAPES: Record<PieceType, React.ReactNode> = {
  P: <><circle cx="22.5" cy="13" r="6" /><path d="M15.5 20.5h14l-2.5 3h-9z" /><path d="M18.5 23.5c0 6-2.5 9.5-6.5 12.5h21c-4-3-6.5-6.5-6.5-12.5z" /><rect x="10" y="36" width="25" height="4.5" rx="1.5" /></>,
  R: <><path d="M11 8h5.5v4h3.5V8h5v4h3.5V8H34v8.5l-4 3.5v11l3.5 5h-22l3.5-5V20l-4-3.5z" /><rect x="9" y="36" width="27" height="4.5" rx="1.5" /><path className="d" d="M15 20h15" /></>,
  N: <><path d="M13 36c-.5-6 2-9.5 6-13.5 1.5-1.5 1.5-3.5 1-5l-5.5 4.5c-2 1.5-4.5 1-5.5-1-.8-1.6-.2-3.3 1-4.5l7-7.5.5-4 3.5 3c9 .5 14 8 13.5 28z" /><rect x="10" y="36" width="25" height="4.5" rx="1.5" /><circle className="d" cx="20.5" cy="12.5" r="1.3" /></>,
  B: <><circle cx="22.5" cy="7" r="3" /><path d="M22.5 10c7 4.5 9.5 10 9.5 14.5 0 3.5-2.5 6-4 7.5H17c-1.5-1.5-4-4-4-7.5 0-4.5 2.5-10 9.5-14.5z" /><path d="M14 32h17l2.5 4h-22z" /><rect x="10" y="36" width="25" height="4.5" rx="1.5" /><path className="d" d="M25.5 15.5l-5 5M18 25h9" /></>,
  Q: <><circle cx="7.5" cy="12" r="2.6" /><circle cx="15" cy="8.5" r="2.6" /><circle cx="22.5" cy="7" r="2.6" /><circle cx="30" cy="8.5" r="2.6" /><circle cx="37.5" cy="12" r="2.6" /><path d="M8 14.5l5 17.5h19l5-17.5-7.5 9-1-12.5-5.5 11.5-5.5-11.5-1 12.5z" /><path d="M13 32h19l2 4H11z" /><rect x="9" y="36" width="27" height="4.5" rx="1.5" /></>,
  K: <><path d="M21 3h3v4h4v3h-4v4h-3v-4h-4V7h4z" /><path d="M22.5 15c-2-3-13-4-13 4.5 0 4.5 3.5 7.5 4.5 13h17c1-5.5 4.5-8.5 4.5-13 0-8.5-11-7.5-13-4.5z" /><rect x="9" y="36" width="27" height="4.5" rx="1.5" /><path className="d" d="M14.5 27.5h16" /></>,
};

const NAMES: Record<PieceType, string> = { P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
export const pieceName = (t: PieceType) => NAMES[t];

export function Piece({ type, mine }: { type: PieceType; mine: boolean }) {
  return (
    <svg viewBox="0 0 45 45" className={`piece-svg ${mine ? 'mine' : 'enemy'}`} aria-hidden="true">
      {SHAPES[type]}
    </svg>
  );
}
