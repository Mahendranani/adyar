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
    { name: t("Home", "ಮುಖಪುಟ"), href: "/" },
    { name: t("History", "ಇತಿಹಾಸ"), href: "/history" },
    { name: t("Poojas & Sevas", "ಸೇವೆಗಳು"), href: "/poojas" },
  ];

  const rightLinks = [
    { name: t("Festivals", "ಹಬ್ಬಗಳು"), href: "/#festivals" },
    { name: t("Gallery", "ಚಿತ್ರಸಂಪುಟ"), href: "/gallery" },
    { name: t("Donation", "ದೇಣಿಗೆ"), href: "/donation" },
    { name: t("Contact", "ಸಂಪರ್ಕ"), href: "/contact" },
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                className={`text-sm tracking-wide uppercase font-medium hover:text-[var(--color-saffron)] transition-colors ${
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
              <span className="text-xl md:text-2xl font-serif font-bold tracking-wider mt-1 text-center leading-none uppercase">
                {t("Veeranjaneya", "ವೀರಾಂಜನೇಯ")}
              </span>
            </Link>
          </div>

          {/* Desktop Right Links */}
          <div className="hidden md:flex items-center space-x-6">
            {rightLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm tracking-wide uppercase font-medium hover:text-[var(--color-saffron)] transition-colors ${
                  pathname === link.href ? "text-[var(--color-saffron)]" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Language Toggle Desktop */}
            <button
              onClick={toggleLanguage}
              className="ml-4 px-3 py-1 rounded-full border border-[var(--color-saffron)] text-xs font-bold text-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-white transition-all duration-300 flex items-center gap-1"
            >
              <span>{language === 'en' ? 'ಕನ್ನಡ' : 'ENGLISH'}</span>
            </button>
          </div>

          {/* Language Toggle Mobile (Outside) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleLanguage}
              className="p-1 px-2 rounded-lg border border-[var(--color-saffron)]/30 text-[var(--color-saffron)] flex flex-col items-center leading-none"
              aria-label="Switch Language"
            >
              <span className="text-[10px] font-bold mb-0.5">
                {language === 'en' ? 'ಕನ್ನಡ' : 'ENG'}
              </span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
            </button>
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
              className={`text-base font-medium uppercase tracking-wider py-2 ${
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
