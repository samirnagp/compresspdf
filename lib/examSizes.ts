import type { GuideContent } from '@/lib/toolGuides';

// Landing pages for common photo and signature sizes. Each one opens the resizer with that size selected.
// presetId must match an id in PRESETS in components/ExamPhotoTool.tsx.
export type ExamSize = {
  slug: string;
  presetId: string;
  kind: 'photo' | 'signature';
  title: string;
  short: string;
  description: string;
  intro: string;
  tips: string[];
  faqs: { q: string; a: string }[];
};

export const examSizes: ExamSize[] = [
  {
    slug: 'photo-200x230-pixels-under-50kb',
    presetId: 'p-200x230',
    kind: 'photo',
    title: 'Resize Photo to 200 × 230 Pixels (20–50 KB)',
    short: 'Photo 200 × 230 px',
    description: 'Resize a passport-style photo to 200 × 230 pixels and 20 to 50 KB for an online form. Free, no account, and nothing leaves your browser.',
    intro: 'Some application forms ask for a photo that is 200 pixels wide and 230 pixels tall, with a file size between 20 and 50 KB. The shape is slightly taller than wide, close to a passport photo. This page sets both the pixels and the file size for you.',
    tips: [
      'Start from the largest, sharpest photo you have. The tool shrinks it, so a big original gives a cleaner result.',
      'Keep your head and shoulders centred. Use Crop to fill and the sliders to put your face in the middle.',
      'The result is a small picture of 200 × 230 px, so a close-up works better than a full-length shot.',
      'If the file comes out below 20 KB, the tool adds filler to reach the minimum. The picture itself is unchanged.',
    ],
    faqs: [
      { q: 'How big is 200 × 230 pixels in centimetres?', a: 'It depends on the screen or printer. At 100 pixels per inch it is about 5 × 5.8 cm. Forms that ask for pixels only care about the pixel count, not the printed size.' },
      { q: 'Can I use a selfie?', a: 'Only if the form allows it. Many forms want a plain light background and a straight-on face, which a selfie often lacks. Read the photo rules on your form first.' },
    ],
  },
  {
    slug: 'photo-100x120-pixels-under-50kb',
    presetId: 'p-100x120',
    kind: 'photo',
    title: 'Resize Photo to 100 × 120 Pixels (20–50 KB)',
    short: 'Photo 100 × 120 px',
    description: 'Resize a photo to 100 × 120 pixels and 20 to 50 KB for an online application form. Free, private and done in your browser.',
    intro: 'A 100 × 120 pixel photo is very small. Forms that ask for it usually also set a file size range of 20 to 50 KB. At this size there is little room, so the framing of your face matters more than anything else.',
    tips: [
      'Crop so your face fills most of the frame. Wide shots with lots of background leave your face too small to recognise.',
      'Use an evenly lit photo. Shadows turn into dark patches at this size.',
      'Check the preview at full size. If your face looks tiny, raise the zoom slider.',
      'Do not add the name and date strip unless the form asks for it. It takes space from the photo.',
    ],
    faqs: [
      { q: 'Why does my 100 × 120 px photo look so small?', a: 'Because it is only 12,000 pixels in total. A modern phone photo has several million. That is normal for this size.' },
      { q: 'Why is the file at least 20 KB if the picture is so small?', a: 'Some forms set a minimum size to reject empty or very low-quality images. If your result is below it, the tool raises the quality first and then pads the file.' },
    ],
  },
  {
    slug: 'photo-35x45mm-413x531-pixels',
    presetId: 'p-413x531',
    kind: 'photo',
    title: 'Resize Photo to 35 × 45 mm (413 × 531 Pixels)',
    short: 'Photo 35 × 45 mm',
    description: 'Resize a photo to 35 × 45 mm, which is 413 × 531 pixels at 300 dpi, under 100 KB. Free, private and done in your browser.',
    intro: '35 × 45 mm is a very common passport photo size. At 300 dots per inch that is 413 × 531 pixels, which is what this page produces, under 100 KB. It suits forms that want a passport-size photo as an upload, and it is also sharp enough to print.',
    tips: [
      'Keep the whole head in the frame with a little space above it, and leave your shoulders visible.',
      'Use a plain, light background with no pattern, and no shadow behind you.',
      'If the form asks for a smaller file, pick a smaller size on the Custom option, or run the result through Custom size.',
      'Printing at the correct size needs a print setting of 300 dpi. Download the file and print it at 35 × 45 mm.',
    ],
    faqs: [
      { q: 'How do you get 413 × 531 pixels from 35 × 45 mm?', a: 'Divide each side in millimetres by 25.4 to get inches, then multiply by 300 dots per inch. 35 mm is about 1.378 inches, which is 413 pixels. 45 mm is about 1.772 inches, which is 531 pixels.' },
      { q: 'Is the result suitable for printing?', a: 'Yes, at 300 dpi it prints clearly at 35 × 45 mm. For the best print, start from a sharp original.' },
    ],
  },
  {
    slug: 'signature-140x60-pixels-under-20kb',
    presetId: 's-140x60',
    kind: 'signature',
    title: 'Resize Signature to 140 × 60 Pixels (10–20 KB)',
    short: 'Signature 140 × 60 px',
    description: 'Resize a signature to 140 × 60 pixels and 10 to 20 KB for an online form. Free, private and done in your browser.',
    intro: 'A signature upload of 140 × 60 pixels is a wide, short strip. Forms that ask for it often limit the file to between 10 and 20 KB. This page sets that size and can darken a faint signature so it stays readable.',
    tips: [
      'Sign in dark ink on plain white paper, then take the photo in good daylight.',
      'Crop close to the signature. Empty paper wastes the few pixels you have.',
      'Switch on "Make the signature darker and clearer" if the pen is light or the photo is dim.',
      'Use Fit with white edges if your signature is long and Crop to fill would cut off the ends.',
    ],
    faqs: [
      { q: 'Why does my signature look thin at this size?', a: 'A 140-pixel-wide image squeezes a full signature into a small space. A thicker pen and a close crop help a lot.' },
      { q: 'Can I draw my signature on the screen?', a: 'Not in this tool. Photograph or scan a signature on paper, then upload that picture.' },
    ],
  },
  {
    slug: 'signature-200x80-pixels-under-30kb',
    presetId: 's-200x80',
    kind: 'signature',
    title: 'Resize Signature to 200 × 80 Pixels (10–30 KB)',
    short: 'Signature 200 × 80 px',
    description: 'Resize a signature to 200 × 80 pixels and 10 to 30 KB for an online form. Free, private and done in your browser.',
    intro: 'This size gives a signature a little more room than 140 × 60 pixels, and the allowed file size is larger too, at 10 to 30 KB. It works well for longer signatures that lose detail when squeezed into a smaller strip.',
    tips: [
      'Photograph the signature straight on, with the paper flat, so the letters are not skewed.',
      'Remove any lines, stamps or marks around the signature before you take the photo.',
      'Check the preview for gaps in thin strokes. Turn on the darker option if parts fade.',
      'Keep the same signature on all your forms. A mismatch can cause trouble later.',
    ],
    faqs: [
      { q: 'What is the difference between this and the 140 × 60 size?', a: 'Only the pixel width and height, and a slightly larger file limit. Choose the one your form asks for.' },
      { q: 'Should the background be white?', a: 'Yes. A plain white background compresses best and looks cleanest on a form.' },
    ],
  },
];

