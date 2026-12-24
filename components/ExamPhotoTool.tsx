'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

type Kind = 'photo' | 'signature';
type Fit = 'crop' | 'fit' | 'stretch';
type Preset = { id: string; kind: Kind; label: string; w: number; h: number; min: number; max: number };
type Result = { url: string; bytes: number; w: number; h: number; fit: boolean; padded: boolean; name: string };

// Common values only. Exams change their rules, so the page tells people to check their notification
// and use "Custom" when it differs. min = 0 means no minimum.
const PRESETS: Preset[] = [
  { id: 'p-200x230', kind: 'photo', label: '200 × 230 px, 20–50 KB', w: 200, h: 230, min: 20, max: 50 },
  { id: 'p-100x120', kind: 'photo', label: '100 × 120 px, 20–50 KB', w: 100, h: 120, min: 20, max: 50 },
  { id: 'p-413x531', kind: 'photo', label: '35 × 45 mm (413 × 531 px), up to 100 KB', w: 413, h: 531, min: 0, max: 100 },
  { id: 's-140x60', kind: 'signature', label: '140 × 60 px, 10–20 KB', w: 140, h: 60, min: 10, max: 20 },
  { id: 's-200x80', kind: 'signature', label: '200 × 80 px, 10–30 KB', w: 200, h: 80, min: 10, max: 30 },
];
const CUSTOM = 'custom';
const MAX_SIDE = 3000;
const MAX_FILE_MB = 25;

const kb = (n: number) => `${(n / 1024).toFixed(1)} KB`;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const num = (s: string) => { const n = parseFloat(s); return Number.isFinite(n) ? n : 0; };
const isImage = (f: File) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i.test(f.name);

type Opts = {
  w: number; h: number; fit: Fit; zoom: number; ox: number; oy: number;
  sharpen: boolean; strip: boolean; name: string; date: string;
};

function draw(c: HTMLCanvasElement, img: HTMLImageElement, o: Opts) {
  c.width = o.w;
  c.height = o.h;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, o.w, o.h);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const stripH = o.strip ? Math.round(o.h * 0.16) : 0;
  const ah = o.h - stripH;
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;

  if (o.sharpen) ctx.filter = 'grayscale(1) contrast(1.35) brightness(1.05)';
  if (o.fit === 'stretch') {
    ctx.drawImage(img, 0, 0, o.w, ah);
  } else if (o.fit === 'fit') {
    const s = Math.min(o.w / iw, ah / ih);
    const dw = iw * s, dh = ih * s;
    ctx.drawImage(img, (o.w - dw) / 2, (ah - dh) / 2, dw, dh);
  } else {
    const s = Math.max(o.w / iw, ah / ih) * o.zoom;
    const dw = iw * s, dh = ih * s;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, o.w, ah);
    ctx.clip();
    ctx.drawImage(img, -(dw - o.w) * o.ox, -(dh - ah) * o.oy, dw, dh);
    ctx.restore();
  }
  ctx.filter = 'none';

  if (o.strip && stripH > 0) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, ah, o.w, stripH);
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lines = [o.name.trim(), o.date.trim()].filter(Boolean);
    if (lines.length) {
      const lineH = stripH / lines.length;
      lines.forEach((t, i) => {
        let fs = Math.max(6, Math.floor(lineH * 0.78));
        ctx.font = `700 ${fs}px Arial, Helvetica, sans-serif`;
        while (fs > 6 && ctx.measureText(t).width > o.w - 6) {
          fs -= 1;
          ctx.font = `700 ${fs}px Arial, Helvetica, sans-serif`;
        }
        ctx.fillText(t, o.w / 2, ah + lineH * i + lineH / 2);
      });
    }
  }
}

const toBlob = (c: HTMLCanvasElement, q: number) =>
  new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('Could not create the file.'))), 'image/jpeg', q));

