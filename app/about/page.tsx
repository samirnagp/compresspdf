import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL, OPERATOR_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About EasyPDF',
  description: 'EasyPDF is a free tool for getting PDFs and images under the size limit of online forms. Learn how it works, how files are handled and who runs it.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <>
      <h1>About EasyPDF</h1>
      <p className="lead">A free tool for getting a PDF or an image under the size limit of an online form, without handing your documents to a stranger.</p>

      <div className="logo-plate">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="EasyPDF and Image Compressor logo" width={380} height={284} />
      </div>

      <h2>Why EasyPDF exists</h2>
      <p>Exam forms, college applications, bank portals and government websites often reject a file because it is too large or in the wrong format. The usual fix is trial and error: scan again, resize, try another website, upload a private document to a tool you know nothing about. EasyPDF was built to make that step quick, and to keep your files on your own device whenever that is possible.</p>

      <h2>What you can do here</h2>
      <ul>
        <li><Link href="/compress-pdf-to-100kb">Compress a PDF</Link> to 10, 50, 100 or 200 KB.</li>
        <li><Link href="/image-to-jpeg-100kb">Turn an image into a JPEG</Link> at the same sizes.</li>
        <li><Link href="/compress-to-custom-size">Use a custom size</Link> from 5 KB to 5 MB, for a PDF or an image.</li>
        <li><Link href="/convert-image-to-jpeg">Convert any image to JPEG</Link> with no size target.</li>
        <li><Link href="/merge-jpeg">Merge several images</Link> into one PDF or one JPEG.</li>
      </ul>

      <h2>How your files are handled</h2>
      <ul>
        <li>Files up to 5 MB are processed in your browser. They never reach our server.</li>
        <li>If a file is larger, or the browser result is still over your target, you can choose to upload it for stronger compression. It is processed and deleted right after.</li>
        <li>There are no accounts, and we do not keep your files.</li>
      </ul>
      <p>The details, including what advertising partners can see, are in the <Link href="/privacy">Privacy Policy</Link>.</p>

      <h2>What EasyPDF cannot do</h2>
      <ul>
        <li>It cannot promise that every file reaches your exact target. A long colour document with photos may not fit a very small limit without becoming hard to read.</li>
        <li>To reach small sizes, the browser version turns each PDF page into an image, so the text in the result cannot be selected. Keep your original if you need it.</li>
        <li>Compression always costs some quality. Open the result and read it before you submit it anywhere.</li>
      </ul>

      <h2>How the guides are written</h2>
      <p>The <Link href="/guides">guides</Link> explain the practical side of file limits: scanner and phone settings, how size relates to dimensions and quality, what to check before you upload, and what to do if a file is still too large. They are general advice. Every form and portal has its own rules, so always follow the instructions of the one you are filling in. EasyPDF is an independent tool and is not connected with any exam body, government agency or form provider.</p>

      <h2>Who runs EasyPDF</h2>
      <p>EasyPDF is a PaprPix product, run by {OPERATOR_NAME}. If you find a bug, spot a mistake in a guide, or have a request, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. If a file will not compress, tell us the file type, its size and the target size you chose. Please do not email files that contain private information.</p>

      <h2>How the site is paid for</h2>
      <p>EasyPDF is free to use. It is supported by advertising through Google AdSense. Advertisers never receive your files. Where the law requires it, you are asked for your consent first, and you can change your choice at any time with the Privacy settings link in the footer. Read our <Link href="/terms">Terms of Service</Link> for the rules of use.</p>
    </>
  );
}
