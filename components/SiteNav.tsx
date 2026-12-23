'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

// All tools shown in the Tools menu. To add a tool later, add one line here.
const TOOLS = [
  { href: '/compress-pdf-to-100kb', title: 'Compress PDF', desc: 'To 10, 50, 100 or 200 KB' },
  { href: '/image-to-jpeg-100kb', title: 'Image to JPEG', desc: 'Any image under a size limit' },
  { href: '/exam-photo-resizer', title: 'Photo and signature', desc: 'Exact pixels and KB for exam forms' },
  { href: '/merge-jpeg', title: 'Merge JPEG', desc: 'Several images into one PDF or JPEG' },
  { href: '/compress-to-custom-size', title: 'Custom size', desc: 'Any size from 5 KB to 5 MB' },
  { href: '/convert-image-to-jpeg', title: 'Convert to JPEG', desc: 'Convert any image, no size limit' },
];

const TOOL_PATHS = ['/compress-pdf-to', '/image-to-jpeg', '/convert-image-to-jpeg', '/merge-jpeg', '/exam-photo-resizer', '/compress-to-custom-size'];

export default function SiteNav() {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement | null>(null);
  const onTools = path === '/' || TOOL_PATHS.some((p) => path.startsWith(p));
  const onGuides = path.startsWith('/guides');

  // Close the menu when the page changes, when Escape is pressed, or when the visitor taps elsewhere.
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, [open]);

  return (
    <nav className="site-menu" aria-label="Main" ref={ref}>
      <button
        type="button"
        className="menu-tools"
        aria-expanded={open}
        aria-controls="tools-panel"
        aria-current={onTools ? 'page' : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        Tools
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <Link href="/guides" aria-current={onGuides ? 'page' : undefined}>Guides</Link>
      <Link href="/#faq">FAQ</Link>
      {open && (
        <div id="tools-panel" className="tools-panel">
          <div className="wrap">
            <ul>
              {TOOLS.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} onClick={() => setOpen(false)}>
                    <strong>{t.title}</strong>
                    <span>{t.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
}
