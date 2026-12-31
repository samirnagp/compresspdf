import type { Kind } from '@/lib/tools';

export type GuideContent = {
  heading: string;
  intro: string;
  note?: string;
  steps: { title: string; body: string }[];
  tips: string[];
  mistakes: string[];
  faqs: { q: string; a: string }[];
  workedExample?: { heading: string; intro: string; rows: { pages: string; budget: string; guidance: string }[]; checklist: string[] };
};

// Size-specific advice. Add or edit entries here; the page picks them up automatically.
const pdfBySize: Record<number, { intro: string; tips: string[] }> = {
  10: {
    intro:
      '10 KB is very small. It works for a single page of plain black-and-white text, such as a declaration or a signed letter. Photos and colour scans will not stay readable at this size.',
    tips: [
      'Keep it to one page. Every extra page makes the file bigger.',
      'Scan in black and white (not colour) at 100 to 150 dpi before compressing.',
      'Remove photos, logos and shaded backgrounds from the original if you can.',
      'If the form allows 50 KB or more, use the larger size. It keeps the text sharper.',
    ],
  },
  50: {
    intro:
      '50 KB suits a one or two page document such as a certificate, ID proof or signed form, as long as it is scanned at a sensible quality.',
    tips: [
      'Scan in grayscale at 150 dpi rather than colour at 300 dpi.',
      'Crop the scan to the paper edge so no space is wasted on the table or background.',
      'Combine pages into one PDF before compressing, not after.',
      'If the text looks soft in the result, try the 100 KB option if the form allows it.',
    ],
  },
  100: {
    intro:
      '100 KB is the most common limit on exam and job portals. It fits a few pages of text or one or two pages with a stamp or photo.',
    tips: [
      'Scan in grayscale unless colour is required, such as a coloured stamp.',
      'Use 150 to 200 dpi. Higher values add size without making text easier to read.',
      'Put all pages in one file if the form asks for a single PDF.',
      'Zoom to 100% on the result and read a few lines to confirm it is clear.',
    ],
  },
  200: {
    intro:
      '200 KB gives the most room. It is a good choice for multi-page documents or pages that mix text with photos, stamps or signatures.',
    tips: [
      'Pick the largest size your form allows. More room means better quality.',
      'Colour pages cost more space than grayscale, so use colour only where it matters.',
      'For long documents, check the last page as well as the first.',
      'If the result is still too large, split the document or remove unneeded pages first.',
    ],
  },
};

const pdfNotes: Record<number, string> = {
10: '10 KB is realistic only for a very short, plain-text PDF. A photo-heavy or multi-page scan may become unreadable; use a larger limit if the form allows it.',
50: '50 KB is tight for one or two pages. Certificates and signed forms may fit after a clean grayscale scan; colour pages and photos need more room.',
100: '100 KB can suit a short text document or a few simple pages. Stamps, signatures and photos need careful checking at full size.',
200: '200 KB provides more room for multi-page or mixed-content documents, but page count and scan quality still matter. Check every page before submitting.',
};
const imageBySize: Record<number, { intro: string; tips: string[] }> = {
  10: {
    intro:
      '10 KB is a very small image, usually used for a signature or a tiny thumbnail. Crop tightly and keep the background plain.',
    tips: [
      'Sign with a dark pen on plain white paper, then crop close to the signature.',
      'Avoid shadows. They add detail the compressor has to keep.',
      'Check the pixel width and height your form asks for and resize first if needed.',
      'If the signature looks rough, use the 50 KB option when the form allows it.',
    ],
  },
  50: {
    intro:
      '50 KB is a common limit for passport-style photos and signatures on application forms.',
    tips: [
      'Take the photo in even daylight in front of a plain light background.',
      'Crop to the size the form asks for before converting, so no space is spent on extra background.',
      'Face the camera straight on and keep the phone steady to avoid blur.',
      'Convert once from the original. Converting an already compressed copy loses more quality.',
    ],
  },
  100: {
    intro:
      '100 KB works well for ID card images, certificates and larger photos that must stay clear.',
    tips: [
      'Photograph documents flat, with all four corners in frame.',
      'Turn off filters and beauty modes. They change the image and can cause rejection.',
      'Use the original file, not a screenshot or a chat-app copy.',
      'Zoom in on the result to check that text on the document is readable.',
    ],
  },
  200: {
    intro:
      '200 KB keeps good detail, so it is a good choice for documents and photos where readability matters most.',
    tips: [
      'Pick the largest size your form allows for the best quality.',
      'Keep the original so you can convert again if the form changes its limit.',
      'Check the file type the form wants. Some accept only .jpg or .jpeg.',
      'If the result is rejected, check the pixel dimensions as well as the file size.',
    ],
  },
};

