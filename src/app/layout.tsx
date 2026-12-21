import type { Metadata, Viewport } from 'next';
import { Hind, Rozha_One } from 'next/font/google';
import { siteUrl } from '@/site';
import './globals.css';

const display = Rozha_One({ weight: '400', subsets: ['latin'], variable: '--font-display' });
const body = Hind({ weight: ['400', '600'], subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Chess War: outnumbered chess battles', template: '%s · Chess War' },
  description: 'Two queens against sixteen rooks. Real chess moves, impossible-looking battles, and one way to win. 100 battles, a daily battle and 100 practice puzzles.',
  applicationName: 'Chess War',
  openGraph: { title: 'Chess War', description: 'Real chess moves. Impossible odds. 100 war battles.', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#5c1414', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
