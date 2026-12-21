import type { Metadata } from 'next';
import { DailyBattle } from '@/components/DailyBattle';

export const metadata: Metadata = { title: 'Daily battle', description: 'One new outnumbered chess battle every day.' };

export default function DailyPage() {
  return <DailyBattle />;
}
