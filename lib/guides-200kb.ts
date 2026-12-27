import type { Guide } from './guides';

// Long-form guide for the most searched size on the site: PDF to 200 KB.
export const compress200Article: Guide = {
  slug: 'compress-pdf-to-200kb',
  group: 'PDF',
  title: 'How to Compress a PDF to 200 KB (Without Making It Unreadable)',
  description: 'A practical guide to getting a PDF under 200 KB: how to work out your size budget per page, the scan settings that matter, and what to do if it is still too big.',
  updated: 'December 27, 2026',
  intro: 'A limit of 200 KB is one of the most common on job, exam and college portals. It is generous enough for a short document but tight enough that a scan straight from your phone will not fit. This guide explains why, how to plan the size before you compress, and how to check the result so the form accepts it first time.',
  sections: [
    { h: 'What 200 KB really means', p: [
      'A kilobyte is a tiny amount of data. 200 KB is about 0.2 MB, so a typical phone photo of a page, which is often 2 to 5 MB, has to shrink by a factor of 10 to 25.',
      'Portals usually count 1 MB as 1,024 KB, but some count 1,000 KB. If the limit says 200 KB, aim for 180 KB or less so a different way of counting cannot push you over.'] },
    { h: 'Work out your size budget first', p: [
      'The easiest way to avoid wasted attempts is to divide the limit by the number of pages. With 200 KB in total, the budget per page looks like this:'],
      ul: [
        '1 page: about 200 KB for the page, which is comfortable for a clear scan.',
        '2 pages: about 100 KB each, which is fine for text and a signature.',
        '4 pages: about 50 KB each. Text stays readable, but photos and stamps start to look soft.',
        '8 pages or more: about 25 KB each or less. Expect a clear drop in quality, so consider splitting the document or asking whether the form accepts several files.'] },
    { h: 'Why scans are so large', p: [
      'A PDF made from a document you typed is small, because it stores letters and fonts. A PDF made from a scan is a picture of every page, and the size depends on the number of pixels and how much colour each pixel carries.',
      'A full A4 page at 150 dots per inch (dpi) is about 1,240 by 1,754 pixels. At 300 dpi it is four times that many pixels. Doubling the resolution multiplies the file size by roughly four, but it rarely makes small print much easier to read on screen. That is why lowering the resolution is the most effective first step.'] },
    { h: 'Scan or photograph it the right way', ul: [
      'Scan at 150 dpi for normal documents. 200 dpi is enough for fine print. Going above that mostly adds size.',
      'Use grayscale or black and white for plain text pages. Colour stores three channels of data for every pixel instead of one, so it makes files larger. Use colour only where the form needs it, such as a stamp or a coloured photo.',
      'If you use a phone, use a scanner or document mode. It crops the page square, evens out the light and often gives a cleaner, smaller file than a plain photo.',
      'Photograph pages flat, in even daylight, with all four corners in the picture. Shadows and a busy background add detail that costs bytes and adds nothing useful.',
      'Remove blank pages and anything the form does not ask for.'] },
    { h: 'Compress it with EasyPDF', ol: [
      'Open the Compress PDF to 200 KB tool.',
      'Choose your file. PDFs up to 5 MB and 30 pages are processed in your browser and are not uploaded.',
      'Check that 200 KB is selected and press Compress PDF.',
      'Read the size shown in the result. If it is under 200 KB, download it.',
      'Open the downloaded file and check it before you submit.'],
      p: [
        'In the browser version, each page is turned into an image and saved at the highest quality that still fits your limit. That is why the text in the result cannot be selected or searched. Keep your original file for your own records.',
        'If the result is still over the limit, the tool offers Try stronger compression. That option uploads the file, compresses the pictures inside it harder and deletes it right after processing. It usually keeps real text as text, because it works on the images in the PDF instead of turning pages into pictures.'] },
    { h: 'Check the result before you submit', ul: [
      'Zoom in to about 100% and read the smallest text, dates, numbers and any signature. If you cannot read them comfortably, the person reviewing your form probably cannot either.',
      'Scroll through every page. Make sure none is missing, rotated or cut off.',
      'Check the size in your file manager. On a phone, long-press the file and open its details. On a computer, right-click it and open Properties.',
      'Rename the file with simple letters and numbers, in case the portal rejects spaces or symbols.'] },
    { h: 'If it is still over 200 KB', ol: [
      'Rescan at 150 dpi in grayscale, and compress again from the new scan. This beats compressing the same file twice.',
      'Remove pages the form does not need, or split the document into two files if the form allows several uploads.',
      'Merge only the pages you need. If you have the pages as separate photos, the Merge JPEG tool combines them into one PDF in the order you choose, and you can then compress that PDF.',
      'Try Try stronger compression for a file that contains many images.',
      'If nothing fits, contact the portal. Some accept a larger file, a different format, or a link to your document.'] },
    { h: 'Mistakes that waste time', ul: [
      'Compressing a file that was already compressed several times. Each pass loses detail, so always start from the original.',
      'Scanning in colour at 300 dpi and expecting the compressor to fix it. Fix the scan first.',
      'Aiming exactly at the limit. A file of 199.8 KB may still be rejected by a portal that counts differently.',
      'Assuming a smaller file is always better. If the form allows 200 KB, use close to that, because it keeps more detail than 100 KB would.',
      'Skipping the check. A file that uploads but cannot be read can still lead to your application being rejected.'] },
    { h: 'Questions people ask', ul: [
      'Is my PDF uploaded? Not in the browser version. Files up to 5 MB are processed on your device. Larger files are uploaded only if you choose to, and they are deleted right after processing.',
      'Why is the text no longer selectable? To reach a small size, the browser version saves each page as an image. If you need selectable text, keep your original.',
      'Can every PDF reach 200 KB? No. A short document usually can. A long document made of colour photos may not fit without becoming hard to read.',
      'What if my limit is 150 KB or 250 KB? Use the Custom size tool to type any size from 5 KB to 5 MB.'] },
  ],
  links: [
    { label: 'Compress PDF to 200 KB', href: '/compress-pdf-to-200kb' },
    { label: 'Compress to a custom size', href: '/compress-to-custom-size' },
    { label: 'Merge JPEG images into one PDF', href: '/merge-jpeg' },
  ],
};
