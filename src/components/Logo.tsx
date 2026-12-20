/** A tilted cursive "H" written in a single pen motion (no lifts): it writes
 *  itself on load, then the full stop lands. */
export function Logo() {
  return (
    <svg width="52" height="35" viewBox="0 0 72 48" aria-hidden="true" className="signature overflow-visible">
      <path
        pathLength={1}
        d="M7 22 C10 13 20 6 26 8 C25 20 20 33 16 42 C14 46 10 45 11 40 C13 32 28 26 44 24 C49 23 54.5 13 54 7 C53.8 3.5 51.2 3.5 50.5 7.5 C48.5 20 45 32 42 42 C41.3 45.5 44.5 45.5 48 43"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="signature__dot" cx="55.5" cy="41" r="3.4" fill="var(--hot)" />
    </svg>
  )
}
