'use client';
import { useRef, useState } from 'react';
import { ADSENSE_CLIENT } from '@/lib/site';

type FC = { callbackQueue?: Array<Record<string, () => void>>; showRevocationMessage?: () => void };

export default function PrivacySettings() {
  const [note, setNote] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  if (!ADSENSE_CLIENT) return null;

  const open = () => {
    setNote('');
    if (timer.current) clearTimeout(timer.current);
    const w = window as unknown as { googlefc?: FC };
    w.googlefc = w.googlefc || {};
    w.googlefc.callbackQueue = w.googlefc.callbackQueue || [];
    w.googlefc.callbackQueue.push({
      CONSENT_DATA_READY: () => {
        if (timer.current) clearTimeout(timer.current);
        w.googlefc?.showRevocationMessage?.();
      },
    });
    // If Google's consent tool never answers, tell the visitor instead of doing nothing.
    timer.current = setTimeout(() => {
      setNote('No privacy choices are available here. This can happen if your region has no consent message, or if your browser or an extension blocks Google scripts.');
    }, 2500);
  };

  return (
    <>
      <button type="button" className="linkbtn" onClick={open}>Privacy settings</button>
      {note && <span className="privacy-note" role="status">{note}</span>}
    </>
  );
}
