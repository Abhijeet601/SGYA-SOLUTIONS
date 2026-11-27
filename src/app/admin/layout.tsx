import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin setup",
  description: "Administrative setup for SGYA Solution.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
