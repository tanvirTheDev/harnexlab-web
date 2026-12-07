import { MotionScope } from '@/components/motion/MotionScope';

/** Remounts per route. MotionScope must stay FIRST: React cleans up siblings in order, so motion is undone before the page's sections are removed. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MotionScope />
      {children}
    </>
  );
}
