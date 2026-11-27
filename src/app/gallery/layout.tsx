import type { Metadata } from "next";

export const metadata: Metadata = { title: "Gallery", description: "Browse approved SGYA Solution project and infrastructure photography when available." };

export default function GalleryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
