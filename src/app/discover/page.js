"use client";
import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";

export default function DiscoverPage() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);

  const locations = [
    {
      id: "mahalingeshwara",
      title: {
        en: "Adyar Mahalingeshwara Temple",
        kn: "ಅಡ್ಯಾರ್ ಮಹಾಲಿಂಗೇಶ್ವರ ದೇವಸ್ಥಾನ",
        hi: "अड्यार महालिंगेश्वर मंदिर"
      },
      description: {
        en: "A serene and ancient Shiva temple located just a short distance from our Gudi. Known for its peaceful atmosphere and traditional coastal architecture, it provides a perfect spiritual extension to your visit.",
        kn: "ನಮ್ಮ ಗುಡಿಯಿಂದ ಸ್ವಲ್ಪ ದೂರದಲ್ಲೇ ಇರುವ ಈ ಪುರಾತನ ಶಿವ ದೇವಾಲಯವು ಪ್ರಶಾಂತತೆಗೆ ಹೆಸರುವಾಸಿಯಾಗಿದೆ. ಸಾಂಪ್ರದಾಯಿಕ ಕರಾವಳಿ ಶೈಲಿಯ ವಾಸ್ತುಶಿಲ್ಪವನ್ನು ಹೊಂದಿರುವ ಈ ದೇಗುಲವು ಭಕ್ತರಿಗೆ ದೈವಿಕ ಅನುಭವ ನೀಡುತ್ತದೆ.",
        hi: "हमारे गुड़ी से कुछ ही दूरी पर स्थित यह एक शांत और प्राचीन शिव मंदिर है। अपने शांतिपूर्ण वातावरण और पारंपरिक तटीय वास्तुकला के लिए जाना जाने वाला यह मंदिर आपकी यात्रा को एक पूर्ण आध्यात्मिक अनुभव प्रदान करता है।"
      },
      image: "/images/templemalingeshwara/shiva1.png",
      distance: "1.2 km",
      mapLink: "https://maps.app.goo.gl/8v3R6wVQdD5N7Jyx5"
    },
    {
      id: "saripalla",
      title: {
        en: "Saripalla View Point (Adyar Hills)",
        kn: "ಸರಿಪಳ್ಳ ವೀವ್ ಪಾಯಿಂಟ್ (ಅಡ್ಯಾರ್ ಗುಡ್ಡ)",
        hi: "सरिपल्ला व्यू पॉइंट (अड्यार पहाड़ियां)"
      },
      description: {
        en: "Also known as Kolcharpadav Hill Station, this spot offers a breathtaking 360-degree panoramic view of Mangalore city, the Arabian Sea, and the Western Ghats. It's an ideal location for nature lovers and sunset enthusiasts.",
        kn: "ಕೊಳ್ಚರಪದವು ಹಿಲ್ ಸ್ಟೇಷನ್ ಎಂದೂ ಕರೆಯಲ್ಪಡುವ ಈ ಸ್ಥಳವು ಮಂಗಳೂರು ನಗರ, ಅರಬ್ಬೀ ಸಮುದ್ರ ಮತ್ತು ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ 360 ಡಿಗ್ರಿ ವಿಹಂಗಮ ನೋಟವನ್ನು ನೀಡುತ್ತದೆ. ಪ್ರಕೃತಿ ಪ್ರೇಮಿಗಳಿಗೆ ಮತ್ತು ಸೂರ್ಯಾಸ್ತ ವೀಕ್ಷಿಸಲು ಇದು ಅತ್ಯುತ್ತಮ ತಾಣ.",
        hi: "कोलचारपडव हिल स्टेशन के रूप में भी जाना जाने वाला यह स्थान मैंगलोर शहर, अरब सागर और पश्चिमी घाट का लुभावनी 360-डिग्री मनोरम दृश्य प्रस्तुत करता है। यह प्रकृति प्रेमियों और सूर्यास्त के शौकीनों के लिए एक आदर्श स्थान है।"
      },
      image: "/images/saripalla/view3.webp",
      distance: "3.5 km",
      mapLink: "https://maps.app.goo.gl/kY58e2K9vD2m6J6x7"
    },
    {
      id: "waterfalls",
      title: {
        en: "Adyar Falls & Trekking",
        kn: "ಅಡ್ಯಾರ್ ಜಲಪಾತ ಮತ್ತು ಟ್ರೆಕ್ಕಿಂಗ್",
        hi: "अड्यार फॉल्स और ट्रेकिंग"
      },
      description: {
        en: "Hidden in the lush greenery of Adyar, these seasonal waterfalls are a hidden gem. A short trek through the forest leads you to a tranquil spot perfect for a quiet escape into nature's lap.",
        kn: "ಅಡ್ಯಾರ್‌ನ ಹಚ್ಚಹಸಿರಿನ ನಡುವೆ ಅಡಗಿರುವ ಈ ಕಾಲೋಚಿತ ಜಲಪಾತಗಳು ಒಂದು ಸುಂದರ ರತ್ನದಂತೆ ಇವೆ. ಅರಣ್ಯದ ಮೂಲಕ ಸಣ್ಣ ಚಾರಣವು ನಿಮ್ಮನ್ನು ಪ್ರಕೃತಿಯ ಮಡಿಲಿಗೆ ಕೊಂಡೊಯ್ಯುತ್ತದೆ.",
        hi: "अड्यार की हरी-भरी हरियाली में छिपा यह मौसमी झरना एक अनमोल रत्न है। जंगल के माध्यम से एक छोटी ट्रेक आपको प्रकृति की गोद में एक शांत स्थान पर ले जाती है।"
      },
      image: "/images/adyar_falls&trekking/falls6.webp",
      distance: "4.0 km",
      mapLink: "https://maps.app.goo.gl/8v3R6wVQdD5N7Jyx5"
    },
    {
      id: "bridge",
      title: {
        en: "Netravati River View (Adyar Bridge)",
        kn: "ನೇತ್ರಾವತಿ ನದಿ ನೋಟ (ಅಡ್ಯಾರ್ ಸೇತುವೆ)",
        hi: "नेत्रवती नदी दृश्य (अड्यार पुल)"
      },
      description: {
        en: "The newly constructed bridge across the Netravati river offers a stunning view of the vast river banks and rural landscape. It's a favorite spot for evening walks and photography, especially during the moonlit nights.",
        kn: "ನೇತ್ರಾವತಿ ನದಿಗೆ ಅಡ್ಡಲಾಗಿ ನಿರ್ಮಿಸಲಾದ ಈ ಹೊಸ ಸೇತುವೆಯು ನದಿಯ ತೀರ ಮತ್ತು ಗ್ರಾಮೀಣ ಭೂದೃಶ್ಯದ ಅದ್ಭುತ ನೋಟವನ್ನು ನೀಡುತ್ತದೆ. ಸಂಜೆಯ ನಡಿಗೆ ಮತ್ತು ಛಾಯಾಗ್ರಹಣಕ್ಕೆ ಇದು ನೆಚ್ಚಿನ ತಾಣವಾಗಿದೆ.",
        hi: "नेत्रवती नदी पर बना यह नया पुल विशाल नदी तटों और ग्रामीण परिदृश्य का शानदार दृश्य प्रस्तुत करता है। यह शाम की सैर और फोटोग्राफी के लिए एक पसंदीदा स्थान है।"
      },
      image: "/images/adyarbridge/oreobridge.webp",
      distance: "2.5 km",
      mapLink: "https://maps.app.goo.gl/8v3R6wVQdD5N7Jyx5"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-0 pb-20 bg-[var(--color-light-cream)]">
      {/* Page Header */}
      <section className="relative py-15 h-100 w-full bg-[var(--color-saffron)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40 select-none pointer-events-none">
          <Image 
            src="/images/saripalla/view2.webp" 
            alt="Discover" 
            fill 
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 drop-shadow-md">
            {t("Discover Nearby Attractions", "ಹತ್ತಿರದ ಆಕರ್ಷಣೆಗಳನ್ನು ಶೋಧಿಸಿ", "आस-पास के आकर्षणों की खोज करें")}
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            {t("Explore the spiritual centers and natural wonders surrounding our sacred temple. A journey through the heart of Adyar.",
               "ನಮ್ಮ ಪವಿತ್ರ ದೇವಾಲಯದ ಸುತ್ತಮುತ್ತಲಿನ ಆಧ್ಯಾತ್ಮಿಕ ಕೇಂದ್ರಗಳು ಮತ್ತು ನೈಸರ್ಗಿಕ ಅದ್ಭುತಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
               "हमारे पवित्र मंदिर के आसपास के आध्यात्मिक केंद्रों और प्राकृतिक अजूबों का अन्वेषण करें।")}
          </p>
        </div>
      </section>

      {/* Content Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 divide-y divide-[var(--color-saffron)]/10">
        {locations.map((loc, index) => (
          <section key={loc.id} className={`py-16 md:py-24 flex flex-col md:flex-row gap-12 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            {/* Image Area */}
            <div className="w-full md:w-1/2 group">
              <div 
                className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform transition-all duration-500 group-hover:scale-105 group-hover:-rotate-1 cursor-pointer"
                onClick={() => setSelectedImage(loc.image)}
              >
                <Image
                  src={loc.image}
                  alt={t(loc.title.en, loc.title.kn, loc.title.hi)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full text-white font-medium uppercase text-xs border border-white/30 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    {t("View Full", "ಪೂರ್ತಿ ನೋಡಿ", "पूरा देखें")}
                  </span>
                </div>
                {/* Distance Badge */}
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold text-[var(--color-saffron)] shadow-lg uppercase ">
                  {t(`${loc.distance} from Temple`, `ದೇವಸ್ಥಾನದಿಂದ ${loc.distance}`, `मंदिर से ${loc.distance}`)}
                </div>
              </div>
            </div>

            {/* Text Area */}
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-dark)] mb-6 leading-tight border-b-2 border-[var(--color-saffron)] pb-4 inline-block self-start">
                {t(loc.title.en, loc.title.kn, loc.title.hi)}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                {t(loc.description.en, loc.description.kn, loc.description.hi)}
              </p>
              
              <Button
                variant="outline"
                className="mt-6 self-start px-4 py-1.5 text-[10px] border-[var(--color-saffron)] text-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-white rounded-lg shadow-sm"
                onClick={() => window.open(loc.mapLink, "_blank")}
              >
                {t("More Info", "ಹೆಚ್ಚಿನ ಮಾಹಿತಿ", "अधिक जानकारी")}
              </Button>
            </div>
          </section>
        ))}
      </div>

      {/* Footer Call to Action */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="w-16 h-1 w-full bg-[var(--color-gold)] mx-auto mb-10"></div>
          <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-6 italic">
            {t("\"Nature is the art of God\"", "\"ಪ್ರಕೃತಿಯು ದೇವರ ಕಲೆ\"", "\"प्रकृति भगवान की कला है\"")}
          </h3>
          <p className="text-gray-500 max-w-xl mx-auto">
            {t("Extend your pilgrimage by visiting these beautiful locations that reflect the divine creation surrounding Sri Veeranjaneya Swamy Temple.",
               "ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನದ ಸುತ್ತಮುತ್ತಲಿನ ದೈವಿಕ ಸೃಷ್ಟಿಯನ್ನು ಪ್ರತಿಬಿಂಬಿಸುವ ಈ ಸುಂದರ ಸ್ಥಳಗಳಿಗೆ ಭೇಟಿ ನೀಡುವ ಮೂಲಕ ನಿಮ್ಮ ಯಾತ್ರೆಯನ್ನು ವಿಸ್ತರಿಸಿ.",
               "श्री वीरान्जनेय स्वामी मंदिर के आसपास की दिव्य रचना को दर्शाने वाले इन सुंदर स्थानों की यात्रा करके अपनी तीर्थयात्रा का विस्तार करें।")}
          </p>
        </div>
      </section>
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
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 group"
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
