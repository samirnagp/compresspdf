import Link from 'next/link';
import ExamPhotoTool from '@/components/ExamPhotoTool';
import AdSlot from '@/components/AdSlot';
import ToolShell from '@/components/ToolShell';
import ToolGuidePanel from '@/components/ToolGuidePanel';
import { examGuide, examSizes, type ExamSize } from '@/lib/examSizes';

export default function ExamSizePage({ exam }: { exam: ExamSize }) {
  const same = examSizes.filter((e) => e.kind === exam.kind && e.slug !== exam.slug);
  const other = examSizes.filter((e) => e.kind !== exam.kind);
  return (
    <>
      <ToolShell
        title={exam.title}
        description={exam.description}
        section={{ label: 'Photo and signature', href: '/exam-photo-resizer' }}
      />
      <ExamPhotoTool initialPresetId={exam.presetId} />
      <AdSlot />
      <ToolGuidePanel guide={examGuide(exam)} />
      <section className="more">
        <h2>{exam.kind === 'photo' ? 'Other photo sizes' : 'Other signature sizes'}</h2>
        <ul className="links">
          {same.map((e) => <li key={e.slug}><Link href={`/${e.slug}`}>{e.short}</Link></li>)}
          <li><Link href="/exam-photo-resizer">Custom size</Link></li>
        </ul>
        <h2>{exam.kind === 'photo' ? 'Need a signature too?' : 'Need a photo too?'}</h2>
        <ul className="links">
          {other.map((e) => <li key={e.slug}><Link href={`/${e.slug}`}>{e.short}</Link></li>)}
        </ul>
      </section>
    </>
  );
}
