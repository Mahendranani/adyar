"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const leftLinks = [
    { name: t("Home", "ಮುಖಪುಟ", "मुख्यपृष्ठ"), href: "/" },
    { name: t("History", "ಇತಿಹಾಸ", "इतिहास"), href: "/history" },
    { name: t("Discover", "ಶೋಧಿಸಿ", "खोजें"), href: "/discover" },
    { name: t("Poojas & Sevas", "ಸೇವೆಗಳು", "पूजा और सेवा"), href: "/poojas" },
    { name: t("Festivals", "ಹಬ್ಬಗಳು", "त्यौहार"), href: "/#festivals" },
  ];

  const rightLinks = [
    { name: t("Gallery", "ಚಿತ್ರಸಂಪುಟ", "गैलरी"), href: "/gallery" },
    { name: t("Donation", "ದೇಣಿಗೆ", "दान"), href: "/donation" },
    { name: t("Contact", "ಸಂಪರ್ಕ", "संपर्क"), href: "/contact" },
    { name: t("How to Reach", "ತಲುಪುವುದು ಹೇಗೆ", "कैसे पहुँचें"), href: "/how-to-reach" },
  ];

  const allLinks = [...leftLinks, ...rightLinks];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3 text-[var(--color-text-dark)]"
          : "bg-white/90 backdrop-blur-sm border-b border-[var(--color-saffron)]/10 py-4 text-[var(--color-text-dark)]"
      }`}
    >
      <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between md:justify-center items-center">
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="focus:outline-none"
              aria-label="Toggle Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>

          {/* Desktop Left Links */}
          <div className="hidden md:flex items-center space-x-6">
            {leftLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm uppercase font-medium hover:text-[var(--color-saffron)] transition-colors ${
                  pathname === link.href ? "text-[var(--color-saffron)]" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Center Logo Area */}
          <div className="flex-1 md:flex-none flex justify-center md:px-12">
            <Link href="/" className="flex flex-col items-center group">
              <div className={`text-3xl transition-colors duration-300 ${isScrolled ? 'text-[var(--color-gold)]' : 'text-[var(--color-saffron)]'}`}>
                ॐ
              </div>
              <span className="text-xl md:text-2xl font-serif font-bold  mt-1 text-center leading-none uppercase">
                {t("Veeranjaneya", "ವೀರಾಂಜನೇಯ", "वीरान्जनेय")}
              </span>
            </Link>
          </div>

          {/* Desktop Right Links */}
          <div className="hidden md:flex items-center space-x-6">
            {rightLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm uppercase font-medium hover:text-[var(--color-saffron)] transition-colors ${
                  pathname === link.href ? "text-[var(--color-saffron)]" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Language Toggle Desktop */}
            <div className="ml-4 flex bg-gray-100/50 rounded-full p-1 border border-[var(--color-saffron)]/10">
              {['en', 'kn', 'hi'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => toggleLanguage(lang)}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all duration-300 ${
                    language === lang
                      ? "bg-[var(--color-saffron)] text-white shadow-md scale-105"
                      : "text-gray-500 hover:text-[var(--color-saffron)]"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Language Toggle Mobile (Outside) */}
          <div className="md:hidden flex items-center ml-2">
            <div className="flex bg-gray-100/50 rounded-full p-0.5 border border-[var(--color-saffron)]/10">
              {['en', 'kn', 'hi'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => toggleLanguage(lang)}
                  className={`px-2 py-1 rounded-full text-[9px] font-bold transition-all duration-300 ${
                    language === lang
                      ? "bg-[var(--color-saffron)] text-white shadow-md"
                      : "text-gray-500"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-xl transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 border-t border-gray-100" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-4 py-8 space-y-4 text-center">
          {allLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-base font-medium uppercase py-2 ${
                pathname === link.href ? "text-[var(--color-saffron)]" : "text-gray-800"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
