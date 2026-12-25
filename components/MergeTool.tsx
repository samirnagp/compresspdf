'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

type Item = { id: number; file: File; url: string };
type Mode = 'pdf' | 'vertical' | 'horizontal';
type PageSize = 'a4' | 'image';
type Quality = 'high' | 'medium' | 'small';
type Result = { url: string; bytes: number; name: string; mode: Mode; count: number };

const MAX_FILES = 30;
// q = JPEG quality, max = longest side in pixels per image
const QUALITY: Record<Quality, { q: number; max: number; label: string }> = {
  high: { q: 0.92, max: 3000, label: 'High' },
  medium: { q: 0.78, max: 2000, label: 'Medium' },
  small: { q: 0.6, max: 1400, label: 'Small' },
};
const MAX_SIDE = 16000; // browsers limit canvas size, so very long merges are scaled down
const MAX_AREA = 16_000_000;
const A4 = { w: 595.28, h: 841.89 };

// Lazily loaded code (the PDF library) can fail to download if the connection drops.
const warmUp = () => { import('jspdf').catch(() => {}); };
const isChunkError = (e: unknown) => e instanceof Error && (e.name === 'ChunkLoadError' || /Loading chunk|Failed to fetch dynamically imported|Importing a module script failed/i.test(e.message));

const kb = (n: number) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${(n / 1024).toFixed(1)} KB`);
const isImage = (f: File) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i.test(f.name);

function loadImage(item: Item): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not read ${item.file.name}. Try a different image.`));
    img.src = item.url;
  });
}

function newCanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, c.width, c.height);
  return { c, ctx };
}

const toBlob = (c: HTMLCanvasElement, q: number) =>
  new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('Could not create the file.'))), 'image/jpeg', q));

async function mergeToJpeg(items: Item[], dir: 'vertical' | 'horizontal', quality: Quality): Promise<Blob> {
  const { q, max } = QUALITY[quality];
  const imgs: HTMLImageElement[] = [];
  for (const it of items) imgs.push(await loadImage(it));
  const nat = imgs.map((i) => ({ w: i.naturalWidth || i.width, h: i.naturalHeight || i.height }));

  let boxes: { w: number; h: number }[];
  let totalW: number;
  let totalH: number;
  if (dir === 'vertical') {
    const W = Math.min(Math.max(...nat.map((n) => n.w)), max);
    boxes = nat.map((n) => ({ w: W, h: (n.h * W) / n.w }));
    totalW = W;
    totalH = boxes.reduce((s, b) => s + b.h, 0);
  } else {
    const H = Math.min(Math.max(...nat.map((n) => n.h)), max);
    boxes = nat.map((n) => ({ w: (n.w * H) / n.h, h: H }));
    totalW = boxes.reduce((s, b) => s + b.w, 0);
    totalH = H;
  }
  const s = Math.min(1, MAX_SIDE / Math.max(totalW, totalH), Math.sqrt(MAX_AREA / (totalW * totalH)));
  const { c, ctx } = newCanvas(totalW * s, totalH * s);

  let pos = 0;
  imgs.forEach((img, i) => {
    if (dir === 'vertical') {
      const start = Math.round(pos);
      pos += boxes[i].h * s;
      ctx.drawImage(img, 0, start, c.width, Math.max(1, Math.round(pos) - start));
    } else {
      const start = Math.round(pos);
      pos += boxes[i].w * s;
      ctx.drawImage(img, start, 0, Math.max(1, Math.round(pos) - start), c.height);
    }
  });
  const blob = await toBlob(c, q);
  c.width = 0; c.height = 0;
  return blob;
}