export function getGuide(kind: Kind, size: number): GuideContent {
  const isPdf = kind === 'pdf';
  const bySize = (isPdf ? pdfBySize : imageBySize)[size];
  const intro = bySize?.intro ?? '';
  const sizeTips = bySize?.tips ?? [];

  if (isPdf) {
    return {
      heading: `How to compress a PDF to ${size} KB`,
      intro,
      note: pdfNotes[size],
      ...(size === 200 ? { workedExample: {
        heading: 'Worked planning example: a four-page application PDF',
        intro: 'A four-page application with typed text, two scanned pages, a stamp and a signature has an average budget of about 50 KB per page under a 200 KB total limit. This is a planning estimate, not a guaranteed result: image-heavy pages may need more space than plain text.',
        rows: [
          { pages: '1 page', budget: 'About 200 KB', guidance: 'A clean scan has the most room. Avoid a full-colour photo unless required.' },
          { pages: '2 pages', budget: 'About 100 KB per page', guidance: 'More manageable for text and signatures. Inspect stamps and small print.' },
          { pages: '4 pages', budget: 'About 50 KB per page', guidance: 'A useful planning target for a short mixed document. Image-heavy pages may use more.' },
          { pages: '8 pages', budget: 'About 25 KB per page', guidance: 'Expect visible quality loss. Check whether the portal accepts separate files.' },
        ],
        checklist: [
          'Remove blank pages and pages the application does not request.',
          'Rescan ordinary text at around 150 dpi in grayscale; keep colour only where required.',
          'Compress once from the clean original rather than recompressing a compressed copy.',
          'Inspect every downloaded page at 100%, especially names, dates, ID numbers, stamps and signatures.',
          'If important details are hard to read, use a larger permitted limit or ask whether multiple files are accepted.',
        ],
      }} : {}),
      steps: [
        { title: 'Check what the form allows', body: `Find the file type and size limit on the form. If it says ${size} KB, you are on the right page. If it allows more, pick a larger size for better quality.` },
        { title: 'Choose your PDF', body: 'Tap the upload box or drop the file onto it. PDFs up to 5 MB and 30 pages are processed in your browser and are not uploaded.' },
        { title: 'Select the size and compress', body: `Make sure ${size} KB is selected, then press Compress PDF. The result shows the new file size. If it is still over the limit, press Try stronger compression. That uploads the file and deletes it right after.` },
        { title: 'Download and check it', body: 'Open the downloaded file and read a few lines before you submit. If it is too blurry, try the next size up.' },
      ],
      tips: [
        ...sizeTips,
        'Always keep your original file. Compressed copies cannot be restored to full quality.',
      ],
      mistakes: [
        'Compressing a file that has already been compressed several times. Start from the original.',
        'Choosing a smaller size than needed. The smallest option is not always the best.',
        'Skipping the check. Open the result and make sure the text is readable.',
        'Expecting selectable text. In the browser version, pages are turned into images to reach small sizes.',
      ],
      faqs: [
        { q: `Can every PDF be compressed to ${size} KB?`, a: 'No. A short, simple document usually can. Long documents, or pages full of photos, may not fit without becoming hard to read. If the result misses the target, remove pages or use a larger size.' },
        { q: 'Is my file uploaded?', a: 'Files up to 5 MB are processed in your browser and never leave your device. Larger files are uploaded only if you choose to, and they are deleted right after processing.' },
        { q: 'What if the result is still over my limit?', a: 'Press Try stronger compression. It uploads the file, compresses it harder and deletes it right after. If it is still too large, remove pages or choose a larger size.' },
        { q: 'Why can I not select text in the result?', a: 'To reach small sizes, each page is turned into an image. Keep your original if you need selectable text.' },
        { q: 'Does it cost anything?', a: 'No. It is free and needs no account.' },
      ],
    };
  }

  return {
    heading: `How to convert an image to JPEG under ${size} KB`,
    intro,
    steps: [
      { title: 'Check what the form allows', body: `Find the file type, pixel size and file size the form asks for. If the limit is ${size} KB, you are on the right page.` },
      { title: 'Choose your image', body: 'Tap the upload box or drop an image onto it. PNG, WebP, GIF, BMP and most other image types work. Files up to 5 MB are processed in your browser.' },
      { title: 'Select the size and convert', body: `Make sure ${size} KB is selected, then press Convert to JPEG. The result shows the new file size. If it is still over the limit, press Try stronger compression. That uploads the file and deletes it right after.` },
      { title: 'Download and check it', body: 'Open the JPEG and check that the face, text or signature is clear before you upload it to the form.' },
    ],
    tips: [
      ...sizeTips,
      'Keep your original image in case you need a different size later.',
    ],
    mistakes: [
      'Converting a screenshot or chat-app copy that is already low quality. Use the original photo.',
      'Ignoring the pixel dimensions. Some forms check them as well as the file size.',
      'Renaming a PNG to .jpg. Convert it properly so the file is a real JPEG.',
      'Skipping the check. Zoom in to confirm the result is clear.',
    ],
    faqs: [
      { q: `Will the image look worse at ${size} KB?`, a: 'Smaller files lose some detail. Photos with plain backgrounds hold up best. If the result looks soft, choose a larger size when the form allows it.' },
      { q: 'Which image types can I convert?', a: 'PNG, WebP, GIF, BMP and most other common image types can be turned into JPEG.' },
      { q: 'What if the result is still over my limit?', a: 'Press Try stronger compression. It uploads the file, compresses it harder and deletes it right after. If it is still too large, crop the image or choose a larger size.' },
      { q: 'Is my image uploaded?', a: 'Files up to 5 MB are processed in your browser and never leave your device. Larger files are uploaded only if you choose to, and they are deleted right after processing.' },
      { q: 'Does it cost anything?', a: 'No. It is free and needs no account.' },
    ],
  };
}

