import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL, OPERATOR_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact EasyPDF',
  description: 'Contact the EasyPDF team about a tool problem, file-size result, privacy question or correction to a guide.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      <h1>Contact EasyPDF</h1>
      <p className="lead">Send a question, report a problem or suggest an improvement. EasyPDF is operated by {OPERATOR_NAME} in New Delhi, India.</p>

      <h2>Get in touch</h2>
      <p>Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We read messages about tool errors, confusing instructions, accessibility, privacy and corrections to our guides.</p>
      <p>To help us investigate a tool problem, include:</p>
      <ul>
        <li>The tool page you used and the file type.</li>
        <li>The original file size and the target size or dimensions you selected.</li>
        <li>The browser and device you used.</li>
        <li>The exact error message, or what happened instead of the expected result.</li>
      </ul>

      <h2>Protect your documents</h2>
      <p>Please do not email PDFs, photographs, signatures, identity documents or other files containing personal information. Describe the problem instead. If we need more information, we will ask for details that do not expose private document contents.</p>

      <h2>Privacy and account questions</h2>
      <p>EasyPDF does not require an account. For questions about information handled by the site or to make a privacy request, email the address above with “Privacy request” in the subject. Read the <Link href="/privacy">Privacy Policy</Link> for details about browser processing, optional uploads and advertising cookies.</p>

      <h2>Corrections and suggestions</h2>
      <p>If a guide contains an outdated instruction or a tool does not match the requirements described on its page, tell us which page and what should be checked. For application photo and document requirements, include a link to the official notification where possible. Requirements can change, so the official form or notification remains the final reference.</p>

      <p>For general help, you may also want to read our <Link href="/guides">practical file-preparation guides</Link> or visit the <Link href="/about">About EasyPDF</Link> page.</p>
    </>
  );
}