async function mergeToPdf(items: Item[], pageSize: PageSize, quality: Quality): Promise<Blob> {
  const { jsPDF } = await import('jspdf');
  const { q, max } = QUALITY[quality];
  let pdf: InstanceType<typeof jsPDF> | null = null;
  for (const it of items) {
    const img = await loadImage(it);
    const nw = img.naturalWidth || img.width;
    const nh = img.naturalHeight || img.height;
    const sc = Math.min(1, max / Math.max(nw, nh));
    // Drawing through a canvas applies the photo's rotation (EXIF) and saves it as a JPEG.
    const { c, ctx } = newCanvas(nw * sc, nh * sc);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    const data = c.toDataURL('image/jpeg', q);

    let pw: number, ph: number, x = 0, y = 0, w: number, h: number;
    if (pageSize === 'a4') {
      const land = c.width > c.height;
      pw = land ? A4.h : A4.w;
      ph = land ? A4.w : A4.h;
      const f = Math.min(pw / c.width, ph / c.height);
      w = c.width * f; h = c.height * f;
      x = (pw - w) / 2; y = (ph - h) / 2;
    } else {
      pw = w = c.width * 0.5;
      ph = h = c.height * 0.5;
    }
    const orient = pw > ph ? 'l' : 'p';
    if (!pdf) pdf = new jsPDF({ unit: 'pt', format: [pw, ph], orientation: orient, compress: true });
    else pdf.addPage([pw, ph], orient);
    pdf.addImage(data, 'JPEG', x, y, w, h);
    c.width = 0; c.height = 0;
  }
  return pdf!.output('blob');
}

