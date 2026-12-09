// components/AnimatedBrandLink.tsx - The "KhujeDekho" parent-brand word in a
// sub-brand hero sub-line: links back to the main homepage, and its colour
// slowly cycles through a premium palette (see .brand-cycle-link in globals.css).

import Link from "next/link";

export function AnimatedBrandLink() {
  return (
    <Link
      href="/"
      className="brand-cycle-link"
      aria-label="KhujeDekho — মূল হোমপেজে ফিরে যান"
      title="KhujeDekho — মূল হোমপেজ"
    >
      KhujeDekho
    </Link>
  );
}