// Guide for the Custom size page (PDF or image, any size from 5 to 5,120 KB).
export const customGuide: GuideContent = {
  heading: 'How to compress a file to a custom size',
  intro:
    'Use this when your form asks for a size that is not 10, 50, 100 or 200 KB, for example 75 KB or 150 KB. It works with PDFs and images, and you can enter any size from 5 to 5,120 KB.',
  steps: [
    { title: 'Check the exact limit', body: 'Find the maximum size on the form. Enter that number, or a little below it, so the file is accepted.' },
    { title: 'Choose your file', body: 'Pick a PDF or an image. Files up to 5 MB are processed in your browser. PDFs of that size and up to 30 pages are not uploaded.' },
    { title: 'Enter the size in KB', body: 'Type the target size in the box. Use KB, not MB. For example, 1 MB is 1,024 KB.' },
    { title: 'Compress and check', body: 'Press Compress. The result shows the new size and whether it is under your target. Open the file and check that it is clear before you submit.' },
  ],
  tips: [
    'Enter the largest size the form allows. A larger target keeps more quality.',
    'Leave a few KB of room under the limit. Some portals count size slightly differently.',
    'Start from your original file, not from a copy that was compressed before.',
    'If a PDF is over the target, try fewer pages or a grayscale scan.',
  ],
  mistakes: [
    'Entering a size in MB. The box expects KB.',
    'Setting a target far smaller than the file can reach. The result will be over target or hard to read.',
    'Compressing the same file again and again. Quality drops each time.',
    'Not opening the result before submitting.',
  ],
  faqs: [
    { q: 'What sizes can I enter?', a: 'Any size from 5 to 5,120 KB.' },
    { q: 'What if the result is over my target?', a: 'The result says it is the smallest the tool could make it. Press Try stronger compression to upload it for a harder compress, or remove pages or choose a larger target.' },
    { q: 'Is my file uploaded?', a: 'Files up to 5 MB are processed in your browser and never leave your device. Larger files are uploaded only if you choose to, and they are deleted right after processing.' },
    { q: 'Does it cost anything?', a: 'No. It is free and needs no account.' },
  ],
};

