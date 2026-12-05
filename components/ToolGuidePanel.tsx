import Link from 'next/link';
import type { GuideContent } from '@/lib/toolGuides';

export default function ToolGuidePanel({ guide: g }: { guide: GuideContent }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: g.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section className="guide" aria-labelledby="guide-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <h2 id="guide-title">{g.heading}</h2>
      <p className="guide-intro">{g.intro}</p>
      {g.note && <p className="guide-note"><strong>Note:</strong> {g.note}</p>}
      <nav className="jump" aria-label="In this guide">
        <a href="#guide-steps">Steps</a>
        <a href="#guide-tips">Tips</a>
        <a href="#guide-mistakes">Mistakes to avoid</a>
        <a href="#guide-faq">Questions</a>
      </nav>

      <h3 id="guide-steps">Steps</h3>
      <ol className="step-list">
        {g.steps.map((s) => (
          <li key={s.title}>
            <strong>{s.title}</strong>
            <span>{s.body}</span>
          </li>
        ))}
      </ol>

      <div className="two-col">
        <div id="guide-tips">
          <h3>Tips for the best result</h3>
          <ul>{g.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div id="guide-mistakes">
          <h3>Mistakes to avoid</h3>
          <ul>{g.mistakes.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>

      <h3 id="guide-faq">Questions</h3>
      {g.faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}

      <p className="guide-more">
        Want the longer version? Read the <Link href="/guides">full guides</Link>.
      </p>
    </section>
  );
}
