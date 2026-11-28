import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neeraj | Visual Designer",
  description: "Neeraj's portfolio in brand identity, social media design, and digital design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
