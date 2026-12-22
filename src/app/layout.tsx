import localFont from "next/font/local";
import "./globals.css";

const dm = localFont({src:"./dm.woff2",weight:"400 700"});
export const metadata = {
  title: "Neeraj Sudheer — Founder & CEO of Trend-Ads",
  description: "Personal branding, creative direction and digital marketing for founders and their businesses.",
};
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body className={dm.className}>{children}</body></html>;
}
