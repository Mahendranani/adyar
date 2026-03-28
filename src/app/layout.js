import "./globals.css";
import { Poppins, Cute_Font } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FlashPage from "@/components/FlashPage";
import { LanguageProvider } from "@/context/LanguageContext";

const poppins = Poppins({
  subsets: ["latin", "kannada", "devanagari"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const cuteFont = Cute_Font({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cute-latin",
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
    <html lang="en" className={`scroll-smooth ${poppins.variable} ${cuteFont.variable}`}>
      <body className={`${poppins.className} antialiased min-h-screen flex flex-col`}>
        <LanguageProvider>
          <FlashPage />
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
