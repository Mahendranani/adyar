"use client";
import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function FestivalsSection({ id = "festivals" }) {
  const { t } = useLanguage();
  
  const catalogFestivals = [
    {
      title: t("Hanuman Jayanti", "ಹನುಮ ಜಯಂತಿ", "हनुमान जयंती"),
      date: t("Annual Celebration", "ವಾರ್ಷಿಕೋತ್ಸವ", "वार्षिक उत्सव"),
      image: "/images/3.jpeg"
    },
    {
      title: t("Horakanike", "ಹೊರಕಾಣಿಕೆ", "होरकानिके"),
      date: t("Jan/Feb Edition", "ಜನವರಿ/ಫೆಬ್ರವರಿ", "जनवरी/फरवरी"),
      image: "/images/1.jpeg"
    },
    {
      title: t("Deepotsava", "ದೀಪೋತ್ಸವ", "दीपोत्सव"),
      date: t("Karthika Masa", "ಕಾರ್ತಿಕ ಮಾಸ", "कार्तिक मास"),
      image: "/images/7.jpeg"
    },
    {
      title: t("Annual Feast", "ವಾರ್ಷಿಕ ಜಾತ್ರೆ", "वार्षिक मेला"),
      date: t("Grand Celeb.", "ಭವ್ಯ ಆಚರಣೆ", "भव्य उत्सव"),
      image: "/images/5.jpeg"
    }
  ];

  return (
    <section id={id} className="py-24 px-4 sm:px-6 lg:px-8 max-w-10xl bg-[var(--color-cream)] mx-auto w-full scroll-mt-20 overflow-hidden">
      
      {/* Catalog Header - Asymmetrical */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl text-left">
          <div className="relative inline-block mb-4 ml-5">
            <span className="absolute inset-0 flex items-center justify-left text-6xl opacity-[0.05] pointer-events-none select-none font-serif -z-0">
              ॐ
            </span>
            <span className="relative z-10 text-[var(--color-saffron)] font-bold uppercase text-[12px] block">
              {t("|| Traditions ||", "|| ಪರಂಪರೆ ||", "|| परंपराएं ||")}
            </span>
          </div>
          <h2 className="text-2xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] leading-tight">
            {t("Catalog of our Sacred Festivals", "ನಮ್ಮ ಪವಿತ್ರ ಉತ್ಸವಗಳು", "हमारे पवित्र त्योहार")}
          </h2>
        </div>
        
        <div className="md:max-w-xs text-right hidden lg:block pb-2">
          <p className="text-gray-500 text-sm leading-relaxed italic">
            {t("Experience the vibrant spiritual heritage of Adyar through our century-old celebrations and rituals.",
               "ನಮ್ಮ ಶತಮಾನದ ಹಳೆಯ ಆಚರಣೆಗಳು ಮತ್ತು ಧಾರ್ಮಿಕ ವಿಧಿಗಳ ಮೂಲಕ ಅಡ್ಯಾರ್‌ನ ಆಧ್ಯಾತ್ಮಿಕ ಪರಂಪರೆಯನ್ನು ಅನುಭವಿಸಿ.",
               "हमारे सदियों पुराने उत्सवों और अनुष्ठानों के माध्यम से अड्यार की आध्यात्मिक विरासत का अनुभव करें।")}
          </p>
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {catalogFestivals.map((fest, idx) => (
          <div key={idx} className="relative group h-[450px] w-full rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-700 hover:-translate-y-3">
            <Image 
              src={fest.image} 
              alt={fest.title} 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            {/* Soft Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
            
            {/* Minimalist Text Overlay */}
            <div className="absolute bottom-12 left-10 right-10 text-white transform transition-transform duration-500 group-hover:translate-y-[-8px]">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3">
                {fest.title}
              </h3>
              <p className="text-[10px] uppercase tracking-[0.2em] font-black text-[var(--color-saffron)]">
                {fest.date}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Catalog Footer Actions */}
      <div className="flex justify-between items-center px-4">
        <button className="bg-[var(--color-saffron)] hover:bg-black text-white px-12 py-5 rounded-full font-bold uppercase text-[10px] tracking-widest transition-all duration-300 shadow-xl flex items-center gap-4 group">
          {t("Explore All Traditions", "ಎಲ್ಲಾ ಸಂಪ್ರದಾಯಗಳನ್ನು ನೋಡಿ", "सभी परंपराएं देखें")}
          <span className="transition-transform group-hover:translate-x-2 text-lg">→</span>
        </button>
      </div>
    </section>
  );
}
