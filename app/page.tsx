import type { Metadata, Viewport } from "next";
import { demoFontVariables } from "@/lib/demo-fonts";
import { RawaYahyaExperience } from "./RawaYahyaExperience";

const title = "روى ويحيى — دعوة زفاف";
const description = "بمشيئة الله، نتشرّف بدعوتكم لمشاركتنا فرحتنا — الجمعة ٢٥ كانون الأول ٢٠٢٦.";

export const metadata: Metadata = {
  title,
  description,
  // Client work, and the details are private until the client says otherwise.
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ar_LB",
    // A designed 1200×630 card (names and date centred, faces below them) at
    // 130 KB — WhatsApp drops the large preview for images over ~300 KB, and
    // crops to a centred square on some phones, which this layout survives.
    images: [
      {
        url: "/invitations/rawa/share-card.jpg",
        width: 1200,
        height: 630,
        alt: "روى ويحيى — الجمعة ٢٥ كانون الأول ٢٠٢٦",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#12100D" };

export default function RawaYahyaPage() {
  // The template's three faces: Amiri for the Arabic, Cormorant and Jost for
  // the Latin seal monogram and Roman date. `(clients)` loads no fonts itself.
  return (
    <div className={demoFontVariables}>
      <RawaYahyaExperience />
    </div>
  );
}
