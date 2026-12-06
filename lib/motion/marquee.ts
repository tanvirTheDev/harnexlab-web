import { $, $$, type Ctx } from './util';
import { register } from './registry';

/** M7. Team marquee (fine pointer + motion-on). Pause: hover, focus-within, and a visible button (WCAG 2.2.2). */
export function marquee({ gsap, gate }: Ctx): void {
  const btn = $<HTMLButtonElement>('[data-team-pause]');
  const rows = $$('.marquee-row[data-marquee-row]');
  if (!gate.marquee || !rows.length) return;
  let userPaused = false;
  const tweens: gsap.core.Tween[] = [];
  const undo: (() => void)[] = [];

  const resume = (row: HTMLElement, tw: gsap.core.Tween) => {
    if (!userPaused && !row.matches(':hover') && !row.matches(':focus-within')) tw.resume();
  };

  rows.forEach((row, idx) => {
    const originals = [...row.children] as HTMLElement[];
    const track = document.createElement('div');
    track.className = 'mq-track';
    originals.forEach((c) => track.appendChild(c));
    const clones = originals.map((c) => {
      const k = c.cloneNode(true) as HTMLElement;
      k.setAttribute('aria-hidden', 'true');
      k.setAttribute('tabindex', '-1');
      k.querySelectorAll('a,button').forEach((n) => n.setAttribute('tabindex', '-1'));
      return k;
    });
    clones.forEach((k) => track.appendChild(k));
    row.appendChild(track);
    row.classList.add('is-marquee');
    const dist = (track.children[originals.length] as HTMLElement).offsetLeft - (track.children[0] as HTMLElement).offsetLeft;
    const D = Math.min(60, Math.max(40, dist / 40));
    const leftward = idx % 2 === 0;
    const tw = leftward
      ? gsap.to(track, { x: -dist, duration: D, ease: 'none', repeat: -1 })
      : gsap.fromTo(track, { x: -dist }, { x: 0, duration: D, ease: 'none', repeat: -1 });
    tweens.push(tw);
    const enter = () => tw.pause();
    const leave = () => resume(row, tw);
    row.addEventListener('mouseenter', enter);
    row.addEventListener('mouseleave', leave);
    row.addEventListener('focusin', enter);
    row.addEventListener('focusout', () => queueMicrotask(leave));
    undo.push(() => {
      tw.kill();
      row.removeEventListener('mouseenter', enter);
      row.removeEventListener('mouseleave', leave);
      row.classList.remove('is-marquee');
      clones.forEach((k) => k.remove());
      originals.forEach((c) => row.appendChild(c));
      track.remove();
    });
  });

  const toggle = () => {
    userPaused = !userPaused;
    if (btn) {
      btn.setAttribute('aria-pressed', String(userPaused));
      btn.textContent = userPaused ? '▶ Play rows' : '⏸ Pause rows';
    }
    rows.forEach((row, i) => (userPaused ? tweens[i]?.pause() : tweens[i] && resume(row, tweens[i]!)));
  };
  btn?.addEventListener('click', toggle);
  register(() => {
    btn?.removeEventListener('click', toggle);
    undo.forEach((f) => f());
    if (btn) {
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = '⏸ Pause rows';
    }
  });
}
