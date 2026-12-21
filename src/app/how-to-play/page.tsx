import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = { title: 'How to play', description: 'Rules of Chess War.' };

export default function HowToPlay() {
  return (
    <>
      <Nav />
      <main className="page narrow prose">
        <h1>How to play</h1>
        <p className="lede">You command the white pieces. The computer commands a much bigger black army. Every battle can be won, but usually only one way.</p>
        <h2>The goals</h2>
        <ul>
          <li><strong>Rampage:</strong> capture the number of enemies shown before your moves run out.</li>
          <li><strong>Regicide:</strong> checkmate the enemy king. The rest of his army does not matter.</li>
          <li><strong>Wipe out</strong> (practice only): capture every enemy piece.</li>
        </ul>
        <h2>The rules</h2>
        <ul>
          <li>All pieces move exactly as in chess, including the pawn double step and en passant. There is no castling.</li>
          <li>You move first, then the enemy replies. The enemy always plays its strongest defence.</li>
          <li>Each battle has a move limit. Running out of moves, or losing every piece, loses the battle.</li>
          <li>You usually have no king, so you can never be checkmated. Sacrificing a piece is often the key.</li>
          <li>An enemy pawn that reaches your back row becomes a queen.</li>
          <li>If the enemy has no legal move and is not in check, it is a stalemate and you have not won.</li>
        </ul>
        <h2>Stars</h2>
        <p>Win without undo or hints for three stars. One undo or hint gives two stars, more gives one.</p>
        <h2>Controls</h2>
        <p>Tap or click one of your pieces, then a highlighted square. You can also drag pieces. A red ring means the enemy attacks that square. With a keyboard, use the arrow keys and Enter.</p>
        <p><Link className="btn primary" href="/campaign/1/">Play the first battle</Link></p>
      </main>
    </>
  );
}
