import { faq, howTo, homeFaq, tips, type QA } from '@/lib/content';
import type { ReactNode } from 'react';
import type { Kind } from '@/lib/tools';

export function Faq({ title, items, id }: { title: string; items: QA[]; id?: string }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {items.map((it) => (
        <details key={it.q}><summary>{it.q}</summary><p>{it.a}</p></details>
      ))}
    </section>
  );
}

export function ToolGuide({ kind, size }: { kind: Kind; size: number }) {
  const h = howTo(kind, size);
  const t = tips(kind, size);
  const f = faq(kind, size);
  return (
    <>
      <section>
        <h2>{h.title}</h2>
        <ol className="steps">{h.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>
      <section>
        <h2>{t.title}</h2>
        <ul className="steps">{t.items.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>
      <Faq title={f.title} items={f.items} />
    </>
  );
}

const HOW: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: 'Pick your file and limit',
    body: 'Choose a PDF or an image and pick the size your form allows.',
    icon: <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />,
  },
  {
    title: 'EasyPDF compresses it',
    body: 'Small files are processed in your browser, so nothing is uploaded.',
    icon: <><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" /></>,
  },
  {
    title: 'Download and check it',
    body: 'Download the result and check it before you submit.',
    icon: <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />,
  },
];

export function HomeGuide() {
  return (
    <>
      <section id="how">
        <h2>How it works</h2>
        <ol className="how-list">
          {HOW.map((s) => (
            <li key={s.title} className="how-card">
              <span className="how-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
              </span>
              <span><strong>{s.title}</strong><span className="how-body">{s.body}</span></span>
            </li>
          ))}
        </ol>
      </section>
      <Faq id="faq" title="Frequently asked questions" items={homeFaq} />
    </>
  );
}
