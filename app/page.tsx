import Link from 'next/link';
import Home from '@/components/Home';
import AdSlot from '@/components/AdSlot';
import { HomeGuide } from '@/components/Guide';
import { pages } from '@/lib/tools';
import { guides } from '@/lib/guides';

export default function Page() {
  const group = (kind: 'pdf' | 'image') => pages.filter((p) => p.kind === kind);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></svg>
            Small files never leave your browser
          </p>
          <h1>Get your file under <span className="accent">the size limit</span></h1>
          <p className="lead">Compress a PDF, or turn any image into a JPEG, at 10, 50, 100 or 200 KB.</p>
          <ul className="hero-points">
            <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>Processed in your browser, up to 5 MB</li>
            <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>Instant results, no account needed</li>
            <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>Nothing is stored on our server</li>
          </ul>
        </div>
        <div className="hero-tool" id="tool">
          <Home />
        </div>
      </section>
      <AdSlot />
      <div className="home-more">
        <HomeGuide />
      </div>
      <h2>Need an exact size?</h2>
      <div className="size-groups">
        <div><h3>Compress PDF</h3><ul className="links">{group('pdf').map((p) => <li key={p.slug}><Link href={`/${p.slug}`}>{p.size} KB</Link></li>)}</ul></div>
        <div><h3>Image to JPEG</h3><ul className="links">{group('image').map((p) => <li key={p.slug}><Link href={`/${p.slug}`}>{p.size} KB</Link></li>)}</ul></div>
        <div><h3>More tools</h3><ul className="links"><li><Link href="/merge-jpeg">Merge JPEG</Link></li><li><Link href="/compress-to-custom-size">Custom size</Link></li><li><Link href="/convert-image-to-jpeg">Convert to JPEG</Link></li></ul></div>
      </div>
      <h2>Guides</h2>
      <div className="cards">
        {guides.slice(0, 4).map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="card"><strong>{g.title}</strong><span>{g.description}</span></Link>
        ))}
      </div>
      <p><Link href="/guides">See all guides →</Link></p>
    </>
  );
}
