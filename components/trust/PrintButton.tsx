'use client';

export function PrintButton() {
  return (
    <button type="button" className="btn btn--glass sec-print" onClick={() => window.print()}>
      Print this page
    </button>
  );
}
