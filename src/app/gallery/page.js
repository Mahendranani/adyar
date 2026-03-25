"use client";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function GalleryPage() {
  const { t } = useLanguage();
  const sections = [
    {
      title: t("Daily Rituals", "ದಿನನಿತ್ಯದ ಧಾರ್ಮಿಕ ವಿಧಿಗಳು"),
      icon: "",
      images: [
        "/images/1.jpeg",
        "/images/2.jpeg",
        "/images/3.jpeg"
      ]
    },
    {
      title: t("Festivals", "ಹಬ್ಬಗಳು"),
      icon: "",
      images: [
        "/images/7.jpeg",
        "/images/8.jpeg",
        "/images/9.jpeg"
      ]
    },
    {
      title: t("Devotee Participation", "ಭಕ್ತರ ಸಹಭಾಗಿತ್ವ"),
      icon: "",
      images: [
        "/images/4.jpeg",
        "/images/5.jpeg",
        "/images/6.jpeg"
      ]
    },
    {
      title: t("Temple Architecture", "ದೇವಸ್ಥಾನದ ವಾಸ್ತುಶಿಲ್ಪ"),
      icon: "",
      images: [
        "/images/1.jpeg",
        "/images/2.jpeg",
        "/images/3.jpeg"
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-20 pb-20 bg-[var(--color-light-cream)]">
      {/* Page Header */}
      <section className="py-16 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] mb-4">{t("Temple Gallery", "ದೇವಸ್ಥಾನದ ಗ್ಯಾಲರಿ")}</h1>
        <div className="w-24 h-1 bg-[var(--color-saffron)] mx-auto mb-6"></div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {t("A visual journey through the sacred moments, grand celebrations, and the beautiful architecture of our spiritual home.",
             "ನಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಮನೆಯ ಪವಿತ್ರ ಕ್ಷಣಗಳು, ಭವ್ಯ ಆಚರಣೆಗಳು ಮತ್ತು ಸುಂದರ ವಾಸ್ತುಶಿಲ್ಪದ ಒಂದು ದೃಶ್ಯ ಪಯಣ.")}
        </p>
      </section>

      {/* Gallery Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-24">
        {sections.map((section, idx) => (
          <section key={idx}>
            <div className="flex items-center space-x-4 mb-8">
              <span className="text-3xl text-[var(--color-saffron)]">{section.icon}</span>
              <h2 className="text-3xl font-serif font-bold text-[var(--color-text-dark)]">{section.title}</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.images.map((imgSrc, imgIdx) => (
                <div key={imgIdx} className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer">
                  <Image
                    src={imgSrc}
                    alt={`${section.title} Image ${imgIdx + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-white font-medium tracking-wider uppercase text-sm border-b border-[var(--color-gold)] pb-1">
                      {t("View full", "ಪೂರ್ತಿ ನೋಡಿ")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