// Guide for the Convert to JPEG page (no size target, keeps original dimensions).
export const convertGuide: GuideContent = {
  heading: 'How to convert an image to JPEG',
  intro:
    'Use this when a form wants a JPEG but you have a PNG, WebP, GIF or BMP image. It keeps the original dimensions and uses high JPEG quality. It does not aim for a particular file size.',
  steps: [
    { title: 'Choose your image', body: 'Tap the upload box or drop the image onto it. PNG, WebP, GIF, BMP and most other image types work.' },
    { title: 'Press Convert to JPEG', body: 'Files up to 5 MB are converted in your browser and are not uploaded.' },
    { title: 'Download the JPEG', body: 'The file is saved with a .jpg name. Open it and check that it looks right.' },
    { title: 'Need a size limit too?', body: 'If the form also sets a size limit, use Image to JPEG under 50 KB, 100 KB or 200 KB, or Custom size.' },
  ],
  tips: [
    'Convert from the original image, not a screenshot.',
    'Images with transparent areas get a plain background in JPEG, because JPEG has no transparency.',
    'Keep the original in case you need a different format later.',
    'Check the pixel dimensions if the form sets them. This tool does not resize.',
  ],
  mistakes: [
    'Renaming a PNG to .jpg. Convert it so the file is a real JPEG.',
    'Expecting a small file. Photos can still be large because quality stays high.',
    'Converting a JPEG again and again. Each save loses a little quality.',
  ],
  faqs: [
    { q: 'Will the image size change?', a: 'The dimensions stay the same. The file size depends on the image and may go up or down.' },
    { q: 'What happens to transparent areas?', a: 'JPEG cannot store transparency, so transparent areas get a solid background.' },
    { q: 'Is my image uploaded?', a: 'Files up to 5 MB are converted in your browser and never leave your device. Larger files are uploaded only if you choose to, and they are deleted right after processing.' },
    { q: 'Does it cost anything?', a: 'No. It is free and needs no account.' },
  ],
};

