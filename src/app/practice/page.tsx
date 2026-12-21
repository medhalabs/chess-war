import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { LevelMap } from '@/components/LevelMap';
import { practice, practiceChapters } from '@/game/levels';

export const metadata: Metadata = { title: 'Practice', description: '100 smaller chess puzzles that train each piece, from one rook to checkmate with guarded kings.' };

export default function PracticePage() {
  return (
    <>
      <Nav />
      <main className="page">
        <h1>Practice</h1>
        <p className="lede">100 smaller puzzles that train each piece. Every level is open.</p>
        <LevelMap levels={practice} chapters={practiceChapters} mode="practice" base="/practice/" />
      </main>
    </>
  );
}
