"use client";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function OrganizationSection() {
  const { t } = useLanguage();

  const members = [
    {
      name: t("Sri K. Rama Bhat", "ಶ್ರೀ ಕೆ. ರಾಮ ಭಟ್", "श्री के. राम भट्ट"),
      designation: t("Managing Trustee", "ವ್ಯವಸ್ಥಾಪಕ ಟ್ರಸ್ಟಿ", "प्रबंध ट्रस्टी"),
      image: "/images/org-1.png"
    },
    {
      name: t("Sri M. Narayana Shetty", "ಶ್ರೀ ಎಂ. ನಾರಾಯಣ ಶೆಟ್ಟಿ", "श्री एम. नारायण शेट्टी"),
      designation: t("President", "ಅಧ್ಯಕ್ಷರು", "अध्यक्ष"),
      image: "/images/org-2.png"
    },
    {
      name: t("Sri S. Vishwanath Hegde", "ಶ್ರೀ ಎಸ್. ವಿಶ್ವನಾಥ ಹೆಗ್ಡೆ", "श्री एस. विश्वनाथ हेगड़े"),
      designation: t("Secretary", "ಕಾರ್ಯದರ್ಶಿ", "सचिव"),
      image: "/images/org-3.png"
    },
    {
      name: t("Sri P. Krishna Murthy", "ಶ್ರೀ ಪಿ. ಕೃಷ್ಣ ಮೂರ್ತಿ", "श्री पी. कृष्णा मूर्ति"),
      designation: t("Treasurer", "ಖಜಾಂಚಿ", "कोषाध्यक्ष"),
      image: "/images/org-4.png"
    },
    {
      name: t("Sri B. Raghuram Rao", "ಶ್ರೀ ಬಿ. ರಘುರಾಮ ರಾವ್", "श्री बी. रघुराम राव"),
      designation: t("Trustee", "ಟ್ರಸ್ಟಿ", "ट्रस्टी"),
      image: "/images/org-5.png"
    }
  ];

  return (
    <section className="py-15 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="relative inline-block mb-4">
            <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-[0.05] pointer-events-none select-none font-serif -z-0">
              ॐ
            </span>
            <span className="relative z-10 text-[var(--color-saffron)] font-bold uppercase text-sm block">
              {t("|| Leadership ||", "|| ನೇತೃತ್ವ ||", "|| नेतृत्व ||")}
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] mb-6">{t("Our Organization", "ನಮ್ಮ ಸಂಸ್ಥೆ", "हमारा संगठन")}</h2>
          <div className="w-24 h-1 bg-[var(--color-saffron)] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {members.map((member, idx) => (
            <div key={idx} className="group flex flex-col items-center">
              <div className="relative w-48 h-48 md:w-56 md:h-56 mb-6 rounded-2xl overflow-hidden shadow-lg border-2 border-[var(--color-saffron)]/10 group-hover:border-[var(--color-saffron)] transition-colors duration-300">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                  onError={(e) => {
                    e.target.src = "/images/1.jpeg";
                  }}
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-serif font-bold text-[var(--color-text-dark)] mb-1">{member.name}</h3>
                <p className="text-[var(--color-saffron)] font-medium text-sm uppercase">{member.designation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
