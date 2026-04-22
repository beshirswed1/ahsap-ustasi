import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import SiteDataProvider from "@/components/SiteDataProvider";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["700", "900"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahşap Usta | Marangozluk Atölyesi",
  description:
    "Mutfak dolabı, kapı, mobilya ve özel ahşap tasarım. 20 yıllık deneyim ile kaliteli marangozluk hizmeti. Bursa, Türkiye.",
  keywords: [
    "marangoz",
    "ahşap",
    "mutfak dolabı",
    "kapı",
    "mobilya",
    "Bursa",
    "marangozluk",
  ],
  openGraph: {
    title: "Ahşap Usta | Marangozluk Atölyesi",
    description:
      "Evinize özel ahşap dokunuş. Mutfak dolabından mobilyaya her işi titizlikle yapıyoruz.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body overflow-x-hidden">
        <SiteDataProvider>{children}</SiteDataProvider>
      </body>
    </html>
  );
}
