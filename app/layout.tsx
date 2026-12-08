import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import PrivacySettings from '@/components/PrivacySettings';
import SiteNav from '@/components/SiteNav';
import { ADSENSE_CLIENT } from '@/lib/site';
import './globals.css';

const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.easypdf.website'),
  title: { default: 'EasyPDF: Compress PDF & Convert Images to JPEG', template: '%s | EasyPDF' },
  description: 'Compress PDFs and convert PNG, WebP or BMP images to JPEG under 10KB, 50KB, 100KB or 200KB.',
  openGraph: { images: ['/og.png'], siteName: 'EasyPDF', type: 'website' },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
  ...(ADSENSE_CLIENT ? { other: { 'google-adsense-account': ADSENSE_CLIENT } } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        {ADSENSE_CLIENT && (
          <Script async strategy="afterInteractive" crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} />
        )}
        <header className="site-bar">
          <div className="wrap site-header">
            <Link className="brand" href="/" aria-label="EasyPDF home">
              <Image src="/glyph.png" alt="" width={36} height={36} priority style={{ width: 'auto', height: 36 }} />
              <span>Easy<b>PDF</b></span>
            </Link>
            <SiteNav />
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="wrap site-footer">
          <nav aria-label="Footer">
            <Link href="/guides">Guides</Link><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/contact">Contact</Link><PrivacySettings />
          </nav>
          <p>© {new Date().getFullYear()} EasyPDF. Small files are processed in your browser. Larger ones are uploaded only if you choose, and deleted right after.</p>
        </footer>
      </body>
    </html>
  );
}
