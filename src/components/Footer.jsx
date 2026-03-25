"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-white text-gray-700 pt-16 pb-8 border-t-8 border-[var(--color-saffron)] shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          {/* About */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center space-x-3 text-[var(--color-saffron)]">
              <span className="text-3xl">ॐ</span>
              <span className="text-xl font-serif font-bold uppercase tracking-widest text-[var(--color-text-dark)]">Veeranjaneya</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              {t("Adyar Sri Veeranjaneya Swamy Temple is a well-established religious institution committed to preserving spiritual values, cultural practices, and community engagement.",
                 "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನವು ಆಧ್ಯಾತ್ಮಿಕ ಮೌಲ್ಯಗಳು, ಸಾಂಸ್ಕೃತಿಕ ಆಚರಣೆಗಳು ಮತ್ತು ಸಮುದಾಯದ ಸಹಭಾಗಿತ್ವವನ್ನು ಉಳಿಸಲು ಬದ್ಧವಾಗಿರುವ ಒಂದು ಸುಸ್ಥಾಪಿತ ಧಾರ್ಮಿಕ ಸಂಸ್ಥೆಯಾಗಿದೆ.")}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-serif font-semibold text-[var(--color-saffron)] uppercase tracking-wider">{t("Quick Links", "ತ್ವರಿತ ಕೊಂಡಿಗಳು")}</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link href="/history" className="hover:text-[var(--color-saffron)] transition-colors">{t("History", "ಇತಿಹಾಸ")}</Link>
              <Link href="/poojas" className="hover:text-[var(--color-saffron)] transition-colors">{t("Poojas & Sevas", "ಪೂಜೆಗಳು ಮತ್ತು ಸೇವೆಗಳು")}</Link>
              <Link href="/#festivals" className="hover:text-[var(--color-saffron)] transition-colors">{t("Festivals", "ಹಬ್ಬಗಳು")}</Link>
              <Link href="/gallery" className="hover:text-[var(--color-saffron)] transition-colors">{t("Gallery", "ಗ್ಯಾಲರಿ")}</Link>
              <Link href="/donation" className="hover:text-[var(--color-saffron)] transition-colors">{t("Donation", "ದೇಣಿಗೆ")}</Link>
              <Link href="/contact" className="hover:text-[var(--color-saffron)] transition-colors">{t("Contact", "ಸಂಪರ್ಕ")}</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-serif font-semibold text-[var(--color-saffron)] uppercase tracking-wider">{t("Contact Us", "ಸಂಪರ್ಕಿಸಿ")}</h3>
            <div className="text-sm space-y-2">
              <p>{t("Adyar, Mangaluru,", "ಅಡ್ಯಾರ್, ಮಂಗಳೂರು,")}<br/>{t("Karnataka – 575007", "ಕರ್ನಾಟಕ – 575007")}</p>
              <p className="pt-2 text-[var(--color-saffron)] font-medium">{t("Timings", "ಸಮಯ")}</p>
              <p>{t("Morning: 6:00 AM – 12:00 PM", "ಬೆಳಿಗ್ಗೆ: 6:00 – 12:00")}</p>
              <p>{t("Evening: 5:00 PM – 8:30 PM", "ಸಂಜೆ: 5:00 – 8:30")}</p>
              <div className="pt-2">
                <p>{t("Phone:", "ದೂರವಾಣಿ:")} +91 XXXXX XXXXX</p>
                <p>{t("Email:", "ಇಮೇಲ್:")} info@veeranjaneyatemple.org</p>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-xs">
          <p>&copy; {currentYear} {t("Adyar Sri Veeranjaneya Swamy Temple. All Rights Reserved.", "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.")}</p>
        </div>
        <div className="mt-4 text-center text-md">
          <p>{t("Designed and Developed by", "ವಿನ್ಯಾಸ ಮತ್ತು ಅಭಿವೃದ್ಧಿ:")} <a href="https://brandandbrandz.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-saffron)] transition-colors">Brand & Brandz</a></p>
        </div>
      </div>
    </footer>
  );
}
