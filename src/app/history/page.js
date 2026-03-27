"use client";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen pt-20">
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
          <span className="text-white/80 tracking-[0.2em] text-sm font-bold uppercase mb-4 block">{t("Our Heritage", "ನಮ್ಮ ಪರಂಪರೆ", "हमारी विरासत")}</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 drop-shadow-md">{t("About the Temple", "ದೇವಸ್ಥಾನದ ಬಗ್ಗೆ", "मंदिर के बारे में")}</h1>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-dark)] mb-6">{t("Overview", "ಸ್ಥೂಲ ನೋಟ", "अवलोकन")}</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {t("Adyar Sri Veeranjaneya Swamy Temple is a well-established religious institution committed to preserving spiritual values, cultural practices, and community engagement.",
                 "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನವು ಆಧ್ಯಾತ್ಮಿಕ ಮೌಲ್ಯಗಳು, ಸಾಂಸ್ಕೃತಿಕ ಆಚರಣೆಗಳು ಮತ್ತು ಸಮುದಾಯದ ಸಹಭಾಗಿತ್ವವನ್ನು ಉಳಿಸಲು ಬದ್ಧವಾಗಿರುವ ಒಂದು ಸುಸ್ಥಾಪಿತ ಧಾರ್ಮಿಕ ಸಂಸ್ಥೆಯಾಗಿದೆ.",
                 "अड्यार श्री वीरान्जनेय स्वामी मंदिर आध्यात्मिक मूल्यों, सांस्कृतिक प्रथाओं और सामुदायिक जुड़ाव को संरक्षित करने के लिए प्रतिबद्ध एक अच्छी तरह से स्थापित धार्मिक संस्था है।")}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              {t("Situated in the serene surroundings of Adyar, near Mangaluru, the temple stands as a beacon of hope and devotion, drawing thousands of devotees who seek the blessings of the Lord.",
                 "ಮಂಗಳೂರು ಸಮೀಪದ ಅಡ್ಯಾರ್‌ನ ಪ್ರಶಾಂತ ಪರಿಸರದಲ್ಲಿರುವ ಈ ದೇವಸ್ಥಾನವು ಭರವಸೆ ಮತ್ತು ಭಕ್ತಿಯ ಸಂಕೇತವಾಗಿದೆ, ಭಗವಂತನ ಆಶೀರ್ವಾದವನ್ನು ಪಡೆಯಲು ಸಾವಿರಾರು ಭಕ್ತರನ್ನು ಸೆಳೆಯುತ್ತದೆ.",
                 "मंगलुरु के पास अड्यार के शांत वातावरण में स्थित, यह मंदिर आशा और भक्ति के प्रतीक के रूप में खड़ा है, जो भगवान का आशीर्वाद लेने वाले हजारों भक्तों को आकर्षित करता है।")}
            </p>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="/images/2.jpeg"
              alt="Temple Devotion"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 border-8 border-[var(--color-saffron)]/20 z-10 m-4 rounded"></div>
          </div>
        </div>
      </section>

      {/* Spiritual Importance & Tradition */}
      <section className="py-20 bg-[var(--color-light-cream)] border-y border-[var(--color-saffron)]/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-3xl mb-6 inline-block"></span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-dark)] mb-8">{t("Spiritual Importance", "ಆಧ್ಯಾತ್ಮಿಕ ಮಹತ್ವ", "आध्यात्मिक महत्व")}</h2>
          <p className="text-xl md:text-2xl text-[var(--color-deep-red)] font-serif italic leading-relaxed mb-16 max-w-3xl mx-auto">
            {t("\"Lord Veeranjaneya represents strength, devotion, discipline, and protection.\"", "\"ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿಯು ಶಕ್ತಿ, ಭಕ್ತಿ, ಶಿಸ್ತು ಮತ್ತು ರಕ್ಷಣೆಯ ಪ್ರತೀಕವಾಗಿದ್ದಾನೆ.\"", "\"भगवान वीरान्जनेय शक्ति, भक्ति, अनुशासन और सुरक्षा का प्रतिनिधित्व करते हैं।\"")}
          </p>

          <div className="bg-white p-10 md:p-16 rounded-xl shadow-lg border-t-4 border-[var(--color-gold)] text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-saffron)]/5 rounded-bl-full -z-0"></div>
            <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-4 relative z-10">{t("Our Horakanike Tradition", "ನಮ್ಮ ಹೊರಕಾಣಿಕೆ ಪರಂಪರೆ", "हमारी होरकानिके परंपरा")}</h3>
            <p className="text-gray-700 leading-relaxed mb-4 relative z-10">
              {t("The temple is widely recognized for its Horakanike offering tradition, where devotees contribute items for temple festivals. This beautiful practice symbolizes collective devotion and the immense power of community unity.",
                 "ದೇವಸ್ಥಾನವು ತನ್ನ ಹೊರಕಾಣಿಕೆ ಸಮರ್ಪಣಾ ಪರಂಪರೆಗೆ ವ್ಯಾಪಕವಾಗಿ ಗುರುತಿಸಲ್ಪಟ್ಟಿದೆ, ಇಲ್ಲಿ ಭಕ್ತರು ದೇವಸ್ಥಾನದ ಉತ್ಸವಗಳಿಗಾಗಿ ವಸ್ತುಗಳನ್ನು ಅರ್ಪಿಸುತ್ತಾರೆ. ಈ ಸುಂದರ ಆಚರಣೆಯು ಸಾಮೂಹಿಕ ಭಕ್ತಿ ಮತ್ತು ಸಮುದಾಯದ ಏಕತೆಯ ಅಪಾರ ಶಕ್ತಿಯನ್ನು ಸಂಕೇತಿಸುತ್ತದೆ.",
                 "यह मंदिर अपनी होरकानिके अर्पण परंपरा के लिए व्यापक रूप से पहचाना जाता है, जहाँ भक्त मंदिर के उत्सवों के लिए वस्तुओं का योगदान करते हैं। यह सुंदर प्रथा सामूहिक भक्ति और सामुदायिक एकता की अपार शक्ति का प्रतीक है।")}
            </p>
            <p className="text-gray-700 leading-relaxed relative z-10">
              {t("Through these offerings, the temple continues to feed thousands of visiting devotees during grand festivals, sustaining the core values of Anna Daanam (the offering of food) and selfless service.",
                 "ಈ ಅರ್ಪಣೆಗಳ ಮೂಲಕ, ದೇವಸ್ಥಾನವು ಭವ್ಯ ಉತ್ಸವಗಳ ಸಮಯದಲ್ಲಿ ಸಾವಿರಾರು ಭಕ್ತರಿಗೆ ಅನ್ನದಾನವನ್ನು ನೀಡುತ್ತಾ ಸಾಗಿದೆ, ಇದು ಅನ್ನದಾನ ಮತ್ತು ನಿಸ್ವಾರ್ಥ ಸೇವೆಯ ಮೂಲ ಮೌಲ್ಯಗಳನ್ನು ಉಳಿಸಿಕೊಂಡಿದೆ.",
                 "इन अर्पणों के माध्यम से, मंदिर भव्य उत्सवों के दौरान हजारों आने वाले भक्तों को खिलाना जारी रखता है, जो अन्न दानम (भोजन का अर्पण) और निस्वार्थ सेवा के मूल मूल्यों को बनाए रखता है।")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
