import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutSection({ id = "about" }) {
  const { t } = useLanguage();
  return (
    <>
      {/* About Section */}
      <section id={id} className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full scroll-mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] mb-6 text-center md:text-left">{t("About the Temple", "ದೇವಸ್ಥಾನದ ಬಗ್ಗೆ", "मंदिर के बारे में")}</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {t("Welcome to the Adyar Sri Veeranjaneya Swamy Temple, a sacred spiritual center located in Adyar, Mangalore. Dedicated to Lord Hanuman, this temple is known for its vibrant traditions, deep-rooted cultural values, and strong community participation. Devotees visit this temple seeking blessings, strength, and spiritual peace.",
                 "ಆದ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನಕ್ಕೆ ಸ್ವಾಗತ. ಮಂಗಳೂರು ನಗರದ ಆದ್ಯಾರ್ ಪ್ರದೇಶದಲ್ಲಿ ಇರುವ ಈ ಪವಿತ್ರ ದೇವಾಲಯವು ಆಧ್ಯಾತ್ಮಿಕ ಕೇಂದ್ರವಾಗಿದೆ. ಈ ದೇವಸ್ಥಾನವು ಭಗವಾನ್ ಹನುಮಂತನಿಗೆ ಸಮರ್ಪಿತವಾಗಿದ್ದು, ತನ್ನ ಚೈತನ್ಯಮಯ ಪರಂಪರೆಗಳು, ಆಳವಾದ ಸಾಂಸ್ಕೃತಿಕ ಮೌಲ್ಯಗಳು ಮತ್ತು ಬಲವಾದ ಸಮುದಾಯ ಪಾಲ್ಗೊಳ್ಳುವಿಕೆಯಿಂದ ಪ್ರಸಿದ್ಧವಾಗಿದೆ. ಭಕ್ತರು ಆಶೀರ್ವಾದ, ಶಕ್ತಿ ಮತ್ತು ಆತ್ಮಶಾಂತಿಗಾಗಿ ಈ ದೇವಸ್ಥಾನಕ್ಕೆ ಭೇಟಿ ನೀಡುತ್ತಾರೆ.",
                 "आद्यर श्री वीरंजनेय स्वामी मंदिर में आपका स्वागत है, जो मंगलुरु के आद्यर क्षेत्र में स्थित एक पवित्र आध्यात्मिक केंद्र है। यह मंदिर भगवान हनुमान को समर्पित है और अपनी जीवंत परंपराओं, गहरी सांस्कृतिक मूल्यों और मजबूत सामुदायिक भागीदारी के लिए प्रसिद्ध है। भक्त यहां आशीर्वाद, शक्ति और आध्यात्मिक शांति प्राप्त करने के लिए आते हैं।")}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              {t("Sri Veeranjaneya Swamy, an incarnation of Lord Hanuman, symbolizes devotion, strength, courage, and loyalty. Worshipping Lord Hanuman is believed to remove obstacles and grant mental and spiritual strength.",
                 "ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ, ಭಗವಾನ್ ಹನುಮಂತನ ಅವತಾರ, ಭಕ್ತಿ, ಶಕ್ತಿ, ಧೈರ್ಯ ಮತ್ತು ನಿಷ್ಠೆಯ ಸಂಕೇತವಾಗಿದೆ. ಭಗವಾನ್ ಹನುಮಂತನನ್ನು ಪೂಜಿಸುವುದರಿಂದ ಅಡೆತಡೆಗಳು ನಿವಾರಣೆಯಾಗುತ್ತವೆ ಮತ್ತು ಮಾನಸಿಕ ಹಾಗೂ ಆಧ್ಯಾತ್ಮಿಕ ಶಕ್ತಿ ಲಭಿಸುತ್ತದೆ ಎಂದು ನಂಬಲಾಗಿದೆ.",
                 "श्री वीरंजनेय स्वामी, भगवान हनुमान का एक अवतार, भक्ति, शक्ति, साहस और निष्ठा का प्रतीक हैं। भगवान हनुमान की पूजा करने से बाधाएं दूर होती हैं और मानसिक व आध्यात्मिक शक्ति मिलती है।")}
            </p>
          </div>
          <div className="relative w-[400px] h-[400px] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="/images/6.jpeg"
              alt="Temple Devotion"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 border-8 border-[var(--color-saffron)]/20 z-10 m-4 rounded"></div>
          </div>
        </div>
      </section>

      {/* Spiritual Importance Section */}
      <section className=" bg-[var(--color-light-cream)] mb-10 border-y border-[var(--color-saffron)]/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-dark)] mb-8 py-8">{t("Spiritual Importance", "ಆಧ್ಯಾತ್ಮಿಕ ಮಹತ್ವ", "आध्यात्मिक महत्व")}</h2>
          <p className="text-xl md:text-2xl text-[var(--color-deep-red)] font-serif italic leading-relaxed mb-16 max-w-3xl mx-auto">
            {t("\"Lord Veeranjaneya represents strength, devotion, discipline, and protection.\"", "\"ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿಯು ಶಕ್ತಿ, ಭಕ್ತಿ, ಶಿಸ್ತು ಮತ್ತು ರಕ್ಷಣೆಯ ಪ್ರತೀಕವಾಗಿದ್ದಾನೆ.\"", "\"भगवान वीरान्जनेय शक्ति, भक्ति, अनुशासन और सुरक्षा का प्रतिनिधित्व करते हैं।\"")}
          </p>
          
          <div className="bg-white p-10 md:p-16 rounded-xl shadow-lg border-t-4 border-[var(--color-gold)] text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-saffron)]/5 rounded-bl-full -z-0"></div>
            <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-4 relative z-10">{t("Our Horakanike Tradition", "ನಮ್ಮ ಹೊರಕಾಣಿಕೆ ಪರಂಪರೆ", "हमारी होरकानिके परंपरा")}</h3>
            <p className="text-gray-700 leading-relaxed mb-4 relative z-10">
              {t("The temple is widely recognized for its Horakanike offering tradition, where devotees contribute items for temple festivals. This beautiful practice symbolizes collective devotion and the immense power of community unity.",
                 "ದೇವಸ್ಥಾನವು ತನ್ನ ಹೊರಕಾಣಿಕೆ ಸಮರ್ಪಣಾ ಪರಂಪರೆಗೆ ವ್ಯಾಪಕವಾಗಿ ಗುರುತಿಸಲ್ಪಟ್ಟಿದೆ, ಇಲ್ಲಿ ಭಕ್ತರು ದೇವಸ್ಥಾನದ ಉತ್ಸವಗಳಿಗಾಗಿ ವಸ್ತುಗಳನ್ನು ಅರ್ಪಿಸುತ್ತಾರೆ. ಈ ಸುಂದರ ಆಚರಣೆಯು ಸಾಮೂಹಿಕ ಭಕ್ತಿ ಮತ್ತು ಸಮುದಾಯದ ಏಕತೆಯ ಅಪಾರ ಶಕ್ತಿಯನ್ನು ಸಂಕೇತಿಸುತ್ತದೆ.",
                 "मंदिर अपनी होरकानिके अर्पण परंपरा के लिए व्यापक रूप से पहचाना जाता है, जहाँ भक्त मंदिर के त्योहारों के लिए वस्तुओं का योगदान करते हैं। यह सुंदर प्रथा सामूहिक भक्ति और सामुदायिक एकता की अपार शक्ति का प्रतीक है।")}
            </p>
            <p className="text-gray-700 leading-relaxed relative z-10">
              {t("Through these offerings, the temple continues to feed thousands of visiting devotees during grand festivals, sustaining the core values of Anna Daanam (the offering of food) and selfless service.",
                 "ಈ ಅರ್ಪಣೆಗಳ ಮೂಲಕ, ದೇವಸ್ಥಾನವು ಭವ್ಯ ಉತ್ಸವಗಳ ಸಮಯದಲ್ಲಿ ಸಾವಿರಾರು ಭಕ್ತರಿಗೆ ಅನ್ನದಾನವನ್ನು ನೀಡುತ್ತಾ ಸಾಗಿದೆ, ಇದು ಅನ್ನದಾನ ಮತ್ತು ನಿಸ್ವಾರ್ಥ ಸೇವೆಯ ಮೂಲ ಮೌಲ್ಯಗಳನ್ನು ಉಳಿಸಿಕೊಂಡಿದೆ.",
                 "इन अर्पणों के माध्यम से, मंदिर भव्य त्योहारों के दौरान हजारों आने वाले भक्तों को खिलाना जारी रखता है, जिससे अन्नदानम (भोजन का अर्पण) और निस्वार्थ सेवा के मूल मूल्यों को बनाए रखा जाता है।")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
