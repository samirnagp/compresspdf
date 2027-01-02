// Browser-side compression. Files never leave the device.
export type Local = { blob: Blob; fit: boolean };
export const CLIENT_MAX_BYTES = 5 * 1024 * 1024;
const MAX_PDF_PAGES = 30;
// Upper limit for all page canvases held in memory at once (4 bytes per pixel).
const MAX_CANVAS_BYTES = 120 * 1024 * 1024;

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('unreadable image')); };
    img.src = url;
  });
}

const toJpeg = (c: HTMLCanvasElement, q: number) =>
  new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('encode failed'))), 'image/jpeg', q));

export async function compressImageLocal(file: File, targetBytes: number): Promise<Local> {
  const img = await loadImage(file);
  const w0 = img.naturalWidth || img.width || 800;
  const h0 = img.naturalHeight || img.height || 600;
  let best: Blob | null = null;
  for (const scale of [1, 0.8, 0.6, 0.45, 0.3, 0.2]) {
    const c = document.createElement('canvas');
    c.width = Math.max(16, Math.round(w0 * scale));
    c.height = Math.max(16, Math.round(h0 * scale));
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    let lo = 0.05, hi = 0.9, fit: Blob | null = null;
    for (let i = 0; i < 6; i++) {
      const q = (lo + hi) / 2;
      const out = await toJpeg(c, q);
      if (!best || out.size < best.size) best = out;
      if (out.size <= targetBytes) { fit = out; lo = q; } else hi = q;
    }
    if (fit) return { blob: fit, fit: true };
  }
  return { blob: best!, fit: false };
}

// True when a lazily loaded part of the site (for example the PDF library) could not be downloaded,
// which usually means the connection dropped.
export function isChunkError(e: unknown): boolean {
  return e instanceof Error && (e.name === 'ChunkLoadError' || /Loading chunk|Failed to fetch dynamically imported|Importing a module script failed/i.test(e.message));
}

// Downloads the PDF libraries ahead of time, while the visitor is still online,
// so compressing keeps working if the connection drops afterwards.
export async function warmUpPdf(): Promise<void> {
  try {
    const pdfjs = await import('pdfjs-dist');
    const src = new URL('pdfjs-dist/build/pdf.worker.min.js', import.meta.url).toString();
    pdfjs.GlobalWorkerOptions.workerSrc = src;
    await import('jspdf');
    await fetch(src);
  } catch { /* offline or blocked: nothing to do */ }
}

// Returns null when the PDF is too big for the browser path (caller offers upload).
//
// How it works: each page is drawn to a canvas and saved as a JPEG inside a new PDF.
// Instead of a fixed list of (scale, quality) steps, it keeps the page resolution as
// high as the size limit allows, then raises JPEG quality until the file is just under
// the limit. Resolution matters most for small text, so it drops resolution last.
export async function compressPdfLocal(file: File, targetBytes: number): Promise<Local | null> {
  // Very small PDF targets commonly force the browser rasterizer to discard
  // fine text detail. Do not create a visibly degraded PDF just to approach
  // an unrealistic target; offer the vector-preserving server route instead.
  if (targetBytes < 200 * 1024) return null;

  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.js', import.meta.url).toString();
  const { jsPDF } = await import('jspdf');
  const doc = await pdfjs.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise;
  if (doc.numPages > MAX_PDF_PAGES) return null;

  // Aim just under the limit so the result still passes if a form counts size slightly differently.
  const limit = Math.floor(targetBytes * 0.99);

  const pages: { page: Awaited<ReturnType<typeof doc.getPage>>; w: number; h: number }[] = [];
  let area = 0;
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const v = page.getViewport({ scale: 1 });
    pages.push({ page, w: v.width, h: v.height });
    area += v.width * v.height;
  }

  // Start from a resolution that suits the space available per page.
  const perPage = limit / pages.length;
  const startScale = perPage >= 60 * 1024 ? 1.5 : perPage >= 35 * 1024 ? 1.25 : perPage >= 20 * 1024 ? 1 : 0.85;
  // Never render a PDF below its 1x PDF.js viewport in the browser. Lower
  // scales turn small text into visibly soft page images, especially on
  // multi-page statements and forms. If the target cannot be met at 1x,
  // return the clearer (possibly oversized) result and offer server processing.
  const floorScale = 1;
  let scales = [1.5, 1.25, 1, 0.85, 0.72, floorScale]
    .filter((s, i, all) => s >= floorScale && s <= startScale && all.indexOf(s) === i && area * s * s * 4 <= MAX_CANVAS_BYTES);
  if (!scales.length) scales = [floorScale];

  const render = async (scale: number) => {
    const out: HTMLCanvasElement[] = [];
    for (const p of pages) {
      const vp = p.page.getViewport({ scale });
      const c = document.createElement('canvas');
      c.width = Math.round(vp.width);
      c.height = Math.round(vp.height);
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, c.width, c.height);
      await p.page.render({ canvasContext: ctx, viewport: vp }).promise;
      out.push(c);
    }
    return out;
  };

  const build = (canvases: HTMLCanvasElement[], quality: number): Blob => {
    let pdf: InstanceType<typeof jsPDF> | null = null;
    canvases.forEach((c, i) => {
      const { w, h } = pages[i];
      const orient = w > h ? 'l' : 'p';
      if (!pdf) pdf = new jsPDF({ unit: 'pt', format: [w, h], orientation: orient, compress: true });
      else pdf.addPage([w, h], orient);
      pdf.addImage(c.toDataURL('image/jpeg', quality), 'JPEG', 0, 0, w, h);
    });
    return pdf!.output('blob');
  };

  const free = (cs: HTMLCanvasElement[]) => cs.forEach((c) => { c.width = 0; c.height = 0; });
  const smallest = { blob: null as Blob | null };
  const note = (b: Blob) => { if (!smallest.blob || b.size < smallest.blob.size) smallest.blob = b; };

  // Keep a quality floor for every target. Size targets are preferences;
  // making fine text unreadable just to hit a number is not an acceptable trade-off.
  const MIN_Q = 0.68;
  for (const scale of scales) {
    const cs = await render(scale);
    const first = build(cs, MIN_Q);
    note(first);
    if (first.size <= limit) {
      // Fits at this resolution: raise quality as far as the limit allows.
      let fit = first, lo = MIN_Q, hi = 0.85;
      for (let i = 0; i < 5; i++) {
        const q = (lo + hi) / 2;
        const out = build(cs, q);
        if (out.size <= limit) { fit = out; lo = q; } else hi = q;
      }
      free(cs);
      return { blob: fit, fit: true };
    }
    if (scale === scales[scales.length - 1] && targetBytes < 200 * 1024) {
      // For smaller targets only, make a final low-quality attempt.
      for (const q of [0.33, 0.27, 0.2]) {
        const out = build(cs, q);
        note(out);
        if (out.size <= limit) { free(cs); return { blob: out, fit: true }; }
      }
    }
    free(cs);
  }

  const result = smallest.blob!;
  return { blob: result, fit: result.size <= targetBytes };
}

// Plain conversion to JPEG at high quality, keeping the original dimensions.
export async function convertToJpegLocal(file: File): Promise<Local> {
  const img = await loadImage(file);
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || img.width || 800;
  c.height = img.naturalHeight || img.height || 600;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return { blob: await toJpeg(c, 0.92), fit: true };
}
