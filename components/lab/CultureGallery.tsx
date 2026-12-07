'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ImageAsset } from '@/content/media';

/**
 * L3. Masonry (CSS columns) of real buttons → native <dialog> lightbox.
 * Keyboard complete: focus trap + Esc come from <dialog>; ← → step through; focus returns to the opened tile.
 * Captions = the alt text, so the lightbox never shows anything screen readers did not get.
 */
export function CultureGallery({ photos }: { photos: ImageAsset[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const step = useCallback((d: number) => setI((v) => (v === null ? v : (v + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const dl = ref.current;
    if (!dl) return;
    const onClose = () => {
      setI(null);
      opener.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    dl.addEventListener('close', onClose);
    dl.addEventListener('keydown', onKey);
    return () => {
      dl.removeEventListener('close', onClose);
      dl.removeEventListener('keydown', onKey);
    };
  }, [step]);

  const open = (k: number, el: HTMLButtonElement) => {
    opener.current = el;
    setI(k);
    ref.current?.showModal();
  };
  const cur = i === null ? null : photos[i]!;

  return (
    <>
      <ul className="lab-masonry" role="list">
        {photos.map((p, k) => (
          <li key={p.src} className="lab-masonry__item">
            <button type="button" className="lab-masonry__btn" onClick={(e) => open(k, e.currentTarget)} aria-label={`Open photo: ${p.alt}`}>
              <Image src={p.src} alt="" width={p.width} height={p.height} sizes="(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 300px" />
              <span className="lab-masonry__zoom" aria-hidden="true">
                ⤢
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={ref} className="lightbox" aria-label="Culture photos" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        {cur && (
          <figure className="lightbox__fig">
            <Image src={cur.src} alt={cur.alt} width={cur.width} height={cur.height} sizes="90vw" className="lightbox__img" />
            <figcaption>
              <span>{cur.alt}</span>
              <span className="lightbox__count">
                {i! + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => step(-1)} aria-label="Previous photo">
          ←
        </button>
        <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => step(1)} aria-label="Next photo">
          →
        </button>
        <button type="button" className="lightbox__close" onClick={() => ref.current?.close()} aria-label="Close" autoFocus>
          ✕
        </button>
      </dialog>
    </>
  );
}
