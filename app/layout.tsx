import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Hanzi Companion — Your Chinese Journey",
  description: "A friendly, structured Mandarin learning companion."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
