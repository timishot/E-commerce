import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Header from "@/components/Header";
import "./globals.css";

const slab = localFont({ src: "./fonts/HeptaSlab.woff2", weight: "1 900", variable: "--slab" });
const sans = localFont({ src: "./fonts/InstrumentSans.woff2", weight: "400 700", variable: "--sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://e-commerce-eight-eta-47.vercel.app"),
  title: { default: "Cara, shirts from quiet to loud", template: "%s | Cara" },
  description: "One rail of shirts, hung from the quietest to the loudest. Turn the volume up until you find yours.",
};

export const viewport: Viewport = { themeColor: "#dfe6ea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${slab.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="footer">
          <p>Shirts from quiet to loud.</p>
          <nav aria-label="More">
            <Link href="/">The rail</Link>
            <Link href="/journal">Journal</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}
