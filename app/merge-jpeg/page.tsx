import type { Metadata } from 'next';
import Link from 'next/link';
import MergeTool from '@/components/MergeTool';
import AdSlot from '@/components/AdSlot';
import ToolShell from '@/components/ToolShell';
import ToolGuidePanel from '@/components/ToolGuidePanel';
import { mergeGuide } from '@/lib/toolGuides';

export const metadata: Metadata = {
  title: 'Merge JPEG Images into One PDF or JPEG',
  description: 'Combine several JPEG images into one PDF or one long JPEG online. Free, no account, and your images never leave your browser.',
  alternates: { canonical: '/merge-jpeg' },
};

export default function Page() {
  return (
    <>
      <ToolShell
        title="Merge JPEG images into one PDF or JPEG"
        description="Put several images in order, then save them as one PDF or one JPEG."
        section={{ label: 'Merge', href: '/merge-jpeg' }}
      />
      <MergeTool />
      <AdSlot />
      <ToolGuidePanel guide={mergeGuide} />
      <section className="more">
        <h2>Need a size limit on the result?</h2>
        <ul className="links">
          <li><Link href="/guides/merge-jpeg-images-into-one-pdf">Guide: how to merge JPEG images</Link></li>
          <li><Link href="/compress-to-custom-size">Custom size</Link></li>
          <li><Link href="/compress-pdf-to-100kb">PDF 100 KB</Link></li>
          <li><Link href="/image-to-jpeg-100kb">JPEG 100 KB</Link></li>
        </ul>
      </section>
    </>
  );
}
