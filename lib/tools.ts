export type Kind = 'pdf' | 'image';
export const SIZES = [10, 50, 100, 200];
export const MAX_UPLOAD_MB = 20;
export type ToolPage = { slug: string; kind: Kind; size: number; title: string; description: string };
const pdfDescriptions: Record<number, string> = {
10: 'Shrink a simple, one-page PDF toward 10 KB. Learn which scans can stay readable, when to use grayscale, and how to check the downloaded file.',
50: 'Compress a short PDF toward 50 KB for forms. Get scan settings for certificates and signed pages, plus checks for text, stamps and page edges.',
100: 'Reduce a PDF toward 100 KB for exam and job forms. See when grayscale helps, how to handle stamps or photos, and what to inspect after compression.',
200: 'Compress a PDF toward 200 KB for multi-page forms. Plan a per-page size budget, prepare scans, and check text, signatures and every page before upload.',
};
const imageDescriptions: Record<number, string> = {
10: 'Convert an image to JPEG under 10 KB for a small signature or thumbnail. Learn how to crop, choose dimensions and check fine strokes after conversion.',
50: 'Convert a photo or signature to JPEG under 50 KB for online forms. Prepare the crop and background, then check pixel dimensions and image clarity.',
100: 'Convert an ID photo or document image to JPEG under 100 KB. Keep the original, check required dimensions and inspect small text after conversion.',
200: 'Convert detailed photos or document images to JPEG under 200 KB. Preserve useful detail, check the form’s pixel limits and review the final image.',
};
export const pages: ToolPage[] = SIZES.flatMap((size) => [
{ slug: `compress-pdf-to-${size}kb`, kind: 'pdf' as Kind, size, title: `Compress PDF to ${size} KB`, description: pdfDescriptions[size] },
{ slug: `image-to-jpeg-${size}kb`, kind: 'image' as Kind, size, title: `Convert Image to JPEG under ${size} KB`, description: imageDescriptions[size] },
]);
export const getPage = (slug: string) => pages.find((p) => p.slug === slug);
