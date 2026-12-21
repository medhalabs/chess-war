import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GameScreen } from '@/components/GameScreen';
import { practice } from '@/game/levels';

export const dynamicParams = false;
export const generateStaticParams = () => practice.map(l => ({ level: String(l.number) }));

type P = { params: Promise<{ level: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const l = practice[Number((await params).level) - 1];
  return l ? { title: `Practice ${l.number}: ${l.name}`, description: `${l.white.length} against ${l.black.length}. ${l.difficulty} chess battle.` } : {};
}

export default async function Page({ params }: P) {
  const n = Number((await params).level), level = practice[n - 1];
  if (!level) notFound();
  return <GameScreen level={level} title={`Practice ${n} of 100`} backHref="/practice/" backLabel="Back to practice" nextHref={n < 100 ? `/practice/${n + 1}/` : null} />;
}
