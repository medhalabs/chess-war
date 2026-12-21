import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { LevelMap } from '@/components/LevelMap';
import { campaign, campaignChapters } from '@/game/levels';

export const metadata: Metadata = { title: 'Campaign', description: '100 outnumbered chess battles in 20 chapters, from 2 rooks against 16 pawns to 3 queens against 16 rooks.' };

export default function CampaignPage() {
  return (
    <>
      <Nav />
      <main className="page">
        <h1>Campaign</h1>
        <p className="lede">100 battles. You are always outnumbered. Every battle can be won.</p>
        <LevelMap levels={campaign} chapters={campaignChapters} mode="campaign" base="/campaign/" />
      </main>
    </>
  );
}
