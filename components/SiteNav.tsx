'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

// Tools shown in the menu, in groups. To add a tool later, add one line to a group here.
const GROUPS = [
  {
    label: 'Compress and convert',
    tools: [
      { href: '/compress-pdf-to-100kb', title: 'Compress PDF', desc: 'To 10, 50, 100 or 200 KB' },
      { href: '/image-to-jpeg-100kb', title: 'Image to JPEG', desc: 'Any image under a size limit' },
      { href: '/merge-jpeg', title: 'Merge JPEG', desc: 'Several images into one PDF or JPEG' },
      { href: '/compress-to-custom-size', title: 'Custom size', desc: 'Any size from 5 KB to 5 MB' },
      { href: '/convert-image-to-jpeg', title: 'Convert to JPEG', desc: 'Convert any image, no size limit' },
    ],
  },
  {
    label: 'Exam photo and signature',
    tools: [
      { href: '/exam-photo-resizer', title: 'Photo and signature resizer', desc: 'Exact pixels and KB for exam forms' },
      { href: '/photo-200x230-pixels-under-50kb', title: 'Photo 200 × 230 px', desc: 'Under 50 KB' },
      { href: '/photo-100x120-pixels-under-50kb', title: 'Photo 100 × 120 px', desc: 'Under 50 KB' },
      { href: '/photo-35x45mm-413x531-pixels', title: 'Photo 35 × 45 mm', desc: '413 × 531 pixels' },
      { href: '/signature-140x60-pixels-under-20kb', title: 'Signature 140 × 60 px', desc: 'Under 20 KB' },
      { href: '/signature-200x80-pixels-under-30kb', title: 'Signature 200 × 80 px', desc: 'Under 30 KB' },
    ],
  },
];

const TOOL_PATHS = ['/compress-pdf-to', '/image-to-jpeg', '/convert-image-to-jpeg', '/merge-jpeg', '/compress-to-custom-size', '/exam-photo-resizer', '/photo-', '/signature-'];

type Panel = 'tools' | 'menu' | null;

export default function SiteNav() {
  const path = usePathname() || '/';
  const [panel, setPanel] = useState<Panel>(null);
  const ref = useRef<HTMLDivElement | null>(null);
  const onTools = path === '/' || TOOL_PATHS.some((p) => path.startsWith(p));
  const onGuides = path.startsWith('/guides');

  // Close the panel when the page changes, on Escape, or when the visitor taps elsewhere.
  useEffect(() => { setPanel(null); }, [path]);
  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setPanel(null); };
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setPanel(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, [panel]);

  const close = () => setPanel(null);

  return (
    <div className="site-nav-wrap" ref={ref}>
      <nav className="site-menu" aria-label="Main">
        <button
          type="button"
          className="menu-tools"
          aria-expanded={panel === 'tools'}
          aria-controls="nav-panel"
          aria-current={onTools ? 'page' : undefined}
          onClick={() => setPanel((p) => (p === 'tools' ? null : 'tools'))}
        >
          Tools
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
        <Link href="/guides" aria-current={onGuides ? 'page' : undefined}>Guides</Link>
        <Link href="/#faq">FAQ</Link>
      </nav>

      <Link href="/#tool" className="header-cta">Compress a file</Link>

      <button
        type="button"
        className="menu-burger"
        aria-label={panel === 'menu' ? 'Close menu' : 'Open menu'}
        aria-expanded={panel === 'menu'}
        aria-controls="nav-panel"
        onClick={() => setPanel((p) => (p === 'menu' ? null : 'menu'))}
      >
        {panel === 'menu' ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        )}
      </button>

      {panel && (
        <div id="nav-panel" className="tools-panel">
          <div className="wrap">
            {GROUPS.map((g) => (
              <div key={g.label}>
                <p className="panel-group">{g.label}</p>
                <ul>
                  {g.tools.map((t) => (
                    <li key={t.href}>
                      <Link href={t.href} onClick={close}>
                        <strong>{t.title}</strong>
                        <span>{t.desc}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {panel === 'menu' && (
              <div className="panel-extra">
                <Link href="/guides" onClick={close}>Guides</Link>
                <Link href="/#faq" onClick={close}>FAQ</Link>
                <Link href="/about" onClick={close}>About</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
