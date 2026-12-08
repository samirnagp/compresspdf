'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

const svg = (children: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const items = [
  {
    href: '/compress-pdf-to-100kb',
    label: 'Compress PDF',
    match: (p: string) => p.startsWith('/compress-pdf-to'),
    icon: svg(<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 14h6" /></>),
  },
  {
    href: '/image-to-jpeg-100kb',
    label: 'Image to JPEG',
    match: (p: string) => p.startsWith('/image-to-jpeg') || p.startsWith('/convert-image-to-jpeg'),
    icon: svg(<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.5" /><path d="M21 16l-5-5-8 8" /></>),
  },
  {
    href: '/merge-jpeg',
    label: 'Merge JPEG',
    match: (p: string) => p.startsWith('/merge-jpeg'),
    icon: svg(<><rect x="3" y="3" width="11" height="11" rx="2" /><rect x="10" y="10" width="11" height="11" rx="2" /></>),
  },
  {
    href: '/guides',
    label: 'Guides',
    match: (p: string) => p.startsWith('/guides'),
    icon: svg(<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z" />),
  },
];

export default function SiteNav() {
  const path = usePathname() || '/';
  return (
    <nav className="site-nav" aria-label="Main">
      {items.map((it) => (
        <Link key={it.href} href={it.href} aria-current={it.match(path) ? 'page' : undefined}>
          {it.icon}
          <span>{it.label}</span>
        </Link>
      ))}
    </nav>
  );
}
