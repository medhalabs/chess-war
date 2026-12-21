import Link from 'next/link';
import { Nav } from '@/components/Nav';
import { Demo } from '@/components/Demo';
import { Continue } from '@/components/Continue';

export default function Home() {
  return (
    <>
      <Nav />
      <main className="home">
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Real chess moves. Impossible odds.</p>
            <h1>Three queens.<br />Sixteen rooks.<br /><span>Your move.</span></h1>
            <p className="lede">Every battle throws a tiny squad against a whole army. It looks hopeless, but there is always a way to win. Find it before your moves run out.</p>
            <div className="row">
              <Continue />
              <Link className="btn big" href="/daily/">Daily battle</Link>
            </div>
          </div>
          <Demo />
        </section>
        <section className="modes" aria-label="Game modes">
          <Link href="/campaign/" className="mode"><strong>Campaign</strong><span>100 battles in 20 chapters, from 2 rooks against 16 pawns to the final war.</span></Link>
          <Link href="/daily/" className="mode"><strong>Daily battle</strong><span>One new battle every day. Same for everyone, so compare with your friends.</span></Link>
          <Link href="/practice/" className="mode"><strong>Practice</strong><span>100 smaller puzzles that train each piece. All open from the start.</span></Link>
        </section>
        <footer className="foot"><Link href="/how-to-play/">How to play</Link><Link href="/privacy/">Privacy</Link></footer>
      </main>
    </>
  );
}
