import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = { title: 'Privacy' };

export default function Privacy() {
  return (
    <>
      <Nav />
      <main className="page narrow prose">
        <h1>Privacy</h1>
        <p>Chess War has no accounts. Your stars, daily results and settings are stored only in your own browser, using local storage. They are not sent anywhere.</p>
        <p>The game does not use cookies, analytics or advertising at the moment. This page will be updated before any of those are added.</p>
        <p>To delete your data, use Reset progress in Settings, or clear this site’s data in your browser.</p>
      </main>
    </>
  );
}
