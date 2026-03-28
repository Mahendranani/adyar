import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutSection({ id = "about" }) {
  const { t } = useLanguage();
  return (
    <>
      {/* About Section */}
      <section id={id} className="py-15 px-12 sm:px-6 max-w-20px pl-20 lg:px-16 items-center w-full scroll-mt-20 bg-white ">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-25 items-center">
          <div className="lg:ml-[50px] sm:items-center">
            <div className="flex flex-col items-center mb-10">
              <div className="relative inline-block mb-4">
                <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-[0.05] pointer-events-none select-none font-serif -z-0">
                  ॐ
                </span>
                <span className="relative z-10 text-[var(--color-saffron)] font-bold uppercase text-sm block tracking-[0.2em]">
                  {t("|| Overview ||", "|| ದೇವಸ್ಥಾನದ ಬಗ್ಗೆ ||", "|| मंदिर के बारे में ||")}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)]">
                {t("About the Temple", "ದೇವಸ್ಥಾನದ ಬಗ್ಗೆ", "मंदिर के बारे में")}
              </h2>
              <div className="w-24 h-1 bg-[var(--color-saffron)]/30 mt-6 md:mt-8"></div>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6 ">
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
          <div className="relative w-[400px] h-[500px] rounded-lg overflow-hidden shadow-2xl lg:ml-[50px] sm:items-center sm:p-4" >
            <Image
              src="/images/hanuman.jpg"
              alt="Temple Devotion"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 border-8 border-[var(--color-saffron)]/20 z-10 m-4 rounded"></div>
          </div>
        </div>
      </section>
    </>
  );
}
