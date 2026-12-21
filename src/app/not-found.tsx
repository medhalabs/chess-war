import Link from 'next/link';

export default function NotFound() {
  return <main className="page narrow"><h1>Lost on the battlefield</h1><p>This page does not exist.</p><Link className="btn primary" href="/">Back to home</Link></main>;
}