// Adds harmless JPEG comment segments right after the start marker, so the file reaches a required minimum size.
async function padJpeg(blob: Blob, targetBytes: number): Promise<Blob> {
  const need = targetBytes - blob.size;
  if (need <= 0) return blob;
  const src = new Uint8Array(await blob.arrayBuffer());
  if (src[0] !== 0xff || src[1] !== 0xd8) return blob;
  const parts: Uint8Array[] = [src.subarray(0, 2)];
  let left = need;
  while (left > 0) {
    const data = Math.min(65533, Math.max(0, left - 4));
    const seg = new Uint8Array(4 + data);
    seg[0] = 0xff; seg[1] = 0xfe;
    seg[2] = ((data + 2) >> 8) & 0xff;
    seg[3] = (data + 2) & 0xff;
    seg.fill(0x20, 4);
    parts.push(seg);
    left -= seg.length;
  }
  parts.push(src.subarray(2));
  return new Blob(parts as BlobPart[], { type: 'image/jpeg' });
}

// Finds the best JPEG quality that stays under the maximum, then pads up to the minimum if needed.
async function encode(c: HTMLCanvasElement, minBytes: number, maxBytes: number) {
  const limit = Math.floor(maxBytes * 0.99);
  const top = await toBlob(c, 1);
  let best: Blob | null = top.size <= limit ? top : null;
  let smallest = top;
  if (!best) {
    let lo = 0.02, hi = 1;
    for (let i = 0; i < 9; i++) {
      const q = (lo + hi) / 2;
      const out = await toBlob(c, q);
      if (out.size < smallest.size) smallest = out;
      if (out.size <= limit) { best = out; lo = q; } else hi = q;
    }
  }
  if (!best) return { blob: smallest, fit: false, padded: false };
  if (minBytes > 0 && best.size < minBytes) {
    const target = Math.min(limit, minBytes + 512);
    const padded = await padJpeg(best, target);
    return { blob: padded, fit: padded.size >= minBytes && padded.size <= maxBytes, padded: true };
  }
  return { blob: best, fit: true, padded: false };
}

