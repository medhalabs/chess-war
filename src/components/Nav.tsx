import Link from 'next/link';

export function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/" className="brand">Chess War</Link>
      <div className="nav-links">
        <Link href="/campaign/">Campaign</Link>
        <Link href="/daily/">Daily</Link>
        <Link href="/practice/">Practice</Link>
        <Link href="/how-to-play/">How to play</Link>
        <Link href="/settings/" aria-label="Settings">Settings</Link>
      </div>
    </nav>
  );
}
