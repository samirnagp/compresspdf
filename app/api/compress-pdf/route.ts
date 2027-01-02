import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { randomUUID } from 'node:crypto';
import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { guard, makeSlots } from '@/lib/limit';
import { MAX_UPLOAD_MB } from '@/lib/tools';

export const runtime = 'nodejs';
const run = promisify(execFile);
const slots = makeSlots(2);

function diagnosticError(error: unknown, tempDir: string) {
  const err = error as NodeJS.ErrnoException & {
    killed?: boolean;
    stderr?: string | Buffer;
    stdout?: string | Buffer;
  };
  const clean = (value: unknown) =>
    String(value ?? '')
      .replaceAll(tempDir, '[temporary-directory]')
      .slice(0, 1200);

  return {
    name: err.name ?? 'Error',
    message: clean(err.message),
    code: err.code ?? null,
    killed: err.killed ?? false,
    stderr: clean(err.stderr),
  };
}

export async function POST(req: Request) {
  const requestId = randomUUID();
  const startedAt = Date.now();
  const log = (event: string, details: Record<string, unknown> = {}) =>
    console.info('[compress-pdf]', JSON.stringify({
      requestId,
      event,
      elapsedMs: Date.now() - startedAt,
      ...details,
    }));

  const blocked = guard(req, 10);
  if (blocked) {
    log('request_blocked', { status: blocked.status });
    return blocked;
  }
  if (!slots.acquire()) {
    log('server_busy');
    return Response.json({ error: 'The server is busy. Please try again in a minute.' }, { status: 503 });
  }

  let dir = '';
  try {
    const form = await req.formData();
    const file = form.get('file');
    const target = Number(form.get('target')) * 1024;
    if (!(file instanceof File) || !(target >= 5 * 1024 && target <= 5120 * 1024)) {
      log('invalid_request');
      return Response.json({ error: 'Choose a PDF and a target size.' }, { status: 400 });
    }
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      log('upload_too_large', { fileSizeBytes: file.size, maxUploadMb: MAX_UPLOAD_MB });
      return Response.json({ error: `File is over ${MAX_UPLOAD_MB}MB.` }, { status: 413 });
    }

    log('request_started', {
      fileSizeBytes: file.size,
      targetBytes: target,
      contentType: file.type || 'unknown',
    });

    const input = Buffer.from(await file.arrayBuffer());
    if (input.subarray(0, 5).toString() !== '%PDF-') {
      log('invalid_pdf_signature');
      return Response.json({ error: 'That file is not a PDF.' }, { status: 422 });
    }

    dir = await mkdtemp(path.join(tmpdir(), 'pdf-'));
    const inPath = path.join(dir, 'in.pdf');
    await writeFile(inPath, input);

    // Re-encode embedded color/gray images as JPEG instead of only downsampling.
    // This helps PDFs whose images are already below the old DPI threshold.
    // Text and vector paths remain vector; image quality is reduced in measured stages.
    const attempts = [
      { dpi: 150, jpegQuality: 85 },
      { dpi: 120, jpegQuality: 75 },
      { dpi: 100, jpegQuality: 65 },
      { dpi: 72, jpegQuality: 55 },
    ];
    const deadline = Date.now() + 90_000;
    let best: Buffer | null = null;

    for (const { dpi, jpegQuality } of attempts) {
      if (Date.now() > deadline) {
        log('processing_deadline_reached', { dpi, jpegQuality, bestSizeBytes: best?.length ?? null });
        break;
      }

      const outPath = path.join(dir, `out-${dpi}-q${jpegQuality}.pdf`);
      const attemptStartedAt = Date.now();
      log('ghostscript_attempt_started', { dpi, jpegQuality });

      try {
        await run('gs', [
          '-sDEVICE=pdfwrite', '-dCompatibilityLevel=1.4', '-dNOPAUSE', '-dQUIET', '-dBATCH', '-dSAFER',
          '-dAutoFilterColorImages=false', '-dColorImageFilter=/DCTEncode',
          '-dAutoFilterGrayImages=false', '-dGrayImageFilter=/DCTEncode',
          `-dJPEGQ=${jpegQuality}`, '-dPassThroughJPEGImages=false',
          '-dDownsampleColorImages=true', `-dColorImageResolution=${dpi}`,
          '-dDownsampleGrayImages=true', `-dGrayImageResolution=${dpi}`,
          '-dDownsampleMonoImages=true', `-dMonoImageResolution=${dpi}`,
          `-sOutputFile=${outPath}`, inPath,
        ], { timeout: 30_000, cwd: dir, env: { PATH: process.env.PATH ?? '', NODE_ENV: 'production' }, maxBuffer: 1024 * 1024 });
      } catch (error) {
        log('ghostscript_attempt_failed', {
          dpi,
          jpegQuality,
          attemptDurationMs: Date.now() - attemptStartedAt,
          error: diagnosticError(error, dir),
        });
        throw error;
      }

      const out = await readFile(outPath);
      log('ghostscript_attempt_succeeded', {
        dpi,
        jpegQuality,
        attemptDurationMs: Date.now() - attemptStartedAt,
        outputSizeBytes: out.length,
      });

      if (out.length <= target) {
        best = out;
        log('compression_target_met', { dpi, jpegQuality, outputSizeBytes: out.length, targetBytes: target });
        return new Response(out, { headers: { 'Content-Type': 'application/pdf', 'X-Fit': '1' } });
      }

      if (!best) {
        best = out;
      } else {
        const savingRatio = (best.length - out.length) / best.length;
        if (savingRatio >= 0.01) {
          best = out;
        } else {
          log('stopping_negligible_savings', {
            dpi,
            jpegQuality,
            previousBestSizeBytes: best.length,
            currentSizeBytes: out.length,
            savingRatio,
          });
          break;
        }
      }
    }

    if (!best) {
      log('no_compressed_output');
      return Response.json({ error: 'Could not compress that PDF in time.' }, { status: 422 });
    }

    log('target_not_met', { bestSizeBytes: best.length, targetBytes: target });
    return new Response(best, { headers: { 'Content-Type': 'application/pdf', 'X-Fit': '0' } });
  } catch (error) {
    log('compression_failed', { error: diagnosticError(error, dir) });
    return Response.json({ error: 'Could not compress that PDF.' }, { status: 422 });
  } finally {
    slots.release();
    if (dir) await rm(dir, { recursive: true, force: true });
    log('request_finished');
  }
}
