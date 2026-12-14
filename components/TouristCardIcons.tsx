// components/TouristCardIcons.tsx - SVG sprite for the icons repeated on
// every GhureDekho place card. Rendering each lucide icon inline repeated
// the same path data ~24x per page (~130 KB of the tourist page HTML);
// a single <symbol> sprite + <use> references keep the exact same look
// with a much lighter document. Icon paths: lucide (ISC license).

export type TouristCardIconName =
  | "heart"
  | "share-2"
  | "check"
  | "plus"
  | "scale"
  | "timer"
  | "map-pin"
  | "calendar"
  | "ticket"
  | "compass"
  | "navigation"
  | "palmtree"
  | "mountain"
  | "waves"
  | "landmark"
  | "leaf"
  | "sparkles";

/** Hidden sprite; render once near the top of the tourist page. */
export function TouristCardIconSprite() {
  return (
    <svg aria-hidden="true" className="hidden">
      <symbol id="tc-heart" viewBox="0 0 24 24">
        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
      </symbol>
      <symbol id="tc-share-2" viewBox="0 0 24 24">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
        <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
      </symbol>
      <symbol id="tc-check" viewBox="0 0 24 24">
        <path d="M20 6 9 17l-5-5" />
      </symbol>
      <symbol id="tc-plus" viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      </symbol>
      <symbol id="tc-scale" viewBox="0 0 24 24">
        <path d="M12 3v18" />
        <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" />
        <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />
        <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" />
        <path d="M7 21h10" />
      </symbol>
      <symbol id="tc-timer" viewBox="0 0 24 24">
        <line x1="10" x2="14" y1="2" y2="2" />
        <line x1="12" x2="15" y1="14" y2="11" />
        <circle cx="12" cy="14" r="8" />
      </symbol>
      <symbol id="tc-map-pin" viewBox="0 0 24 24">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle cx="12" cy="10" r="3" />
      </symbol>
      <symbol id="tc-calendar" viewBox="0 0 24 24">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
      </symbol>
      <symbol id="tc-ticket" viewBox="0 0 24 24">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M13 5v2" />
        <path d="M13 17v2" />
        <path d="M13 11v2" />
      </symbol>
      <symbol id="tc-compass" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
      </symbol>
      <symbol id="tc-navigation" viewBox="0 0 24 24">
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
      </symbol>
      <symbol id="tc-palmtree" viewBox="0 0 24 24">
        <path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4" />
        <path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3" />
        <path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35" />
        <path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14" />
      </symbol>
      <symbol id="tc-mountain" viewBox="0 0 24 24">
        <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
      </symbol>
      <symbol id="tc-waves" viewBox="0 0 24 24">
        <path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />
        <path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />
        <path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />
      </symbol>
      <symbol id="tc-landmark" viewBox="0 0 24 24">
        <path d="M10 18v-7" />
        <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
        <path d="M14 18v-7" />
        <path d="M18 18v-7" />
        <path d="M3 22h18" />
        <path d="M6 18v-7" />
      </symbol>
      <symbol id="tc-leaf" viewBox="0 0 24 24">
        <path d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20" />
        <path d="M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13" />
      </symbol>
      <symbol id="tc-sparkles" viewBox="0 0 24 24">
        <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
        <path d="M20 2v4" />
        <path d="M22 4h-4" />
        <circle cx="4" cy="20" r="2" />
      </symbol>
    </svg>
  );
}

/** Drop-in replacement for a lucide icon inside repeated cards. */
export function TouristCardIcon({ name, className }: { name: TouristCardIconName; className?: string }) {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <use href={`#tc-${name}`} />
    </svg>
  );
}
