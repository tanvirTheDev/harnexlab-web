'use client';

import { useState } from 'react';
import { ChipRow, FilterChipButton } from '@/components/ds';
import { VideoModal } from '@/components/ds/VideoModal';

const CHIPS = ['All', 'AI & Automation', 'Web & SaaS', 'Mobile', 'Enterprise', 'Cloud & Security'];

export function ChipDemo() {
  const [active, setActive] = useState('All');
  return (
    <>
      <ChipRow label="Demo filter chips">
        {CHIPS.map((c) => (
          <FilterChipButton key={c} pressed={active === c} onClick={() => setActive(c)} count={c === 'All' ? 6 : undefined}>
            {c}
          </FilterChipButton>
        ))}
      </ChipRow>
      <p className="note" aria-live="polite" style={{ marginBlockStart: 12 }}>
        Showing: {active}
      </p>
    </>
  );
}

export function ModalDemos() {
  return (
    <div className="row">
      <VideoModal
        triggerLabel="[Member name] intro"
        title="Meet [Member name]"
        subtitle="[Role] · [__] years · intro video with sound (30–60 s)"
        transcript="[Full transcript text renders here in HTML: present with JS off, crawlable, and the accessible equivalent of the video.]"
        profileHref="/lab/[member-slug]"
      />
      <button type="button" className="modal-trigger" disabled>
        <span className="play" aria-hidden="true">▶</span>No video yet
      </button>
    </div>
  );
}