export const getExamSize = (slug: string) => examSizes.find((e) => e.slug === slug);

export function examGuide(e: ExamSize): GuideContent {
  const noun = e.kind === 'photo' ? 'photo' : 'signature';
  return {
    heading: `How to resize a ${noun}: ${e.short}`,
    intro: e.intro,
    note: 'Always check the size in your own form or notification. If it is different, use the Custom option in the tool above.',
    steps: [
      { title: `Add your ${noun}`, body: `Choose a file or drop it on the box. ${e.short} is already selected for you.` },
      { title: 'Check the preview', body: 'The preview shows the exact result. Use Crop to fill and the sliders to centre it, or Fit with white edges to keep everything.' },
      { title: 'Resize', body: `Press the resize button. The result shows the pixel size and the file size.` },
      { title: 'Download and upload', body: `Save the file with a clear name and upload it to the form. Nothing is sent to our servers.` },
    ],
    tips: e.tips,
    mistakes: [
      'Using a size from an old notification. Check the current one.',
      'Choosing Stretch, which distorts the picture.',
      `Starting from a tiny or blurry ${noun}. Resizing cannot add detail.`,
      'Uploading the wrong file. Name your downloads clearly.',
    ],
    faqs: [
      ...e.faqs,
      { q: 'Is my picture uploaded?', a: 'No. It is resized in your browser and never leaves your device.' },
      { q: 'Does it cost anything?', a: 'No. It is free and needs no account.' },
    ],
  };
}
