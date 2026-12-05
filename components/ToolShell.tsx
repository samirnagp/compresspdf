import Link from 'next/link';

// Shared top section for every tool page: breadcrumb, title, description, trust points.
export default function ToolShell({
  title, description, section, crumbs = true,
}: {
  title: string;
  description: string;
  section?: { label: string; href: string };
  crumbs?: boolean;
}) {
  return (
    <>
      {crumbs && <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {section && (<><span aria-hidden="true">/</span><Link href={section.href}>{section.label}</Link></>)}
      </nav>}
      <header className="tool-head">
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        <ul className="trust">
          <li>Free, no account</li>
          <li>Small files stay in your browser</li>
          <li>Takes under a minute</li>
        </ul>
      </header>
    </>
  );
}
