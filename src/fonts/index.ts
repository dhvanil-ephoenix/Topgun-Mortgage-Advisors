import localFont from "next/font/local";

// Self-hosted variable fonts, all SIL Open Font License 1.1 (see *-OFL.txt).

/** Display face. Use with `font-display`; width axis 62–125 drives condensed headlines. */
export const archivo = localFont({
  src: "./Archivo-Variable.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

/** Body face. */
export const geist = localFont({
  src: "./Geist-Variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

/** HUD / data face: NMLS numbers, captions, labels. */
export const geistMono = localFont({
  src: "./GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const fontVariables = `${archivo.variable} ${geist.variable} ${geistMono.variable}`;
