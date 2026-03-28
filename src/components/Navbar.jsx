"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.style.overflow = "auto"; // Clean up
    };
  }, []);

  // Categorized Navigation Data for Mobile
  const menuSections = [
    {
      id: "main",
      links: [
        { name: t("Home", "ಮುಖಪುಟ", "मुख्यपृष्ठ"), href: "/" },
        { name: t("History", "ಇತಿಹಾಸ", "इतिहास"), href: "/history" },
        { name: t("Discover Adyar", "ಅಡ್ಯಾರ್ ಅನ್ವೇಷಿಸಿ", "अड्यार की खोज"), href: "/discover" },
        { name: t("Poojas & Sevas", "ಸೇವೆಗಳು", "पूजा और सेवा"), href: "/poojas" },
        {name: t("Events", "ಕಾರ್ಯಕ್ರಮಗಳು", "कार्यक्रम"), href: "/events"},
        { name: t("Donation", "ದೇಣಿಗೆ", "दान"), href: "/donation" },
      ]
    },
    // {
    //   id: "nearby",
    //   title: t("Nearby Locations", "ಹತ್ತಿರದ ಸ್ಥಳಗಳು", "आस-पास के स्थान"),
    //   links: [
    //     { name: t("Mahalingeshwara Temple", "ಮಹಾಲಿಂಗೇಶ್ವರ ದೇವಾಲಯ", "महालिंगेश्वर मंदिर"), href: "/discover#mahalingeshwara" },
    //     { name: t("Saripalla View Point", "ಸರಿಪಳ್ಳ ವ್ಯೂ ಪಾಯಿಂಟ್", "सरिपल्ला व्यू पॉइंट"), href: "/discover#saripalla" },
    //     { name: t("Adyar Falls", "ಅಡ್ಯಾರ್ ಜಲಪಾತ", "अड्यार फॉल्स"), href: "/discover#waterfalls" },
    //     { name: t("Netravati Bridge", "ನೇತ್ರಾವತಿ ಸೇತುವೆ", "नेत्रवती पुल"), href: "/discover#bridge" },
    //   ]
    // },
    // {
    //   id: "services",
    //   links: [
    //     { name: t("Poojas & Sevas", "ಸೇವೆಗಳು", "पूजा और सेवा"), href: "/poojas" },
    //     { name: t("Donation", "ದೇಣಿಗೆ", "दान"), href: "/donation" },
    //   ]
    // },
    {
      id: "gallery",
      title: t("Gallery", "ಚಿತ್ರಸಂಪುಟ", "गैलरी"),
      links: [
        { name: t("Photos", "ಫೋಟೋಗಳು", "फोटो"), href: "/gallery#photos" },
        { name: t("Videos", "ವಿಡಿಯೋಗಳು", "वीडियो"), href: "/gallery#videos" },
      ]
    },
    {
      id: "info",
      links: [
        { name: t("How to Reach", "ತಲುಪುವುದು ಹೇಗೆ", "कैसे पहुँचें"), href: "/how-to-reach" },
        { name: t("Contact", "ಸಂಪರ್ಕ", "संपर्क"), href: "/contact" },
      ]
    }
  ];

  const leftLinks = [
    // { name: t("Home", "ಮುಖಪುಟ", "मुख्यपृष्ठ"), href: "/" },
    { name: t("History", "ಇತಿಹಾಸ", "इतिहास"), href: "/history" },
    { name: t("Discover", "ಶೋಧಿಸಿ", "खोजें"), href: "/discover" },
    { name: t("Poojas & Sevas", "ಸೇವೆಗಳು", "पूजा और सेवा"), href: "/poojas" },
    {name: t("Events", "ಕಾರ್ಯಕ್ರಮಗಳು", "कार्यक्रम"), href: "/events"},
  ];

  const rightLinks = [
    // {name: t("Events", "ಕಾರ್ಯಕ್ರಮಗಳು", "कार्यक्रम"), href: "/Events"},
    { name: t("Donation", "ದೇಣಿಗೆ", "दान"), href: "/donation" },
    { name: t("Gallery", "ಚಿತ್ರಸಂಪುಟ", "गैलरी"), href: "/gallery" },
    {name: t("Contact", "ಸಂಪರ್ಕ", "संपर्क"), href: "/contact"},
    // { name: t("How to Reach", "ತಲುಪುವುದು ಹೇಗೆ", "कैसे पहुँचें"), href: "/how-to-reach" },
  ];

  const allLinks = [...leftLinks, ...rightLinks];

  // Routes where the hover color should be black
  const blackHoverRoutes = ["/history", "/discover", "/donation", "/how-to-reach", "/contact", "/events"];
  const hoverColorClass = blackHoverRoutes.includes(pathname) ? "hover:text-black" : "hover:text-[var(--color-saffron)]";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg text-[var(--color-text-dark)] py-8"
          : "text-white py-8"
      }`}
    >
      <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8 relative h-full">
        <div className="flex justify-between md:justify-center items-center">
          {/* Desktop Left Links */}
          <div className="hidden md:flex items-center space-x-8 pr-32">
            {leftLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs uppercase font-bold tracking-widest transition-all duration-300 ${hoverColorClass} ${
                  pathname === link.href ? "text-[var(--color-saffron)]" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Center Floating Logo */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-50">
            <Link href="/" className="flex items-center group">
              <div className={`relative transition-all duration-500 transform group-hover:scale-110 ${
                isScrolled ? "h-30 w-30 -mt-12" : "h-46 w-46 -mt-12"
              }`}>
                <div className="absolute inset-0 rounded-full scale-95"></div>
                <Image
                  src="/images/logo/hanumanlogo.webp"
                  alt="Hanuman Temple Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Desktop Right Links */}
          <div className="hidden md:flex items-center space-x-8 pl-32">
            {rightLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs uppercase font-bold tracking-widest transition-all duration-300 ${hoverColorClass} ${
                  pathname === link.href ? "text-[var(--color-saffron)]" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Language Toggle Desktop */}
            <div className="ml-auto flex justify-end bg-white rounded-full p-1 border border-[var(--color-saffron)]/10">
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

          {/* Mobile Menu Button */}

          <div className="md:hidden flex items-center ml-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="focus:outline-none "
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
          {/* Language Toggle Mobile (Outside) */}
          {/* <div className="md:hidden flex items-center ml-2">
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
            </div> */}
          {/* </div> */}
        </div>
      </div>

      {/* Mobile Menu Overlay - Professional Redesign */}
      <div 
        className={`fixed inset-0 bg-white z-[100] transition-all duration-500 transform h-[100dvh] ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col relative overflow-hidden">
          {/* Mobile Header */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 bg-white sticky top-0 z-0">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3">
              <div className="relative h-8 w-8">
                <Image
                  src="/images/logo/hanumanlogo.webp"
                  alt="Hanuman Temple Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-serif font-medium text-[var(--color-saffron)] uppercase tracking-tight">
                {t("Veeranjaneya", "ವೀರಾಂಜನೇಯ", "वीरान्जनेय")}
              </span>
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-gray-800 hover:text-[var(--color-saffron)] transition-colors"
              aria-label="Close Menu"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation Content */}
          <div className="flex-1 overflow-y-auto px-8 py-6 space-y-10 pb-10">
            {menuSections.map((section) => (
              <div key={section.id} className="space-y-3 text-[18px]">
                {section.title && (
                  <h3 className="text-[10px] font-medium text-gray-600 uppercase">
                    {section.title}
                  </h3>
                )}
                <div className={`${section.title ? "border-l-2 border-gray-100 pl-6 space-y-4" : "space-y-6"}`}>
                  {section.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block text-md font-medium uppercase hover:text-[var(--color-saffron)] transition-colors ${
                        pathname === link.href ? "text-[var(--color-saffron)]" : "text-gray-900"
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* Mobile Language Switcher Bottom */}
            <div className="pt-8 border-t border-gray-100">
              <div className="flex bg-gray-50 rounded-xl p-1.5 border border-gray-100 w-fit">
                {['en', 'kn', 'hi'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => toggleLanguage(lang)}
                    className={`px-5 py-2.5 rounded-lg text-xs font-black transition-all duration-300 ${
                      language === lang
                        ? "bg-[var(--color-saffron)] text-white shadow-lg scale-105"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
