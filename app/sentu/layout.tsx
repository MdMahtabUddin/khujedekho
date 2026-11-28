import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Command Center | KhujeDekho",
  robots: { index: false, follow: false },
};

export default function SentuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
