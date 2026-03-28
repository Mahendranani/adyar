import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function FestivalsSection({ id = "festivals" }) {
  const { t } = useLanguage();
  return (
    <section id={id} className="py-15 px-4 sm:px-6 lg:px-8 max-w-10xl  bg-[var(--color-cream)] mx-auto w-full scroll-mt-20">
      <div className="text-center mb-16">
        <div className="relative inline-block mb-4">
          <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-[0.05] pointer-events-none select-none font-serif -z-0">
            ॐ
          </span>
          <span className="relative z-10 text-[var(--color-saffron)] font-bold uppercase text-sm block">
            {t("|| Our Traditions ||", "|| ನಮ್ಮ ಸಂಪ್ರದಾಯಗಳು ||", "|| हमारी परंपराएं ||")}
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] mb-6">{t("Festivals & Celebrations", "ಹಬ್ಬಗಳು ಮತ್ತು ಉತ್ಸವಗಳು", "त्यौहार और उत्सव")}</h2>
        <div className="w-24 h-1 bg-[var(--color-saffron)] mx-auto"></div>
      </div>

      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-row mb-24 min-h-[300px]">
        <div className="relative w-2/5 h-auto min-h-[250px]">
          <Image src="/images/6.jpeg" alt="Horakanike Tradition" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-white"></div>
        </div>
        <div className="w-3/5 p-6 md:p-16 flex flex-col justify-center bg-white relative">
          <h3 className="text-md md:text-md font-bold text-[var(--color-text-dark)] mb-3 md:mb-4">{t("The Horakanike Tradition", "ಹೊರಕಾಣಿಕೆ ಪರಂಪರೆ", "होरकानिके परंपरा")}</h3>
          <p className="text-gray-700 text-sm md:text-lg leading-relaxed">
            {t("The Horakanike tradition represents collective devotion where devotees offer items to support temple celebrations. This beautiful practice highlights the core values of unity and selfless service.",
               "ಹೊರಕಾಣಿಕೆ ಸಂಪ್ರದಾಯವು ಸಾಮೂಹಿಕ ಭಕ್ತಿಯನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತದೆ, ಅಲ್ಲಿ ಭಕ್ತರು ದೇವಸ್ಥಾನದ ಸಂಭ್ರಮಕ್ಕೆ ವಸ್ತುಗಳನ್ನು ಅರ್ಪಿಸುತ್ತಾರೆ. ಈ ಸುಂದರ ಆಚರಣೆಯು ಏಕತೆ ಮತ್ತು ನಿಸ್ವಾರ್ಥ ಸೇವೆಯ ಮೌಲ್ಯವನ್ನು ತೋರಿಸುತ್ತದೆ.",
               "होरकानिके परंपरा सामूहिक भक्ति का प्रतिनिधित्व करती है जहाँ भक्त मंदिर के उत्सवों का समर्थन करने के लिए वस्तुओं का अर्पण करते हैं। यह सुंदर प्रथा एकता और निस्वार्थ सेवा के मूल मूल्यों को उजागर करती है।")}
          </p>
        </div>
      </div>

      {/* Major Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          {
            title: t("Hanuman Jayanti", "ಹನುಮ ಜಯಂತಿ", "हनुमान जयंती"),
            description: t("The grandest celebration marking the birth of Lord Hanuman with flower decorations, bhajans, and special poojas.",
                           "ಪುಷ್ಪಾಲಂಕಾರ, ಭಜನೆ ಮತ್ತು ವಿಶೇಷ ಪೂಜೆಗಳೊಂದಿಗೆ ಭಗವಾನ್ ಹನುಮಂತನ ಜನ್ಮದಿನವನ್ನು ಆಚರಿಸುವ ಭವ್ಯ ಉತ್ಸವ.",
                           "पुष्प सज्जा, भजनों और विशेष पूजाओं के साथ भगवान हनुमान के जन्म के उपलक्ष्य में सबसे बड़ा उत्सव।"),
            image: "/images/3.jpeg"
          },
          {
            title: t("Horakanike Procession", "ಹೊರಕಾಣಿಕೆ ಮೆರವಣಿಗೆ", "होरकानिके जुलूस"),
            description: t("A monumental event where devotees bring offerings in a grand procession with traditional music.",
                           "ಭಕ್ತರು ಸಾಂಪ್ರದಾಯಿಕ ಮಂಗಳವಾದ್ಯಗಳೊಂದಿಗೆ ಹೊರಕಾಣಿಕೆ ವಸ್ತುಗಳನ್ನು ಭವ್ಯ ಮೆರವಣಿಗೆಯಲ್ಲಿ ತರುವ ಪ್ರಮುಖ ಘಟನೆ.",
                           "एक ऐतिहासिक कार्यक्रम जहाँ भक्त पारंपरिक संगीत के साथ एक भव्य जुलूस में अर्पण लाते हैं।"),
            image: "/images/1.jpeg"
          },
          {
            title: t("Special Events", "ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮಗಳು", "विशेष कार्यक्रम"),
            description: t("Monthly religious gatherings and auspicious celebrations bringing the community together.",
                           "ಸಮುದಾಯವನ್ನು ಒಂದುಗೂಡಿಸುವ ಮಾಸಿಕ ಧಾರ್ಮಿಕ ಕೂಟಗಳು ಮತ್ತು ಮಂಗಳಕರ ಆಚರಣೆಗಳು.",
                           "मासिक धार्मिक सभाएं और शुभ उत्सव जो समुदाय को एक साथ लाते हैं।"),
            image: "/images/5.jpeg"
          }
        ].map((fest, idx) => (
          <div key={idx} className="bg-white overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-[var(--color-saffron)] group">
            <div className="relative h-48 w-full overflow-hidden">
              <Image 
                src={fest.image} 
                alt={fest.title} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500" 
              />
            </div>
            <div className="p-8 text-center">
              <h3 className="text-xl font-serif font-bold text-[var(--color-text-dark)] mb-4">{fest.title}</h3>
              <p className="text-gray-600 leading-relaxed">{fest.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
