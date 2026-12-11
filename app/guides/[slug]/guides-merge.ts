import type { Guide } from './guides';

// Guide article: merging JPEG images. Added to the guides list in lib/guides.ts.
export const mergeArticle: Guide = {
  slug: 'merge-jpeg-images-into-one-pdf',
  group: 'Photos & images',
  title: 'How to Merge JPEG Images into One PDF or One JPEG',
  description: 'Combine several JPEG photos or scans into a single PDF or one long JPEG for an online form, with tips on order, quality and file size.',
  updated: 'December 10, 2026',
  intro: 'Many online forms accept only one file, but your document may be several photos: the pages of a certificate, the front and back of an ID card, or a few scanned sheets. This guide shows how to combine them into one PDF or one JPEG, and how to keep the result small enough to upload.',
  videos: [
    { id: 'rwo7w6G6KlQ', title: 'Merging JPEG images with EasyPDF, video 1', vertical: true },
    { id: 'j79qvsJRzFE', title: 'Merging JPEG images with EasyPDF, video 2', vertical: true },
  ],
  sections: [
    { h: 'When you need to merge images', p: [
      'Phones and scanner apps often save each page as a separate JPEG. A form that asks for one PDF, or one image, will not accept five files, so the pictures have to be joined first.'],
      ul: [
        'A multi-page document that you photographed page by page.',
        'The front and back of an ID card or certificate.',
        'Several supporting documents that the form wants as a single upload.',
        'A set of photos you want to send as one PDF.'] },
    { h: 'Before you merge', ul: [
      'Photograph or scan each page flat, with all four corners in the picture and even light.',
      'Keep all pages upright and in the same direction, so the result reads naturally.',
      'Crop away table, background and empty edges. Less empty space means a smaller file.',
      'Name the files 1, 2, 3 and so on in the order you want. The Sort by name button then puts them in order for you.',
      'Remove blurry or duplicate shots now, so you do not merge them by mistake.'] },
    { h: 'Step by step', ol: [
      'Open the Merge JPEG tool, either from the tab on the home page or from its own page.',
      'Choose your images. You can select several at once, and you can add more later. Up to 30 images can be merged.',
      'Put them in order using the up and down arrows, or press Sort by name. Remove any image you do not need with the cross.',
      'Choose the output: PDF, a JPEG stacked top to bottom, or a JPEG side by side.',
      'Choose a quality. If you picked PDF, also choose A4 or Same as image for the page size.',
      'Press the merge button, download the file and open it to check it.'],
      p: ['The merging happens in your browser. Your images are not uploaded.'] },
    { h: 'Which output should you choose?', ul: [
      'PDF with one image per page is the best choice for most forms, especially when the form says PDF or the pages are separate sheets.',
      'A4 pages fit every image onto a standard page, centered, which looks tidy when printed or reviewed. Same as image keeps each page at the shape of its photo, which suits unusual sizes.',
      'A JPEG stacked top to bottom puts the images in one long picture. It suits two or three pieces of one document that must stay in a single image file.',
      'A JPEG side by side suits two similar images, such as the front and back of a card. It works best when both have the same height.'] },
    { h: 'Choosing the quality', ul: [
      'High keeps the most detail. Use it when the pages have fine print, signatures or stamps and the file size is not tight.',
      'Medium is a good balance for most documents.',
      'Small makes the lightest file. Use it when the form has a strict size limit, and then check that the text is still readable.'] },
    { h: 'If the merged file is too big', ol: [
      'Merge again with Small quality.',
      'Merge fewer images, or crop them first. Empty margins and backgrounds add size without adding information.',
      'If the form has an exact limit, run the result through the Compress PDF tool for a standard size, or through Custom size for any limit between 5 KB and 5 MB.',
      'If it still does not fit, ask whether the form allows several files, or a larger limit.'],
      p: ['A merged PDF is made of pictures, so it compresses in the same way as a scanned PDF. A document with many colour photos can stay large, so grayscale scans help.'] },
    { h: 'Check the result before you submit', ul: [
      'Open the file and scroll through every page. Make sure the order is right and nothing is cut off.',
      'Zoom in on numbers, dates and signatures. If they are hard to read, merge again with a higher quality.',
      'Check the file size in your file manager. Right-click or long-press the file and open its properties.',
      'Use a simple file name with letters and numbers, in case the portal rejects unusual symbols.'] },
    { h: 'Common problems', ul: [
      'The pages are in the wrong order. Use the arrows or rename the files with numbers and press Sort by name.',
      'A photo appears sideways. Rotate it in your phone gallery, save it, and add it again.',
      'A very long stacked JPEG looks smaller than expected. Browsers can only create images up to a certain size, so very long merges are scaled down. Use the PDF output to keep full detail on every page.',
      'An iPhone photo in HEIC format does not open. Share or export it as a JPEG first.',
      'You have more than 30 images. Merge them in two parts, then merge the two results.'] },
  ],
  links: [
    { label: 'Merge JPEG images', href: '/merge-jpeg' },
    { label: 'Compress PDF to 100 KB', href: '/compress-pdf-to-100kb' },
    { label: 'Compress to a custom size', href: '/compress-to-custom-size' },
  ],
};