export default function ExamPhotoTool({ initialPresetId }: { initialPresetId?: string }) {
  const start = PRESETS.find((p) => p.id === initialPresetId) ?? PRESETS[0];
  const [kind, setKind] = useState<Kind>(start.kind);
  const [presetId, setPresetId] = useState(start.id);
  const [cw, setCw] = useState(String(start.w));
  const [ch, setCh] = useState(String(start.h));
  const [cmin, setCmin] = useState(String(start.min));
  const [cmax, setCmax] = useState(String(start.max));
  const [fit, setFit] = useState<Fit>('crop');
  const [zoom, setZoom] = useState(1);
  const [ox, setOx] = useState(0.5);
  const [oy, setOy] = useState(0.5);
  const [sharpen, setSharpen] = useState(false);
  const [strip, setStrip] = useState(false);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('');
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const live = useRef<Result | null>(null);
  live.current = result;

  useEffect(() => () => { if (live.current) URL.revokeObjectURL(live.current.url); }, []);

  const spec = useMemo(() => {
    if (presetId === CUSTOM) {
      return {
        w: clamp(Math.round(num(cw)), 20, MAX_SIDE),
        h: clamp(Math.round(num(ch)), 20, MAX_SIDE),
        min: Math.max(0, num(cmin)),
        max: Math.max(1, num(cmax)),
      };
    }
    const p = PRESETS.find((x) => x.id === presetId) ?? PRESETS[0];
    return { w: p.w, h: p.h, min: p.min, max: p.max };
  }, [presetId, cw, ch, cmin, cmax]);

  const specError = spec.min >= spec.max ? 'The minimum size must be smaller than the maximum size.' : '';

  const opts: Opts = {
    w: spec.w, h: spec.h, fit, zoom, ox, oy,
    sharpen: kind === 'signature' && sharpen,
    strip: kind === 'photo' && strip, name, date,
  };
  const optsKey = JSON.stringify(opts);

  // Redraw the preview whenever a setting changes, and drop an out-of-date result.
  useEffect(() => {
    if (img && canvas.current) draw(canvas.current, img, opts);
    setResult((r) => { if (r) URL.revokeObjectURL(r.url); return null; });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [img, optsKey, spec.min, spec.max]);

  function chooseKind(k: Kind) {
    setKind(k);
    if (presetId !== CUSTOM) setPresetId(PRESETS.find((p) => p.kind === k)!.id);
  }

  function choosePreset(id: string) {
    setPresetId(id);
    const p = PRESETS.find((x) => x.id === id);
    if (p) { setCw(String(p.w)); setCh(String(p.h)); setCmin(String(p.min)); setCmax(String(p.max)); }
  }

  function load(files: FileList | File[] | null) {
    const f = files && files[0];
    if (!f) return;
    setError('');
    if (!isImage(f)) { setError('That file is not an image. Choose a JPG, PNG or WebP picture.'); return; }
    if (f.size > MAX_FILE_MB * 1024 * 1024) { setError(`That image is larger than ${MAX_FILE_MB} MB. Choose a smaller one.`); return; }
    const url = URL.createObjectURL(f);
    const el = new Image();
    el.onload = () => { URL.revokeObjectURL(url); setImg(el); setFileName(f.name); setZoom(1); setOx(0.5); setOy(0.5); };
    el.onerror = () => { URL.revokeObjectURL(url); setError('Could not read that image. Try a different file.'); };
    el.src = url;
  }

  async function run() {
    if (!img || specError) return;
    setBusy(true); setError('');
    try {
      const c = document.createElement('canvas');
      draw(c, img, opts);
      const { blob, fit: ok, padded } = await encode(c, Math.round(spec.min * 1024), Math.round(spec.max * 1024));
      c.width = 0; c.height = 0;
      setResult((r) => { if (r) URL.revokeObjectURL(r.url); return null; });
      setResult({
        url: URL.createObjectURL(blob), bytes: blob.size, w: spec.w, h: spec.h, fit: ok, padded,
        name: kind === 'photo' ? 'photo.jpg' : 'signature.jpg',
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Try a smaller image.');
    } finally { setBusy(false); }
  }

  const presets = PRESETS.filter((p) => p.kind === kind);
  const noun = kind === 'photo' ? 'photo' : 'signature';

  return (
    <section className="tool" aria-label="Exam photo and signature resizer">
      <span className="label" id="rs-kind">What are you resizing?</span>
      <div className="chips" role="radiogroup" aria-labelledby="rs-kind">
        <button type="button" role="radio" aria-checked={kind === 'photo'} className="chip" onClick={() => chooseKind('photo')}>Photo</button>
        <button type="button" role="radio" aria-checked={kind === 'signature'} className="chip" onClick={() => chooseKind('signature')}>Signature</button>
      </div>

      <span className="label" id="rs-preset">Size required by your form</span>
      <div className="chips" role="radiogroup" aria-labelledby="rs-preset">
        {presets.map((p) => (
          <button key={p.id} type="button" role="radio" aria-checked={presetId === p.id} className="chip" onClick={() => choosePreset(p.id)}>{p.label}</button>
        ))}
        <button type="button" role="radio" aria-checked={presetId === CUSTOM} className="chip" onClick={() => choosePreset(CUSTOM)}>Custom</button>
      </div>
      <p className="notice">These are common sizes. Always match the size in your exam notification, and use Custom if it differs.</p>

      {presetId === CUSTOM && (
        <div className="rs-fields">
          <label>Width (px)<input inputMode="numeric" value={cw} onChange={(e) => setCw(e.target.value)} /></label>
          <label>Height (px)<input inputMode="numeric" value={ch} onChange={(e) => setCh(e.target.value)} /></label>
          <label>Minimum KB<input inputMode="decimal" value={cmin} onChange={(e) => setCmin(e.target.value)} /></label>
          <label>Maximum KB<input inputMode="decimal" value={cmax} onChange={(e) => setCmax(e.target.value)} /></label>
        </div>
      )}
      {specError && <p className="error" role="alert">{specError}</p>}

      <label className={`drop${over ? ' over' : ''}`} style={{ marginTop: 18 }}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); load(e.dataTransfer.files); }}>
        <input type="file" accept="image/*" onChange={(e) => { load(e.target.files); e.target.value = ''; }} />
        <span className="drop-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></svg></span>
        {img
          ? <><span className="name">{fileName}</span><span className="hint">Click to choose a different {noun}.</span></>
          : <><span className="pick-btn">Choose your {noun}</span><span className="hint">JPG, PNG or WebP. Processed in your browser.</span></>}
      </label>

      <label className="btn ghost rs-camera">
        <input type="file" accept="image/*" capture={kind === 'photo' ? 'user' : 'environment'}
          onChange={(e) => { load(e.target.files); e.target.value = ''; }} />
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8a2 2 0 0 1 2-2h1.5l1.2-2h6.6l1.2 2H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" /><circle cx="12" cy="13" r="3.5" /></svg>
        {kind === 'photo' ? 'Take a photo with your camera' : 'Take a picture of your signature'}
      </label>

      {img && (
        <>
          <div className="rs-preview">
            <canvas ref={canvas} aria-label={`Preview of your ${noun}`} />
            <p className="hint">Preview at {spec.w} × {spec.h} px</p>
          </div>

          <span className="label" id="rs-fit">How to fit the picture</span>
          <div className="chips" role="radiogroup" aria-labelledby="rs-fit">
            <button type="button" role="radio" aria-checked={fit === 'crop'} className="chip" onClick={() => setFit('crop')}>Crop to fill</button>
            <button type="button" role="radio" aria-checked={fit === 'fit'} className="chip" onClick={() => setFit('fit')}>Fit with white edges</button>
            <button type="button" role="radio" aria-checked={fit === 'stretch'} className="chip" onClick={() => setFit('stretch')}>Stretch</button>
          </div>

          {fit === 'crop' && (
            <div className="rs-sliders">
              <label>Zoom<input type="range" min={1} max={3} step={0.05} value={zoom} onChange={(e) => setZoom(parseFloat(e.target.value))} /></label>
              <label>Move left or right<input type="range" min={0} max={1} step={0.01} value={ox} onChange={(e) => setOx(parseFloat(e.target.value))} /></label>
              <label>Move up or down<input type="range" min={0} max={1} step={0.01} value={oy} onChange={(e) => setOy(parseFloat(e.target.value))} /></label>
            </div>
          )}

          {kind === 'signature' && (
            <label className="rs-check"><input type="checkbox" checked={sharpen} onChange={(e) => setSharpen(e.target.checked)} /> Make the signature darker and clearer</label>
          )}
          {kind === 'photo' && (
            <>
              <label className="rs-check"><input type="checkbox" checked={strip} onChange={(e) => setStrip(e.target.checked)} /> Add name and date below the photo</label>
              {strip && (
                <div className="rs-fields">
                  <label>Name<input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></label>
                  <label>Date<input value={date} maxLength={20} placeholder="DD/MM/YYYY" onChange={(e) => setDate(e.target.value)} /></label>
                </div>
              )}
            </>
          )}

          <div className="actions">
            <button className="btn" onClick={run} disabled={busy || Boolean(specError)}>
              {busy ? 'Working…' : `Resize ${noun}`}
            </button>
          </div>
        </>
      )}

      {error && <p className="error" role="alert">{error}</p>}
      {result && (
        <div className="result" role="status">
          <p className="sizes">{result.w} × {result.h} px · <span className={result.fit ? 'ok' : 'error'}>{kb(result.bytes)}</span></p>
          <p>
            {result.fit
              ? `Your ${noun} is within ${spec.min > 0 ? `${spec.min}–${spec.max} KB` : `${spec.max} KB`}. Nothing was uploaded.`
              : `The ${noun} could not be brought within ${spec.min > 0 ? `${spec.min}–${spec.max} KB` : `${spec.max} KB`} at this pixel size. Try a larger size limit, or use “Fit with white edges” on a plain picture.`}
            {result.padded && ' It was a little under the minimum, so harmless filler was added to reach it.'}
            {' '}Need to compress further? Use <Link href="/compress-to-custom-size">Custom size</Link>.
          </p>
          <a className="btn" href={result.url} download={result.name}>Download {noun}</a>
        </div>
      )}
    </section>
  );
}
