import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { demoFontVariables } from "@/lib/demo-fonts";
import { getPageUrl } from "@/lib/site";
import "./globals.css";

const title = "مروى ويحيى — دعوة خطبة";
const description =
  "بمشيئة الله، نتشرّف بدعوتكم لمشاركتنا فرحتنا — الجمعة ٢٥ كانون الأول ٢٠٢٦.";

export const metadata: Metadata = {
  metadataBase: new URL(getPageUrl()),
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ar_LB",
    images: [
      {
        url: "/invitations/rawa/share-card-v2.jpg",
        width: 1200,
        height: 630,
        alt: "مروى ويحيى — الجمعة ٢٥ كانون الأول ٢٠٢٦",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#12100D",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={demoFontVariables}>
      <body>{children}</body>
    </html>
  );
}
