import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Inter, Caveat } from "next/font/google";
import { getSiteUrl, seo } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: seo.title,
    template: "%s | Senyawa Berlabuh — Daniel & Kaylila",
  },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: "Kabinet Senyawa Berlabuh — Daniel & Kaylila",
  authors: [
    { name: "Daniel Lamganda Tua Gultom" },
    { name: "Kaylila Alexandra Nesta" },
  ],
  creator: "Kabinet Senyawa Berlabuh — Daniel & Kaylila",
  category: "Pendidikan",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    locale: "id_ID",
    type: "website",
    url: "/",
    siteName: "Kabinet Senyawa Berlabuh — Daniel & Kaylila",
    images: [seo.image],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.image.url],
  },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/png" }],
    apple: [{ url: "/favicon.ico", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
       className={`${inter.variable} ${instrumentSerif.variable} ${caveat.variable} motion`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.documentElement.dataset.theme=s;var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;}}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
