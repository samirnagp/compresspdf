import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Tool from '@/components/Tool';
import AdSlot from '@/components/AdSlot';
import ToolShell from '@/components/ToolShell';
import ToolGuidePanel from '@/components/ToolGuidePanel';
import { getPage, pages } from '@/lib/tools';
import { getGuide } from '@/lib/toolGuides';
import ExamSizePage from '@/components/ExamSizePage';
import { examSizes, getExamSize } from '@/lib/examSizes';

export const dynamicParams = false;
export const generateStaticParams = () => [...pages, ...examSizes].map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const exam = getExamSize(params.slug);
  if (exam) return { title: exam.title, description: exam.description, alternates: { canonical: `/${exam.slug}` } };
  const page = getPage(params.slug);
  return page ? { title: page.title, description: page.description, alternates: { canonical: `/${page.slug}` } } : {};
}

export default function ToolPage({ params }: { params: { slug: string } }) {
  const exam = getExamSize(params.slug);
  if (exam) return <ExamSizePage exam={exam} />;
  const page = getPage(params.slug);
  if (!page) notFound();
  const related = pages.filter((p) => p.kind === page.kind && p.slug !== page.slug);
  const isPdf = page.kind === 'pdf';
  const other = isPdf
    ? { href: `/image-to-jpeg-${page.size}kb`, label: `Image to JPEG under ${page.size} KB` }
    : { href: `/compress-pdf-to-${page.size}kb`, label: `Compress PDF to ${page.size} KB` };

  return (
    <>
      <ToolShell
        title={page.title}
        description={page.description}
        section={{ label: isPdf ? 'PDF' : 'Image', href: isPdf ? '/compress-pdf-to-100kb' : '/image-to-jpeg-100kb' }}
      />
      <Tool kind={page.kind} size={page.size} />
      <AdSlot />
      <ToolGuidePanel guide={getGuide(page.kind, page.size)} />
      <section className="more">
        <h2>Other sizes</h2>
        <ul className="links">
          {related.map((p) => <li key={p.slug}><Link href={`/${p.slug}`}>{p.size} KB</Link></li>)}
        </ul>
        <h2>Need the other tool?</h2>
        <ul className="links">
          <li><Link href={other.href}>{other.label}</Link></li>
        </ul>
      </section>
    </>
  );
}
