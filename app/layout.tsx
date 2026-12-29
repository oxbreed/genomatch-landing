import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import JsonLd from "./components/JsonLd";
import ScdNewsTicker from "./components/ScdNewsTicker";
import { siteGraphJsonLd } from "@/lib/seo/json-ld";
import { rootMetadata } from "@/lib/seo/metadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = rootMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={siteGraphJsonLd()} />
        <div role="note" className="px-4 py-2 text-center text-xs font-medium" style={{ background: "#FAF8F5", color: "#8A1932", borderBottom: "1px solid rgba(200,16,46,0.12)" }}>
          Coming soon. Product features described here refer to our planned public release.
        </div>
        {children}
        <Suspense fallback={null}>
          <ScdNewsTicker />
        </Suspense>
      </body>
    </html>
  );
}
