import "./globals.css";
import { Poppins, Cute_Font, Noto_Sans_Kannada, Inter } from "next/font/google";
import LayoutWrapper from "@/components/LayoutWrapper";
import { LanguageProvider } from "@/context/LanguageContext";

const poppins = Poppins({
  subsets: ["latin", "devanagari"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cuteFont = Cute_Font({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cute-latin",
});

const notoSansKannada = Noto_Sans_Kannada({
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-noto-kannada",
  subsets: ["kannada"],
});

export const metadata = {
  title: "Adyar Sri Veeranjaneya Swamy Temple",
  description: "A Sacred Center of Devotion, Strength, and Spiritual Harmony",
  icons: {
    icon: '/images/logo/hanumanlogo.webp',
    shortcut: '/images/logo/hanumanlogo.webp',
    apple: '/images/logo/hanumanlogo.webp',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${poppins.variable} ${inter.variable} ${cuteFont.variable} ${notoSansKannada.variable}`}>
      <body className={`${poppins.className} antialiased min-h-screen flex flex-col`}>
        <LanguageProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </LanguageProvider>
      </body>
    </html>
  );
}
