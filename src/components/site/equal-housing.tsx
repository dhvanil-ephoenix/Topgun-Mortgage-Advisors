/** Equal Housing Opportunity mark (house with equals sign). */
export function EqualHousingIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none">
      <path d="M24 5 4 20h5v22h30V20h5L24 5Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M16 26h16M16 33h16" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
    </svg>
  );
}
