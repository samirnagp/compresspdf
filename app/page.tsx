import Link from 'next/link';
import Home from '@/components/Home';
import AdSlot from '@/components/AdSlot';
import ToolShell from '@/components/ToolShell';
import { HomeGuide } from '@/components/Guide';
import { pages } from '@/lib/tools';
import { guides } from '@/lib/guides';

export default function Page() {
  const group = (kind: 'pdf' | 'image') => pages.filter((p) => p.kind === kind);
  return (
    <>
      <ToolShell
        crumbs={false}
        title="Get your file under the size limit"
        description="Compress a PDF, or turn any image into a JPEG, at 10, 50, 100 or 200 KB."
      />
      <Home />
      <AdSlot />
      <div className="home-more">
        <HomeGuide />
      </div>
      <h2>Need an exact size?</h2>
      <div className="size-groups">
        <div><h3>Compress PDF</h3><ul className="links">{group('pdf').map((p) => <li key={p.slug}><Link href={`/${p.slug}`}>{p.size} KB</Link></li>)}</ul></div>
        <div><h3>Image to JPEG</h3><ul className="links">{group('image').map((p) => <li key={p.slug}><Link href={`/${p.slug}`}>{p.size} KB</Link></li>)}</ul></div>
        <div><h3>More tools</h3><ul className="links"><li><Link href="/exam-photo-resizer">Photo and signature</Link></li><li><Link href="/merge-jpeg">Merge JPEG</Link></li><li><Link href="/compress-to-custom-size">Custom size</Link></li><li><Link href="/convert-image-to-jpeg">Convert to JPEG</Link></li></ul></div>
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
