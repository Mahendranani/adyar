"use client";
import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function GalleryPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("photos");

  const photos = [
    "/images/1.jpeg", "/images/2.jpeg", "/images/3.jpeg",
    "/images/7.jpeg", "/images/8.jpeg", "/images/9.jpeg",
    "/images/4.jpeg", "/images/5.jpeg", "/images/6.jpeg"
  ];

  const videos = [
    { title: t("Temple Festival 2024", "ದೇವಸ್ಥಾನದ ಉತ್ಸವ 2024"), thumb: "/images/1.jpeg", duration: "5:30" },
    { title: t("Annual Horakanike", "ವಾರ್ಷಿಕ ಹೊರಕಾಣಿಕೆ"), thumb: "/images/7.jpeg", duration: "8:15" },
    { title: t("Daily Pooja Highlights", "ದಿನನಿತ್ಯದ ಪೂಜೆ ವಿಶೇಷಗಳು"), thumb: "/images/2.jpeg", duration: "3:45" },
    { title: t("Hanuman Jayanti Celebration", "ಹನುಮ ಜಯಂತಿ ಆಚರಣೆ"), thumb: "/images/3.jpeg", duration: "12:00" },
  ];

  return (
    <div className="flex flex-col min-h-screen pt-20 pb-20 bg-[var(--color-light-cream)]">
      {/* Page Header */}
      <section className="relative py-24 bg-[var(--color-saffron)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/4.jpeg"
            alt="Temple Architecture"
            fill
            className="object-cover opacity-20 mix-blend-overlay"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)] via-transparent to-[var(--color-saffron)] opacity-60"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t("Temple Gallery", "ದೇವಸ್ಥಾನದ ಗ್ಯಾಲರಿ")}</h1>
          <p className="text-lg text-white max-w-2xl mx-auto">
            {t("A visual journey through the sacred moments, grand celebrations, and the beautiful architecture of our spiritual home.",
              "ನಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಮನೆಯ ಪವಿತ್ರ ಕ್ಷಣಗಳು, ಭವ್ಯ ಆಚರಣೆಗಳು ಮತ್ತು ಸುಂದರ ವಾಸ್ತುಶಿಲ್ಪದ ಒಂದು ದೃಶ್ಯ ಪಯಣ.")}
          </p>  
        </div>
      </section>

      {/* Tab Switcher */}
      <section className="py-12 border-b border-gray-200 bg-white shadow-sm sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-8">
          <button
            onClick={() => setActiveTab("photos")}
            className={`text-xl font-serif font-bold pb-2 px-4 transition-all ${
              activeTab === "photos" 
                ? "text-[var(--color-saffron)] border-b-4 border-[var(--color-saffron)]" 
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {t("Photos", "ಚಿತ್ರಗಳು")}
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`text-xl font-serif font-bold pb-2 px-4 transition-all ${
              activeTab === "videos" 
                ? "text-[var(--color-saffron)] border-b-4 border-[var(--color-saffron)]" 
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {t("Videos", "ವೀಡಿಯೊಗಳು")}
          </button>
        </div>
      </section>

      {/* Media Grid */}
      <div className="max-w-7xl py-12 mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {activeTab === "photos" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {photos.map((imgSrc, idx) => (
              <div key={idx} className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-2 border-white hover:border-[var(--color-saffron)] transition-all duration-500 cursor-pointer">
                <Image
                  src={imgSrc}
                  alt={`Temple Gallery Image ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-medium tracking-wider uppercase text-sm border-b border-[var(--color-gold)] pb-1">
                    {t("View full", "ಪೂರ್ತಿ ನೋಡಿ")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {videos.map((video, idx) => (
              <div key={idx} className="group flex flex-col space-y-4">
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl border-2 border-white group-hover:border-[var(--color-saffron)] transition-all cursor-pointer">
                  <Image
                    src={video.thumb}
                    alt={video.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                    <div className="w-20 h-20 bg-[var(--color-saffron)] rounded-full flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                      <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                    </div>
                  </div>
                  {/* Duration Badge */}
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-2 py-1 rounded-md font-medium">
                    {video.duration}
                  </div>
                </div>
                <h3 className="text-xl font-serif font-bold text-[var(--color-text-dark)] group-hover:text-[var(--color-saffron)] transition-colors">
                  {video.title}
                </h3>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