export default function MergeTool() {
  const [items, setItems] = useState<Item[]>([]);
  const [mode, setMode] = useState<Mode>('pdf');
  const [pageSize, setPageSize] = useState<PageSize>('a4');
  const [quality, setQuality] = useState<Quality>('high');
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const nextId = useRef(1);
  const live = useRef<{ items: Item[]; result: Result | null }>({ items: [], result: null });
  live.current = { items, result };

  // Free the preview and result URLs when leaving the page.
  useEffect(() => () => {
    live.current.items.forEach((i) => URL.revokeObjectURL(i.url));
    if (live.current.result) URL.revokeObjectURL(live.current.result.url);
  }, []);

  function clearResult() {
    setResult((r) => { if (r) URL.revokeObjectURL(r.url); return null; });
  }

  function add(list: FileList | File[] | null) {
    if (!list) return;
    const all = Array.from(list);
    const images = all.filter(isImage);
    const skipped = all.length - images.length;
    const room = MAX_FILES - items.length;
    const take = images.slice(0, Math.max(0, room));
    const dropped = images.length - take.length;
    const msgs: string[] = [];
    if (skipped) msgs.push(`${skipped} file${skipped > 1 ? 's were' : ' was'} skipped because ${skipped > 1 ? 'they are' : 'it is'} not an image.`);
    if (dropped) msgs.push(`You can merge up to ${MAX_FILES} images, so ${dropped} ${dropped > 1 ? 'were' : 'was'} not added.`);
    setNotice(msgs.join(' '));
    setError('');
    clearResult();
    if (take.length) warmUp(); // fetch the PDF library now, while online
    setItems((cur) => [...cur, ...take.map((file) => ({ id: nextId.current++, file, url: URL.createObjectURL(file) }))]);
  }

  function remove(id: number) {
    clearResult();
    setItems((cur) => {
      const gone = cur.find((i) => i.id === id);
      if (gone) URL.revokeObjectURL(gone.url);
      return cur.filter((i) => i.id !== id);
    });
  }

  function move(index: number, by: -1 | 1) {
    clearResult();
    setItems((cur) => {
      const to = index + by;
      if (to < 0 || to >= cur.length) return cur;
      const next = cur.slice();
      [next[index], next[to]] = [next[to], next[index]];
      return next;
    });
  }

  function sortByName() {
    clearResult();
    setItems((cur) => cur.slice().sort((a, b) => a.file.name.localeCompare(b.file.name, undefined, { numeric: true })));
  }

  function clearAll() {
    clearResult();
    items.forEach((i) => URL.revokeObjectURL(i.url));
    setItems([]); setNotice(''); setError('');
  }

  async function run() {
    if (items.length < 2) { setError('Choose at least two images to merge.'); return; }
    setBusy(true); setError(''); setNotice(''); clearResult();
    try {
      const blob = mode === 'pdf'
        ? await mergeToPdf(items, pageSize, quality)
        : await mergeToJpeg(items, mode, quality);
      setResult({ url: URL.createObjectURL(blob), bytes: blob.size, name: mode === 'pdf' ? 'merged.pdf' : 'merged.jpg', mode, count: items.length });
    } catch (e) {
      setError(isChunkError(e)
        ? 'The merge tools could not be loaded. Check your internet connection, reload the page and try again.'
        : e instanceof Error ? e.message : 'Something went wrong. Try fewer or smaller images.');
    } finally { setBusy(false); }
  }

  const total = items.reduce((s, i) => s + i.file.size, 0);

  return (
    <section className="tool" aria-label="Merge images tool">
      <label className={`drop${over ? ' over' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}>
        <input type="file" accept="image/*" multiple onChange={(e) => { add(e.target.files); e.target.value = ''; }} />
        <span className="drop-icon" aria-hidden="true"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg></span>
        {items.length
          ? <><span className="name">{items.length} image{items.length > 1 ? 's' : ''} selected</span><span className="hint">{kb(total)} in total. Click to add more.</span></>
          : <><span className="pick-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>Choose JPEG images</span><span className="hint">Select several at once. Processed in your browser.</span></>}
      </label>

      {items.length > 0 && (
        <>
          <div className="actions">
            <button type="button" className="btn ghost small" onClick={sortByName}>Sort by name</button>
            <button type="button" className="btn ghost small" onClick={clearAll}>Clear all</button>
          </div>
          <ul className="merge-list">
            {items.map((it, i) => (
              <li key={it.id} className="merge-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.url} alt="" width={56} height={56} loading="lazy" />
                <span className="merge-name">
                  <span className="name">{i + 1}. {it.file.name}</span>
                  <span className="hint">{kb(it.file.size)}</span>
                </span>
                <span className="merge-btns">
                  <button type="button" className="btn ghost small" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${it.file.name} up`}>↑</button>
                  <button type="button" className="btn ghost small" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Move ${it.file.name} down`}>↓</button>
                  <button type="button" className="btn ghost small" onClick={() => remove(it.id)} aria-label={`Remove ${it.file.name}`}>✕</button>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      <span className="label" id="merge-out">Output</span>
      <div className="chips" role="radiogroup" aria-labelledby="merge-out">
        <button type="button" role="radio" aria-checked={mode === 'pdf'} className="chip" onClick={() => { setMode('pdf'); clearResult(); }}>PDF (one image per page)</button>
        <button type="button" role="radio" aria-checked={mode === 'vertical'} className="chip" onClick={() => { setMode('vertical'); clearResult(); }}>JPEG, top to bottom</button>
        <button type="button" role="radio" aria-checked={mode === 'horizontal'} className="chip" onClick={() => { setMode('horizontal'); clearResult(); }}>JPEG, side by side</button>
      </div>

      {mode === 'pdf' && (
        <>
          <span className="label" id="merge-page">Page size</span>
          <div className="chips" role="radiogroup" aria-labelledby="merge-page">
            <button type="button" role="radio" aria-checked={pageSize === 'a4'} className="chip" onClick={() => { setPageSize('a4'); clearResult(); }}>A4</button>
            <button type="button" role="radio" aria-checked={pageSize === 'image'} className="chip" onClick={() => { setPageSize('image'); clearResult(); }}>Same as image</button>
          </div>
        </>
      )}

      <span className="label" id="merge-q">Quality</span>
      <div className="chips" role="radiogroup" aria-labelledby="merge-q">
        {(Object.keys(QUALITY) as Quality[]).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={quality === k} className="chip" onClick={() => { setQuality(k); clearResult(); }}>{QUALITY[k].label}</button>
        ))}
      </div>
      <p className="notice">Smaller quality gives a smaller file. Images are merged in your browser and never uploaded.</p>

      <div className="actions">
        <button className="btn" onClick={run} disabled={items.length < 2 || busy}>{busy ? 'Working…' : <>{mode === 'pdf' ? 'Merge into PDF' : 'Merge into JPEG'} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></>}</button>
      </div>

      {error && <p className="error" role="alert">{error}</p>}
      {notice && <p className="notice">{notice}</p>}
      {result && (
        <div className="result" role="status">
          <p className="sizes">{result.count} images → <span className="ok">{kb(result.bytes)}</span></p>
          <p>
            Merged into one {result.mode === 'pdf' ? 'PDF' : 'JPEG'}. Nothing was uploaded.
            {' '}Need a size limit? Use <Link href="/compress-to-custom-size">Custom size</Link> on the result.
          </p>
          <a className="btn" href={result.url} download={result.name}>Download {result.mode === 'pdf' ? 'PDF' : 'JPEG'}</a>
        </div>
      )}
    </section>
  );
}
