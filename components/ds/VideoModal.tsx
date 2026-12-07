'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cx } from './cx';

export type VideoModalProps = {
  triggerLabel: ReactNode;
  title: string;
  subtitle?: string;
  /** Sound video. Never autoplays; player mounts only after open and is destroyed on close. */
  src?: string;
  poster?: string;
  captionsSrc?: string; // VTT is mandatory for real videos
  transcript: ReactNode;
  profileHref?: string;
  triggerClassName?: string;
};

/** Native <dialog>: focus trap, Esc, inert background and focus-return come from the platform. */
export function VideoModal({ triggerLabel, title, subtitle, src, poster, captionsSrc, transcript, profileHref, triggerClassName }: VideoModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => {
      setOpen(false);
      setPlaying(false);
    };
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  function show() {
    setOpen(true);
    ref.current?.showModal();
  }
  function onScrimClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === ref.current) ref.current?.close();
  }
  function togglePause() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  }

  return (
    <>
      <button type="button" className={cx('modal-trigger', triggerClassName)} onClick={show} aria-haspopup="dialog">
        <span className="play" aria-hidden="true">
          ▶
        </span>
        {triggerLabel}
      </button>
      <dialog ref={ref} className="modal-dialog" aria-labelledby={titleId} onClick={onScrimClick}>
        <div className="modal__head">
          <div>
            <div className="modal__title" id={titleId}>
              {title}
            </div>
            {subtitle && <div className="modal__subtitle">{subtitle}</div>}
          </div>
          <button type="button" className="modal__close" aria-label="Close video" autoFocus onClick={() => ref.current?.close()}>
            ✕
          </button>
        </div>
        <div className="modal__video">
          {open && src ? (
            <video ref={videoRef} controls playsInline preload="metadata" poster={poster} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
              <source src={src} />
              {captionsSrc && <track kind="captions" src={captionsSrc} srcLang="en" label="English" default />}
            </video>
          ) : (
            <span>
              [Video player. Explicit play, never autoplay.]
              <br />
              <span style={{ letterSpacing: 0, textTransform: 'none', fontSize: 11 }}>Subtitles: VTT track mandatory, on by default.</span>
            </span>
          )}
        </div>
        <div className="modal__controls">
          <button type="button" className="btn-pause" onClick={togglePause} disabled={!src} aria-pressed={src ? !playing : undefined}>
            {playing ? '❚❚ Pause' : '▶ Play'}
          </button>
          <span>{captionsSrc ? 'CC on · volume is user-controlled' : 'Volume is user-controlled'}</span>
        </div>
        <div className="modal__transcript">
          <strong>Transcript</strong>
          {transcript}
        </div>
        {profileHref && (
          <a className="modal__member-link" href={profileHref}>
            View full profile →
          </a>
        )}
      </dialog>
    </>
  );
}
