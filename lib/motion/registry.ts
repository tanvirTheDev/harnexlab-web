/** One teardown registry so the kill-switch is total (GSAP spec §2.3). */
type Teardown = () => void;
const teardowns = new Set<Teardown>();

export function register(fn: Teardown): void {
  teardowns.add(fn);
}

export function killAllMotion(): void {
  const root = document.documentElement;
  root.classList.remove('motion-on');
  teardowns.forEach((fn) => {
    try {
      fn();
    } catch {
      /* teardown must never throw */
    }
  });
  teardowns.clear();
  root.classList.add('reduced-mode');
}
