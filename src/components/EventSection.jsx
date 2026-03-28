"use client";
import React from 'react';
import Image from 'next/image';
import { useLanguage } from "@/context/LanguageContext";

export default function EventSection({ id = "events" }) {
  const { t } = useLanguage();

  const events = [
    {
      title: t("Hanuman Jayanthi", "ಹನುಮಾನ್ ಜಯಂತಿ", "हनुमान जयंती"),
      date: t("Annual Celebration", "ವಾರ್ಷಿಕೋತ್ಸವ", "वार्षिक उत्सव"),
      description: t("Grand floral decoration and special mahapooja to celebrate the birth of Lord Hanuman.",
                     "ಭಗವಾನ್ ಹನುಮಂತನ ಜನ್ಮೋತ್ಸವದ ಪ್ರಯುಕ್ತ ಭವ್ಯ ಪುಷ್ಪಾಲಂಕಾರ ಮತ್ತು ವಿಶೇಷ ಮಹಾಪೂಜೆ.",
                     "भगवान हनुमान के जन्मोत्सव के अवसर पर भव्य पुष्प सज्जा और विशेष महापूजा।"),
      image: "/images/hanuman-statue.jpeg"
    },
    {
      title: t("Shani Trayodashi", "ಶನಿ ತ್ರಯೋದಶಿ", "शनि त्रयोदशी"),
      date: t("Monthly Ritual", "ಮಾಸಿಕ ಆಚರಣೆ", "मासिक अनुष्ठान"),
      description: t("Special oil abhisheka and tailored prayers to seek protection from planetary influences.",
                     "ಗ್ರಹದೋಷಗಳಿಂದ ರಕ್ಷಣೆಗಾಗಿ ವಿಶೇಷ ತೈಲಾಭಿಷೇಕ ಮತ್ತು ಪ್ರಾರ್ಥನೆಗಳು.",
                     "ग्रहों के प्रभाव से सुरक्षा के लिए विशेष तैलाभिषेक और प्रार्थनाएं।"),
      image: "/images/temple-deity.jpeg"
    },
    {
      title: t("Weekly Bhajans", "ವಾರದ ಭಜನೆ", "साप्ताहिक भजन"),
      date: t("Every Saturday", "ಪ್ರತಿ ಶನಿವಾರ", "हर शनिवार"),
      description: t("Soulful devotional songs starting from 6:30 PM followed by prasadam distribution.",
                     "ಸಂಜೆ 6:30 ರಿಂದ ಭಕ್ತಿಪೂರ್ವಕ ಭಜನೆ ಮತ್ತು ನಂತರ ಪ್ರಸಾದ ವಿನಿಯೋಗ.",
                     "शाम 6:30 बजे से भक्तिमय भजन और उसके बाद प्रसाद वितरण।"),
      image: "/images/temple-front.jpeg"
    }
  ];

  return (
    <section id={id} className="py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Side Content & Main Image */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="mb-12">
              <div className="relative inline-block mb-4">
                <span className="absolute inset-0 flex items-center justify-left text-6xl opacity-[0.05] pointer-events-none select-none font-serif -z-0">
                  ॐ
                </span>
                <span className="relative z-10 text-[var(--color-saffron)] font-bold uppercase text-sm block tracking-[0.2em]">
                  {t("|| Events ||", "|| ಕಾರ್ಯಕ್ರಮಗಳು ||", "|| कार्यक्रम ||")}
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] mb-6">
                {t("Spirit of Community & Devotion", "ಸಮುದಾಯ ಮತ್ತು ಭಕ್ತಿಯ ಚೇತನ", "समुदाय और भक्ति की भावना")}
              </h2>
              <p className="text-gray-600 leading-relaxed max-w-2xl text-lg">
                {t("Join us for our sacred gatherings and festivals. Every event at Shri Anjaneya Gudi is an opportunity for devotees to come together and celebrate our timeless traditions.",
                   "ನಮ್ಮ ಪವಿತ್ರ ಕೂಟಗಳು ಮತ್ತು ಉತ್ಸವಗಳಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಿ. ಶ್ರೀ ಆಂಜನೇಯ ಗುಡಿಯ ಪ್ರತಿ ಕಾರ್ಯಕ್ರಮವೂ ಭಕ್ತರು ಒಟ್ಟಾಗಿ ನಮ್ಮ ಸನಾತನ ಸಂಪ್ರದಾಯಗಳನ್ನು ಆಚರಿಸಲು ಒಂದು ಅವಕಾಶವಾಗಿದೆ.",
                   "हमारे पवित्र समारोहों और त्योहारों में शामिल हों। श्री अंजनेय गुड़ी का हर कार्यक्रम भक्तों के लिए एक साथ आने और हमारी कालातीत परंपराओं को मनाने का एक अवसर है।")}
              </p>
            </div>

            <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl group border-4 border-white mb-8 lg:mb-0">
              <Image 
                src="/images/temple-exterior.jpeg" 
                alt="Temple Exterior" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-sm uppercase tracking-widest font-bold mb-2 opacity-80">
                  {t("Sacred Grounds", "ಪವಿತ್ರ ಆವರಣ", "पवित्र मैदान")}
                </p>
                <p className="text-2xl font-serif font-medium">
                  {t("Adyar Sri Veeranjaneya Swamy Temple", "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ", "अड्यार श्री वीरान्जनेय स्वामी मंदिर")}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side Event Cards List */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-center">
            {events.map((event, index) => (
              <div 
                key={index} 
                className="bg-[#1a1aa11] rounded-[2rem] p-4 flex flex-col sm:flex-row items-center gap-6 group hover:translate-x-2 transition-all duration-300 shadow-xl border border-white/5"
              >
                <div className="relative w-full sm:w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden shadow-inner">
                  <Image 
                    src={event.image} 
                    alt={event.title} 
                    fill 
                    className="object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                
                <div className="flex-grow pr-4 text-center sm:text-left">
                  <span className="text-[var(--color-saffron)] text-[10px] uppercase font-bold tracking-widest block mb-1 opacity-90">
                    {event.date}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-black mb-2 leading-tight">
                    {event.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="mt-4 p-8 rounded-3xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center text-center">
              <p className="text-gray-500 text-sm mb-4">
                {t("Stay updated with all our upcoming auspicious events.", 
                   "ನಮ್ಮ ಎಲ್ಲಾ ಮುಂಬರುವ ಮಂಗಳಕರ ಕಾರ್ಯಕ್ರಮಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.", 
                   "हमारे सभी आगामी शुभ कार्यक्रमों के साथ अपडेट रहें।")}
              </p>
              <button className="text-[var(--color-saffron)] font-bold uppercase text-xs tracking-widest hover:underline transition-all">
                {t("View Full Calendar →", "ಪೂರ್ಣ ಕ್ಯಾಲೆಂಡರ್ ವೀಕ್ಷಿಸಿ →", "पूरा कैलेंडर देखें →")}
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