// Guide for the Merge JPEG page.
export const mergeGuide: GuideContent = {
  heading: 'How to merge JPEG images',
  intro:
    'Use this to combine several images into one PDF, with one image per page, or into one long JPEG. It is useful for forms that accept only a single file. Everything happens in your browser, so your images are not uploaded.',
  steps: [
    { title: 'Choose your images', body: 'Select several images at once, or drop them onto the box. You can add more later. Up to 30 images can be merged.' },
    { title: 'Put them in order', body: 'Use the arrows to move an image up or down, and the cross to remove one. "Sort by name" orders them by file name.' },
    { title: 'Pick the output', body: 'Choose PDF (one image per page, on A4 or at the image size), a JPEG stacked top to bottom, or a JPEG side by side. Then pick a quality.' },
    { title: 'Merge and download', body: 'Press the merge button and download the file. If the form has a size limit, use Custom size on the result.' },
  ],
  tips: [
    'Choose PDF when a form asks for several documents in one file.',
    'Choose Small quality when the file must stay light. Choose High for documents with fine print.',
    'Photograph or scan each page flat, with all four corners in the picture.',
    'Check the order in the list before you merge. Changing it afterwards means merging again.',
  ],
  mistakes: [
    'Mixing very different image sizes in a top-to-bottom JPEG. Everything is scaled to the same width, so small images get stretched.',
    'Merging many large photos at High quality. The file can become very large.',
    'Expecting selectable text in the PDF. Each page is a picture of the original.',
    'Forgetting to check the order before merging.',
  ],
  faqs: [
    { q: 'Are my images uploaded?', a: 'No. The images are merged in your browser and never leave your device.' },
    { q: 'How many images can I merge?', a: 'Up to 30 at a time.' },
    { q: 'Can I merge PNG or WebP images too?', a: 'Yes. Most common image types work. They are saved as JPEG inside the result.' },
    { q: 'Why is a very long JPEG smaller than I expected?', a: 'Browsers can only create images up to a certain size. Very long merges are scaled down to fit. Use the PDF output to keep full detail on every page.' },
    { q: 'Does it cost anything?', a: 'No. It is free and needs no account.' },
  ],
};

export const examPhotoGuide: GuideContent = {
  heading: 'How to resize a photo or signature for an exam form',
  intro:
    'Online forms usually ask for an exact size in pixels and a file size range in KB, for example 200 × 230 px and 20 to 50 KB. This tool sets both for you. Your picture is processed in your browser and is not uploaded.',
  note:
    'The sizes in the presets are common ones, not the rules of any one exam. Rules change, so always check the size in your own notification, and use Custom if it is different.',
  steps: [
    { title: 'Choose Photo or Signature', body: 'The list of sizes changes to match. Pick the one your form asks for, or choose Custom and type the width, height and KB limits yourself.' },
    { title: 'Add your picture', body: 'Choose a file or drop it on the box. A preview appears at the exact size the form wants.' },
    { title: 'Adjust the fit', body: 'Use Crop to fill and the sliders to centre your face. Use Fit with white edges if you do not want anything cut off.' },
    { title: 'Resize and download', body: 'Press the resize button. The result shows its pixel size and file size so you can check it before you upload.' },
  ],
  tips: [
    'Use a recent photo with a plain light background and your face clearly visible.',
    'Sign on white paper with a dark pen, photograph it in daylight, and crop close to the signature.',
    'For a signature, turn on the option that makes it darker and clearer.',
    'If the form wants your name and date under the photo, use that option and check the spelling in the preview.',
    'Save the result with a clear name such as photo.jpg or signature.jpg so you pick the right file on the form.',
  ],
  mistakes: [
    'Using the sizes from last year. Check the current notification.',
    'Choosing Stretch on a photo. Faces look squashed and a form can reject it.',
    'Starting from a tiny or blurry picture. Resizing cannot add detail that was never there.',
    'Photographing a signature on lined or coloured paper.',
    'Confusing KB and MB. A form asking for 50 KB wants a very small file.',
  ],
  faqs: [
    { q: 'Is my photo uploaded?', a: 'No. The picture is resized in your browser and never leaves your device.' },
    { q: 'What if my file is below the minimum size?', a: 'The tool first raises the quality as far as it can. If the file is still under the minimum, it adds harmless filler data inside the JPEG to reach it. The picture does not change.' },
    { q: 'What if the file is still over the maximum?', a: 'Try Crop to fill on a plainer picture, or check whether the form allows a larger limit. Busy backgrounds and very detailed photos need more space.' },
    { q: 'Does it work on a phone?', a: 'Yes. You can pick a photo from your gallery or take one with the camera.' },
    { q: 'Does it cost anything?', a: 'No. It is free and needs no account.' },
  ],
};
