"use client";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function FestivalsPage() {
  const { t } = useLanguage();

  const festivals = [
    {
      title: {
        en: "Hanuman Jayanti",
        kn: "ಹನುಮ ಜಯಂತಿ",
        hi: "हनुमान जयंती"
      },
      description: {
        en: "The grandest celebration of the year marking the birth of Lord Hanuman. The temple is adorned with exquisite flower decorations, and continuous bhajans and special poojas are conducted from dawn to dusk.",
        kn: "ವರ್ಷದ ಅತ್ಯಂತ ಭವ್ಯ ಆಚರಣೆ, ಭಗವಾನ್ ಹನುಮಂತನ ಜನ್ಮದಿನ. ದೇವಾಲಯವನ್ನು ಹೂವುಗಳಿಂದ ಸುಂದರವಾಗಿ ಅಲಂಕರಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಮುಂಜಾನೆಯಿಂದ ಸಂಜೆಯವರೆಗೆ ನಿರಂತರ ಭಜನೆ ಮತ್ತು ವಿಶೇಷ ಪೂಜೆಗಳು ನಡೆಯುತ್ತವೆ.",
        hi: "भगवान हनुमान के जन्म का वर्ष का सबसे भव्य उत्सव। मंदिर को उत्कृष्ट पुष्प सजावट से सजाया गया है, और भोर से शाम तक निरंतर भजन और विशेष पूजा आयोजित की जाती है।"
      },
      image: "/images/3.jpeg"
    },
    {
      title: {
        en: "Horakanike Procession",
        kn: "ಹೊರಕಾಣಿಕೆ ಮೆರವಣಿಗೆ",
        hi: "होरकानिके जुलूस"
      },
      description: {
        en: "A monumental event where devotees collectively bring offerings from various parts of the region to the temple in a grand procession accompanied by traditional music and dance.",
        kn: "ದೂರದ ಊರುಗಳಿಂದ ಭಕ್ತಾದಿಗಳು ಮೆರವಣಿಗೆಯ ಮೂಲಕ ದೇವಸ್ಥಾನಕ್ಕೆ ವಿವಿಧ ಕಾಣಿಕೆಗಳನ್ನು ತರುವ ಸಾಂಪ್ರದಾಯಿಕ ಕಾರ್ಯಕ್ರಮ. ಇದು ಮಂಗಳೂರು ಭಾಗದ ಒಂದು ವಿಶಿಷ್ಟ ಮತ್ತು ಭವ್ಯ ಮೆರವಣಿಗೆಯಾಗಿದೆ.",
        hi: "एक स्मारकीय कार्यक्रम जहाँ भक्त सामूहिक रूप से क्षेत्र के विभिन्न हिस्सों से पारंपरिक संगीत और नृत्य के साथ एक भव्य जुलूस में मंदिर में प्रसाद लाते हैं।"
      },
      image: "/images/1.jpeg"
    },
    {
      title: {
        en: "Monthly & Annual Events",
        kn: "ಮಾಸಿಕ ಮತ್ತು ವಾರ್ಷಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",
        hi: "मासिक और वार्षिक कार्यक्रम"
      },
      description: {
        en: "The temple hosts various religious gatherings, special poojas on auspicious days, and community prayer circles throughout the calendar year.",
        kn: "ವರ್ಷವಿಡೀ ವಿವಿಧ ಧಾರ್ಮಿಕ ಕೂಟಗಳು, ಶುಭ ದಿನಗಳಲ್ಲಿ ವಿಶೇಷ ಪೂಜೆಗಳು ಮತ್ತು ಸಮುದಾಯ ಪ್ರಾರ್ಥನಾ ಸಭೆಗಳನ್ನು ದೇವಾಲಯವು ಆಯೋಜಿಸುತ್ತದೆ.",
        hi: "मंदिर पूरे कैलेंडर वर्ष में विभिन्न धार्मिक सभाओं, शुभ दिनों पर विशेष पूजा और सामुदायिक प्रार्थना मंडलियों की मेजबानी करता है।"
      },
      image: "/images/5.jpeg"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-0">
      {/* Page Header */}
      <section className="py-24 h-100 w-full bg-[var(--color-saffron)] text-center text-white relative flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <Image
            src="/images/9.jpeg"
            alt="Festival Background"
            fill
            className="object-cover mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-saffron)] to-transparent opacity-60"></div>
        </div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 drop-shadow-md">
            {t("Festivals & Celebrations", "ಹಬ್ಬಗಳು ಮತ್ತು ಆಚರಣೆಗಳು", "त्यौहार और उत्सव")}
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto italic font-serif">
            {t("\"Celebrating Devotion, Together.\"", "\"ಭಕ್ತಿಯ ಆಚರಣೆ, ಜೊತೆಯಾಗಿ.\"", "\"भक्ति का उत्सव, एक साथ।\"")}
          </p>
        </div>
      </section>

      {/* Horakanike Highlight Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col md:flex-row min-h-[300px]">

          <div className="relative w-full md:w-2/5 h-[250px] md:h-auto">
            <Image
              src="/images/1.jpeg"
              alt="Horakanike Tradition"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-white hidden md:block"></div>
          </div>

          <div className="w-full md:w-3/5 p-8 md:p-16 flex flex-col justify-center bg-white relative">
            <span className="text-[var(--color-saffron)] font-bold uppercase text-sm mb-4">
              {t("Our Tradition", "ನಮ್ಮ ಸಂಪ್ರದಾಯ", "हमारी परंपरा")}
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--color-text-dark)] mb-4 md:mb-6">
              {t("The Horakanike Tradition", "ಹೊರಕಾಣಿಕೆ ಸಂಪ್ರದಾಯ", "होरकानिके परंपरा")}
            </h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              {t("The Horakanike tradition represents collective devotion where devotees offer items to support temple celebrations. This beautiful practice highlights the core values of unity and selfless service, ensuring that our festivals remain a community-driven celebration.",
                 "ಹೊರಕಾಣಿಕೆ ಸಂಪ್ರದಾಯವು ಸಾಮೂಹಿಕ ಭಕ್ತಿಯನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತದೆ, ಇಲ್ಲಿ ಭಕ್ತರು ದೇವಸ್ಥಾನದ ಆಚರಣೆಗಳನ್ನು ಬೆಂಬಲಿಸಲು ವಸ್ತುಗಳನ್ನು ಅರ್ಪಿಸುತ್ತಾರೆ. ಈ ಸುಂದರ ಅಭ್ಯಾಸವು ಏಕತೆ ಮತ್ತು ನಿಸ್ವಾರ್ಥ ಸೇವೆಯ ಮೌಲ್ಯಗಳನ್ನು ಎತ್ತಿ ತೋರಿಸುತ್ತದೆ.",
                 "होरकानिके परंपरा सामूहिक भक्ति का प्रतिनिधित्व करती है जहाँ भक्त मंदिर के उत्सवों का समर्थन करने के लिए वस्तुएँ अर्पित करते हैं। यह सुंदर अभ्यास एकता और निस्वार्थ सेवा के मूल मूल्यों पर प्रकाश डालता है।")}
            </p>
          </div>
        </div>
      </section>

      {/* Major Events Grid */}
      <section className="py-24 bg-[var(--color-light-cream)] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-dark)] mb-4">
              {t("Major Events", "ಪ್ರಮುಖ ಕಾರ್ಯಕ್ರಮಗಳು", "प्रमुख कार्यक्रम")}
            </h2>
            <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {festivals.map((fest, idx) => (
              <div key={idx} className="bg-white overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-[var(--color-saffron)] group">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={fest.image} 
                    alt={t(fest.title.en, fest.title.kn, fest.title.hi)} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-4">
                    {t(fest.title.en, fest.title.kn, fest.title.hi)}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {t(fest.description.en, fest.description.kn, fest.description.hi)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
