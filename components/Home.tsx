'use client';
import { useState } from 'react';
import Link from 'next/link';
import Tool from './Tool';
import MergeTool from './MergeTool';
import type { Kind } from '@/lib/tools';

type Tab = { id: string; label: string; desc: string; kind?: Kind | 'any'; sizing?: 'preset' | 'custom' | 'none' };

// Main tabs. The last one, "more", lists everything in MORE_TOOLS below.
const TABS: Tab[] = [
  { id: 'pdf', label: 'Compress PDF', desc: 'Pick a standard size for your PDF.', kind: 'pdf', sizing: 'preset' },
  { id: 'image', label: 'JPEG by size', desc: 'Turn any image into a JPEG at a standard size.', kind: 'image', sizing: 'preset' },
  { id: 'merge', label: 'Merge JPEG', desc: 'Combine several images into one PDF or one JPEG.' },
  { id: 'more', label: 'More tools', desc: 'Other tools. Pick one to open it.' },
];

// To add a new tool later, add one entry here. It shows up under "More tools".
const MORE_TOOLS: { href: string; title: string; desc: string }[] = [
  { href: '/compress-to-custom-size', title: 'Custom size', desc: 'Type any size from 5 KB to 5 MB. Works for PDFs and images.' },
  { href: '/convert-image-to-jpeg', title: 'Convert to JPEG', desc: 'Convert any image to JPEG with no size limit.' },
];

export default function Home() {
  const [id, setId] = useState('pdf');
  const tab = TABS.find((t) => t.id === id) ?? TABS[0];
  return (
    <div className="tool-card">
      <div className="tabs" role="tablist" aria-label="Choose a tool">
        {TABS.map((t) => (
          <button key={t.id} role="tab" className="tab" aria-selected={id === t.id} onClick={() => setId(t.id)}>{t.label}</button>
        ))}
      </div>
      <p className="tab-desc">{tab.desc}</p>
      {tab.id === 'merge' ? (
        <MergeTool key={tab.id} />
      ) : tab.id === 'more' ? (
        <ul className="tool-more">
          {MORE_TOOLS.map((m) => (
            <li key={m.href}>
              <Link href={m.href} className="more-card">
                <span><strong>{m.title}</strong><span className="more-desc">{m.desc}</span></span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Tool key={tab.id} kind={tab.kind ?? 'pdf'} sizing={tab.sizing ?? 'preset'} size={100} />
      )}
    </div>
  );
}
