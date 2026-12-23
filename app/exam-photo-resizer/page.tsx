import type { Metadata } from 'next';
import Link from 'next/link';
import ExamPhotoTool from '@/components/ExamPhotoTool';
import AdSlot from '@/components/AdSlot';
import ToolShell from '@/components/ToolShell';
import ToolGuidePanel from '@/components/ToolGuidePanel';
import { examPhotoGuide } from '@/lib/toolGuides';
import { examSizes } from '@/lib/examSizes';

export const metadata: Metadata = {
  title: 'Exam Photo and Signature Resizer (Exact Pixels and KB)',
  description: 'Resize a photo or signature to the exact pixels and KB an exam form asks for, such as 200x230 px under 50 KB. Free, no account, and nothing leaves your browser.',
  alternates: { canonical: '/exam-photo-resizer' },
};

export default function Page() {
  return (
    <>
      <ToolShell
        title="Resize your exam photo and signature"
        description="Set the exact pixels and file size a form asks for, then download a ready-to-upload JPEG."
        section={{ label: 'Photo and signature', href: '/exam-photo-resizer' }}
      />
      <ExamPhotoTool />
      <AdSlot />
      <ToolGuidePanel guide={examPhotoGuide} />
      <section className="more">
        <h2>Common photo and signature sizes</h2>
        <ul className="links">
          {examSizes.map((e) => <li key={e.slug}><Link href={`/${e.slug}`}>{e.short}</Link></li>)}
        </ul>
        <h2>Other tools for form uploads</h2>
        <ul className="links">
          <li><Link href="/compress-pdf-to-100kb">PDF 100 KB</Link></li>
          <li><Link href="/image-to-jpeg-50kb">JPEG 50 KB</Link></li>
          <li><Link href="/merge-jpeg">Merge JPEG</Link></li>
          <li><Link href="/compress-to-custom-size">Custom size</Link></li>
        </ul>
      </section>
    </>
  );
}
