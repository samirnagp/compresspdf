'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TOOL_PATHS = ['/compress-pdf-to', '/image-to-jpeg', '/convert-image-to-jpeg', '/merge-jpeg', '/compress-to-custom-size'];

export default function SiteNav() {
  const path = usePathname() || '/';
  const onTools = path === '/' || TOOL_PATHS.some((p) => path.startsWith(p));
  const onGuides = path.startsWith('/guides');
  return (
    <nav className="site-menu" aria-label="Main">
      <Link href="/" aria-current={onTools ? 'page' : undefined}>Tools</Link>
      <Link href="/guides" aria-current={onGuides ? 'page' : undefined}>Guides</Link>
      <Link href="/#faq">FAQ</Link>
    </nav>
  );
}
