"use client";
import React from 'react';
import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";

export default function LocationSection({ id = "location" }) {
  const { t } = useLanguage();

  return (
    <section id={id} className="py-15 px-4 sm:px-6 lg:px-8  bg-[var(--color-cream)] w-full scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Text & Info */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <div className="relative inline-block mb-4">
              <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-[0.05] pointer-events-none select-none font-serif -z-0">
                ॐ
              </span>
              <span className="relative z-10 text-[var(--color-saffron)] font-bold uppercase text-sm block tracking-[0.2em]">
                {t("|| Location ||", "|| ಸ್ಥಳ ||", "|| स्थान ||")}
              </span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--color-text-dark)] mb-8">
              {t("Find Us in Adyar", "ಅಡ್ಯಾರ್‌ಗೆ ಭೇಟಿ ನೀಡಿ", "अड्यार में हमसे मिलें")}
            </h2>
            
            <div className="space-y-6 mb-12">
              <div className="bg-[var(--color-light-cream)] p-6 rounded-2xl border border-[var(--color-saffron)]/10 shadow-sm inline-block w-full max-w-md">
                <p className="text-xl font-medium text-[var(--color-text-dark)] mb-2">
                  {t("Adyar Sri Veeranjaneya Swamy Temple", "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ", "अड्यार श्री वीरान्जनेय स्वामी मंदिर")}
                </p>
                <p className="text-gray-600 leading-relaxed font-sans">
                  {t(
                    "Adyar, Mangaluru, Karnataka – 575007",
                    "ಅಡ್ಯಾರ್, ಮಂಗಳೂರು, ಕರ್ನಾಟಕ – 575007",
                    "अड्यार, मंगलुरु, कर्नाटक – 575007"
                  )}
                </p>
              </div>
              
              <div className="flex items-center gap-4 text-gray-500 font-sans italic text-sm">
                <span className="w-12 h-[1px] bg-gray-200"></span>
                <span>{t("Approximately 10km from Mangalore City", "ಮಂಗಳೂರು ನಗರದಿಂದ ಸುಮಾರು 10 ಕಿ.ಮೀ", "मंगलुरु शहर से लगभग 10 किमी दूर")}</span>
                <span className="w-12 h-[1px] bg-gray-200"></span>
              </div>
            </div>
            
            <Button href="/how-to-reach" variant="primary" className="px-10 shadow-xl shadow-[var(--color-saffron)]/20">
              {t("How to Reach", "ತಲುಪುವುದು ಹೇಗೆ", "कैसे पहुँचें")}
            </Button>
          </div>

          {/* Right Side: Google Maps Embed */}
          <div className="relative h-[400px] lg:h-[550px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white order-1 lg:order-2 group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.6043391696517!2d74.9262969!3d12.868812499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba358ff494356f1%3A0x913c9ceec4f5ccab!2sAdyar%20Sri%20Veeranjaneya%20Swamy%20Temple%20(Hanuman%20Temple)!5e0!3m2!1sen!2sin!4v1774683512179!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/5 rounded-3xl"></div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
