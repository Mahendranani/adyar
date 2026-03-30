"use client";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="relative bg-[#FEFEFD] text-gray-700 pt-16 pb-8 border-t-8 border-[var(--color-saffron)]/100 shadow-[0_-10px_20px_rgba(0,0,0,0.02)] overflow-hidden">
      {/* Background Watermarks */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-[0.05] pointer-events-none select-none -z-0 -translate-x-1/4 -translate-y-1/4 rotate-90 scale-150">
        <Image src="/images/footer/flower.png" alt="" fill className="object-contain" />
      </div>
      <div className="absolute bottom-0 right-0 w-80 h-80 opacity-[0.05] pointer-events-none select-none -z-0 translate-x-1/4 translate-y-1/4 rotate-270 scale-125">
        <Image src="/images/footer/flower.png" alt="" fill className="object-contain" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* About */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center space-x-3 text-[var(--color-saffron)]">
              <Image src="/images/logo/hanumanlogo.webp" alt="Hanuman Temple Logo" width={250} height={250} />
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              {t("Adyar Sri Veeranjaneya Swamy Temple is a well-established religious institution committed to preserving spiritual values, cultural practices, and community engagement.",
                 "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನವು ಆಧ್ಯಾತ್ಮಿಕ ಮೌಲ್ಯಗಳು, ಸಾಂಸ್ಕೃತಿಕ ಆಚರಣೆಗಳು ಮತ್ತು ಸಮುದಾಯದ ಸಹಭಾಗಿತ್ವವನ್ನು ಉಳಿಸಲು ಬದ್ಧವಾಗಿರುವ ಒಂದು ಸುಸ್ಥಾಪಿತ ಧಾರ್ಮಿಕ ಸಂಸ್ಥೆಯಾಗಿದೆ.",
                 "अड्यार श्री वीरान्जनेय स्वामी मंदिर आध्यात्मिक मूल्यों, सांस्कृतिक प्रथाओं और सामुदायिक जुड़ाव को संरक्षित करने के लिए प्रतिबद्ध एक अच्छी तरह से स्थापित धार्मिक संस्था है।")}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-serif font-semibold text-[var(--color-saffron)] uppercase">{t("Quick Links", "ತ್ವರಿತ ಕೊಂಡಿಗಳು", "त्वरित लिंक")}</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link href="/history" className="hover:text-[var(--color-saffron)] transition-colors">{t("History", "ಇತಿಹಾಸ", "इतिहास")}</Link>
              <Link href="/discover" className="hover:text-[var(--color-saffron)] transition-colors">{t("Discover", "ತಿಳಿದುಕೊಳ್ಳಿ", "जानें")}</Link>
              <Link href="/poojas" className="hover:text-[var(--color-saffron)] transition-colors">{t("Poojas & Sevas", "ಪೂಜೆಗಳು ಮತ್ತು ಸೇವೆಗಳು", "पूजा और सेवा")}</Link>
              <Link href="/Events" className="hover:text-[var(--color-saffron)] transition-colors">{t("Events", "ಕಾರ್ಯಕ್ರಮಗಳು", "कार्यक्रम")}</Link>
              <Link href="/gallery" className="hover:text-[var(--color-saffron)] transition-colors">{t("Gallery", "ಗ್ಯಾಲರಿ", "गैलरी")}</Link>
              <Link href="/donation" className="hover:text-[var(--color-saffron)] transition-colors">{t("Donation", "ದೇಣಿಗೆ", "दान")}</Link>
              <Link href="/how-to-reach" className="hover:text-[var(--color-saffron)] transition-colors">{t("How to Reach", "ತಲುಪುವುದು ಹೇಗೆ", "कैसे पहुंचें")}</Link>
              <Link href="/contact" className="hover:text-[var(--color-saffron)] transition-colors">{t("Contact", "ಸಂಪರ್ಕ", "संपर्क")}</Link>
              <Link href="/committee-dashboard/login" className="hover:text-[var(--color-saffron)] transition-colors font-bold text-[var(--color-saffron)]">Dashboard</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-serif font-semibold text-[var(--color-saffron)] uppercase">{t("Contact Us", "ಸಂಪರ್ಕಿಸಿ", "संपर्क करें")}</h3>
            <div className="text-sm space-y-2">
              <p>{t("Adyar, Mangaluru,", "ಅಡ್ಯಾರ್, ಮಂಗಳೂರು,", "अड्यार, मंगलुरु,")}<br/>{t("Karnataka – 575007", "ಕರ್ನಾಟಕ – 575007", "कर्नाटक – 575007")}</p>
              <p className="pt-2 text-[var(--color-saffron)] font-medium">{t("Timings", "ಸಮಯ", "समय")}</p>
              <p>{t("Morning: 6:30 AM – 8:00 AM", "ಬೆಳಿಗ್ಗೆ: 6:30 – 8:00", "सुबह: 6:30 - 8:00")}</p>
              <p>{t("Afternoon: 12:30 PM", "ಮಧ್ಯಾಹ್ನ: 12:30", "दोपहर: 12:30")}</p>
              <p>{t("Night: 7:30 PM – 8:30 PM", "ರಾತ್ರಿ: 7:30 – 8:30", "रात: 7:30 - 8:30")}</p>
              <div className="pt-2">
                <p>{t("Phone:", "ದೂರವಾಣಿ:", "फ़ोन:")} +91 XXXXX XXXXX</p>
                <p>{t("Email:", "ಇಮೇಲ್:")} info@veeranjaneyatemple.org</p>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-xs">
          <p>&copy; {currentYear} {t("Adyar Sri Veeranjaneya Swamy Temple. All Rights Reserved.", "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.", "अड्यार श्री वीरान्जनेय स्वामी मंदिर। सर्वाधिकार सुरक्षित।")}</p>
        </div>
        <div className="mt-4 flex flex-col md:flex-row justify-between items-center text-sm text-center md:text-left space-y-2 md:space-y-0">
          <p>{t("Designed and Developed by", "ವಿನ್ಯಾಸ ಮತ್ತು ಅಭಿವೃದ್ಧಿ:", "द्वारा डिजाइन और विकसित:") } <a href="https://brandandbrandz.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-saffron)] transition-colors">Brand & Brandz</a> & Devora Technologies</p>
          <p>{t("Tech & Website handled by", "ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ನಿರ್ವಹಣೆ:", "तकनीक और वेबसाइट प्रबंधन:") } Sahyadri Students</p>
        </div>
      </div>
    </footer>
  );
}
