import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Taza Tibia | A Little Cup of Comfort",
    template: "%s | Taza Tibia",
  },
  description:
    "A cosy little corner for freshly brewed coffee, comforting food and conversations that last a little longer.",
  openGraph: {
    title: "Taza Tibia | A Little Cup of Comfort",
    description:
      "Freshly brewed coffee, comforting food and warm company in Fort Kochi.",
    type: "website",
    siteName: "Taza Tibia",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taza Tibia | A Little Cup of Comfort",
    description:
      "Freshly brewed coffee, comforting food and warm company in Fort Kochi.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>
        <AppProvider>
          <Header />
          <ScrollReveal />
          {children}
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
