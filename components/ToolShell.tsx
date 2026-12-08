import Link from 'next/link';

// Shared top section for every tool page: breadcrumb (optional), badge, title, description.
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
      {crumbs && (
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {section && (<><span aria-hidden="true">/</span><Link href={section.href}>{section.label}</Link></>)}
        </nav>
      )}
      <header className="tool-head">
        <p className="badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" />
          </svg>
          Small files never leave your browser
        </p>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
      </header>
    </>
  );
}
