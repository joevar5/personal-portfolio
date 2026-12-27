import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Mono, Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/content";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: "600", variable: "--font-display" });
const text = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-text" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = { title: site.title, description: site.description };
export const viewport: Viewport = { themeColor: "#05201d", colorScheme: "light" };

// Runs before paint so the ring's opening animation plays once per visit.
const introOnce = `try{var s=sessionStorage;if(s.getItem('ring'))document.documentElement.classList.add('seen');else s.setItem('ring','1')}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introOnce }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
