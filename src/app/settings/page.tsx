import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { SettingsForm } from '@/components/SettingsForm';

export const metadata: Metadata = { title: 'Settings' };

export default function SettingsPage() {
  return (
    <>
      <Nav />
      <main className="page narrow"><h1>Settings</h1><SettingsForm /></main>
    </>
  );
}
