"use client";

/** Opens the browser's print dialog; the page's print styles keep just the score. */
export default function PrintButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      Print
    </button>
  );
}
