import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GameScreen } from '@/components/GameScreen';
import { campaign } from '@/game/levels';

export const dynamicParams = false;
export const generateStaticParams = () => campaign.map(l => ({ level: String(l.number) }));

type P = { params: Promise<{ level: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const l = campaign[Number((await params).level) - 1];
  return l ? { title: `Battle ${l.number}: ${l.name}`, description: `${l.white.length} against ${l.black.length}. ${l.difficulty} chess battle.` } : {};
}

export default async function Page({ params }: P) {
  const n = Number((await params).level), level = campaign[n - 1];
  if (!level) notFound();
  return <GameScreen level={level} title={`Battle ${n} of 100`} backHref="/campaign/" backLabel="Back to campaign" nextHref={n < 100 ? `/campaign/${n + 1}/` : null} />;
}
