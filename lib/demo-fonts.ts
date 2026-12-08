import { Amiri, Cormorant_Garamond, Jost } from "next/font/google";

export const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--demo-font-arabic",
});

export const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--demo-font-serif",
});

export const jost = Jost({
  subsets: ["latin"],
  display: "swap",
  variable: "--demo-font-sans",
});

/** Applied on the document so every screen can use the font variables. */
export const demoFontVariables = [
  amiri.variable,
  cormorantGaramond.variable,
  jost.variable,
].join(" ");
