import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Owner Dashboard | KhujeDekho",
  robots: { index: false, follow: false },
};

export default function OwnerDashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
