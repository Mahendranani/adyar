"use client";
import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function GalleryPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("photos");

  const [selectedImage, setSelectedImage] = useState(null);

  const photos = [
    "/images/1.jpeg", "/images/2.jpeg", "/images/3.jpeg",
    "/images/7.jpeg", "/images/8.jpeg", "/images/9.jpeg",
    "/images/4.jpeg", "/images/5.jpeg", "/images/6.jpeg"
  ];

  const videos = [
    { 
      src: "/videos/temple-video-1.mp4", 
      title: { en: "Temple Overview", kn: "ದೇವಸ್ಥಾನದ ಅವಲೋಕನ", hi: "मंदिर का अवलोकन" },
    },
    { 
      src: "/videos/temple-video-2.mp4", 
      title: { en: "Festival Highlights", kn: "ಉತ್ಸವದ ಪ್ರಮುಖ ಕ್ಷಣಗಳು", hi: " उत्सव की मुख्य झलकियाँ" },
    },
    { 
      src: "/videos/temple-video-3.mp4", 
      title: { en: "Spiritual Atmosphere", kn: "ಆಧ್ಯಾತ್ಮಿಕ ವಾತಾವರಣ", hi: "आध्यात्मिक वातावरण" },
    },
  ];

  return (
    <div className="flex flex-col min-h-screen pt-0 pb-20 bg-[var(--color-light-cream)]">
      {/* Page Header */}
      <section className="relative py-24 h-100 w-full bg-[var(--color-saffron)] flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 z-0 opacity-30 select-none pointer-events-none">
                    <Image 
                      src="/images/8.jpeg" 
                      alt="Discover" 
                      fill 
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent"></div>
                  </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 drop-shadow-md">{t("Temple Gallery", "ದೇವಸ್ಥಾನದ ಗ್ಯಾಲರಿ", "मंदिर गैलरी")}</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            {t("A visual journey through the sacred moments, grand celebrations, and the beautiful architecture of our spiritual home.",
              "ನಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಮನೆಯ ಪವಿತ್ರ ಕ್ಷಣಗಳು, ಭವ್ಯ ಆಚರಣೆಗಳು ಮತ್ತು ಸುಂದರ ವಾಸ್ತುಶಿಲ್ಪದ ಒಂದು ದೃಶ್ಯ ಪಯಣ.",
              "हमारे आध्यात्मिक घर के पवित्र क्षणों, भव्य उत्सवों और सुंदर वास्तुकला की एक दृश्य यात्रा।")}
          </p>  
        </div>
      </section>

      {/* Tab Switcher */}
      <section className="py-12 border-b border-gray-200 bg-white shadow-sm sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-8">
          <button
            onClick={() => setActiveTab("photos")}
            className={`text-xl font-medium pb-2 px-4 transition-all ${
              activeTab === "photos" 
                ? "text-[var(--color-saffron)] border-b-4 border-[var(--color-saffron)]" 
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {t("Photos", "ಚಿತ್ರಗಳು", "तस्वीरें")}
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`text-xl font-medium pb-2 px-4 transition-all ${
              activeTab === "videos" 
                ? "text-[var(--color-saffron)] border-b-4 border-[var(--color-saffron)]" 
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {t("Videos", "ವೀಡಿಯೊಗಳು", "वीडियो")}
          </button>
        </div>
      </section>

      {/* Media Grid */}
      <div className="max-w-7xl py-12 mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {activeTab === "photos" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {photos.map((imgSrc, idx) => (
              <div 
                key={idx} 
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-2 border-white hover:border-[var(--color-saffron)] transition-all duration-500 cursor-pointer"
                onClick={() => setSelectedImage(imgSrc)}
              >
                <Image
                  src={imgSrc}
                  alt={`Temple Gallery Image ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-medium uppercase text-sm border-b border-[var(--color-gold)] pb-1">
                    {t("View full", "ಪೂರ್ತಿ ನೋಡಿ", "पूरा देखें")}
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
                  <video
                    src={video.src}
                    controls
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl font-serif font-bold text-[var(--color-text-dark)] group-hover:text-[var(--color-saffron)] transition-colors">
                  {t(video.title.en, video.title.kn, video.title.hi)}
                </h3>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 transition-all duration-300 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 transform animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all scale-100 hover:scale-110 active:scale-95 group"
              onClick={() => setSelectedImage(null)}
            >
              <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full max-h-[85vh]">
              <Image
                src={selectedImage}
                alt="Full Preview"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
