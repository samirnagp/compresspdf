import type { Metadata } from 'next';
import Link from 'next/link';
import Tool from '@/components/Tool';
import AdSlot from '@/components/AdSlot';
import ToolShell from '@/components/ToolShell';
import ToolGuidePanel from '@/components/ToolGuidePanel';
import { convertGuide } from '@/lib/toolGuides';

export const metadata: Metadata = {
  title: 'Convert Any Image to JPEG',
  description: 'Convert PNG, WebP, GIF, BMP and other images to JPEG online. Free, no account, and small files never leave your browser.',
  alternates: { canonical: '/convert-image-to-jpeg' },
};

export default function Page() {
  return (
    <>
      <ToolShell
        title="Convert any image to JPEG"
        description="Turn PNG, WebP, GIF, BMP and more into a JPEG. No size limit to set."
        section={{ label: 'Image', href: '/image-to-jpeg-100kb' }}
      />
      <Tool kind="image" size={100} sizing="none" />
      <AdSlot />
      <ToolGuidePanel guide={convertGuide} />
      <section className="more">
        <h2>Need a specific file size?</h2>
        <ul className="links">
          <li><Link href="/image-to-jpeg-50kb">JPEG under 50 KB</Link></li>
          <li><Link href="/image-to-jpeg-100kb">JPEG under 100 KB</Link></li>
          <li><Link href="/compress-to-custom-size">Custom size</Link></li>
        </ul>
      </section>
    </>
  );
}
