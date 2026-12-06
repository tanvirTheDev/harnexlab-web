'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { primaryNav } from '@/content/site';
import { SiteHeader } from './Header';
import { MobileMenu } from './MobileMenu';

const COMPACT_AT = 80; // px scrolled before the bar goes 80 → 56 (instant switch)
const HIDE_AFTER = 400; // px scrolled before scrolling down hides the bar
const REVEAL_DELTA = 8; // px of upward scroll that reveals it

type LenisLike = { stop: () => void; start: () => void };
const lenis = () => (window as unknown as { __hlLenis?: LenisLike }).__hlLenis;

/**
 * Production header. Scroll state is applied with classList (no React re-render), so it never
 * fights React's className and costs no layout: <main> reserves the space. Pure CSS owns the motion.
 */
export function HeaderShell() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);

  const section = primaryNav.find((n) => pathname === n.href || pathname.startsWith(n.href + '/'))?.href;

  // compact / hide-down / reveal-up
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    let lastY = window.scrollY;
    let dir = 0;
    let anchor = lastY;
    let hidden = false;
    let raf = 0;
    const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('reduced-mode');
    const setHidden = (v: boolean) => {
      if (v === hidden) return;
      hidden = v;
      header.classList.toggle('site-header--hidden', v);
    };
    const update = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      const compact = y >= COMPACT_AT;
      header.classList.toggle('site-header--compact', compact);
      const dy = y - lastY;
      if (dy !== 0) {
        const d = dy > 0 ? 1 : -1;
        if (d !== dir) {
          dir = d;
          anchor = lastY;
        }
        if (reduced() || root.classList.contains('menu-open')) setHidden(false);
        else if (y < COMPACT_AT) setHidden(false);
        else if (d > 0 && compact && y > HIDE_AFTER) setHidden(true);
        else if (d < 0 && Math.abs(y - anchor) >= REVEAL_DELTA) setHidden(false);
      }
      lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // mobile menu: native <dialog> gives the focus trap, Esc and focus return
  const openMenu = useCallback(() => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    d.showModal();
    document.documentElement.classList.add('menu-open');
    lenis()?.stop();
    setExpanded(true);
  }, []);
  const closeMenu = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      document.documentElement.classList.remove('menu-open');
      lenis()?.start();
      setExpanded(false);
    };
    d.addEventListener('close', onClose);
    const mq = matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && d.open && d.close();
    mq.addEventListener('change', onMq);
    return () => {
      d.removeEventListener('close', onClose);
      mq.removeEventListener('change', onMq);
    };
  }, []);

  // navigating closes the menu
  useEffect(() => {
    if (dialogRef.current?.open) dialogRef.current.close();
  }, [pathname]);

  return (
    <>
      <SiteHeader fixed current={section} headerRef={headerRef} triggerRef={triggerRef} onMenuOpen={openMenu} menuExpanded={expanded} />
      <MobileMenu dialogRef={dialogRef} onClose={closeMenu} onNavigate={(e) => (e.target as HTMLElement).closest('a') && closeMenu()} />
    </>
  );
}
