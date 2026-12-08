import Link from 'next/link';
import { Crest, ShapeBand } from '@/components/brand';

// Same layout as the qualifying round's front page: one screen, no scrolling.
const CARDS = [
  { href: '/screen', title: 'Big screens', body: 'Draw, bracket, next match and results for the projector.', cta: 'Open screens' },
  { href: '/admin', title: 'Admin', body: 'Import the qualifying results, run the draw, enter scores, export.', cta: 'Admin login' },
  { href: '/print', title: 'Printable results', body: 'Forms F1–F3 for printing or saving as PDF.', cta: 'Open forms' },
];

export default function Home() {
  return (
    <div className="home">
      <ShapeBand size={48} />
      <main className="home-main">
        <div className="home-head">
          <Crest size={88} />
          <h1 className="home-title">
            <span className="wm-a" style={{ display: 'block' }}>Samaggi</span>
            <span style={{ display: 'block' }}>University Challenge</span>
            <span className="home-sub">Results Portal</span>
          </h1>
        </div>
        <p className="home-lead muted">The draw, the bracket and every result of the knockout rounds, on the big screen and on paper.</p>
        <div className="home-cards">
          {CARDS.map((c) => (
            <Link key={c.href} href={c.href} className="home-card">
              <b>{c.title}<span aria-hidden className="home-arrow">→</span></b>
              <span className="muted">{c.body}</span>
              <span className="home-cta">{c.cta} →</span>
            </Link>
          ))}
        </div>
      </main>
      <ShapeBand size={48} start={8} />
    </div>
  );
}
