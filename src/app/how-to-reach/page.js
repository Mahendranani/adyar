"use client";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";

export default function HowToReachPage() {
  const { t } = useLanguage();

  const locations = [
    {
      id: "ksrtc",
      title: t("From KSRTC Bus Stand", "ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ ಬಸ್ ನಿಲ್ದಾಣದಿಂದ", "केएसआरटीसी बस स्टैंड से"),
      distance: t("Approx. 12 km via NH 75. Take a bus or auto towards Adyar.", "ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿ 75 ರ ಮೂಲಕ ಸುಮಾರು 12 ಕಿ.ಮೀ. ಅಡ್ಯಾರ್ ಕಡೆಗೆ ಬಸ್ ಅಥವಾ ಆಟೋ ಮೂಲಕ ಬರಬಹುದು.", "लगभग 12 किमी एनएच 75 के माध्यम से। अड्यार की ओर बस या ऑटो लें।"),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M8 7h8m0 0v8a2 2 0 01-2 2H10a2 2 0 01-2-2v-8m8 0h2a2 2 0 012 2v8a2 2 0 01-2 2h-2m-10 0H8a2 2 0 01-2-2v-8a2 2 0 012-2h2" />
        </svg>
      ),
      mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d31118.8152569503!2d74.8510834!3d12.853245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3ba35a3978000001%3A0x600b3e6c6b416e8e!2sKSRTC%20Bus%20Stand%2C%20Mangalore!3m2!1d12.883711!2d74.8457731!4m5!1s0x3ba35741b5d6f3df%3A0x6b8d3f1a2a4b8b6e!2sAdyar%20Sri%20Veeranjaneya%20Swamy%20Temple!3m2!1d12.853245!2d74.912662!5e0!3m2!1sen!2sin!4v1711560000000!5m2!1sen!2sin"
    },
    {
      id: "statebank",
      title: t("From State Bank, Mangalore", "ಸ್ಟೇಟ್ ಬ್ಯಾಂಕ್, ಮಂಗಳೂರಿನಿಂದ", "स्टेट बैंक, मंगलौर से"),
      distance: t("Approx. 11 km via NH 75 towards Adyar.", "ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿ 75 ರ ಮೂಲಕ ಅಡ್ಯಾರ್ ಕಡೆಗೆ ಸುಮಾರು 11 ಕಿ.ಮೀ.", "अड्यार की ओर एनएच 75 के माध्यम से लगभग 11 किमी।"),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d31118.8152569503!2d74.8510834!3d12.853245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3ba35a2600000001%3A0x7d6b3e6c6b416e8e!2sState%20Bank%20of%20India%2C%20Mangalore!3m2!1d12.862411!2d74.8398731!4m5!1s0x3ba35741b5d6f3df%3A0x6b8d3f1a2a4b8b6e!2sAdyar%20Sri%20Veeranjaneya%20Swamy%20Temple!3m2!1d12.853245!2d74.912662!5e0!3m2!1sen!2sin!4v1711560000000!5m2!1sen!2sin"
    },
    {
      id: "railway",
      title: t("From Mangalore Central Railway Station", "ಮಂಗಳೂರು ಸೆಂಟ್ರಲ್ ರೈಲ್ವೆ ನಿಲ್ದಾಣದಿಂದ", "मंगलौर सेंट्रल रेलवे स्टेशन से"),
      distance: t("Approx. 13 km. Head towards NH 75 via Padil and continue to Adyar.", "ಸುಮಾರು 13 ಕಿ.ಮೀ. ಪಡೀಲ್ ಮೂಲಕ ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿ 75ರ ಕಡೆಗೆ ಸಾಗಿ ಅಡ್ಯಾರ್‌ಗೆ ತಲುಪಿ.", "लगभग 13 किमी। पडिल के माध्यम से एनएच 75 की ओर बढ़ें और अड्यार तक जारी रखें।"),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d31118.8152569503!2d74.8510834!3d12.853245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3ba35a2600000001%3A0x6b8d3f1a2a4b8b6e!2sMangalore%20Central%20Railway%20Station!3m2!1d12.864411!2d74.8438731!4m5!1s0x3ba35741b5d6f3df%3A0x6b8d3f1a2a4b8b6e!2sAdyar%20Sri%20Veeranjaneya%20Swamy%20Temple!3m2!1d12.853245!2d74.912662!5e0!3m2!1sen!2sin!4v1711560000000!5m2!1sen!2sin"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-0 bg-[var(--color-light-cream)]">
      {/* Header */}

      <section className="h-100 sm:h-80 bg-gray-200 relative w-full flex items-center justify-center overflow-hidden">
        {/* Simulating a map visual or hero image depending on available setup */}
        <div className="absolute inset-0 bg-[var(--color-saffron)] opacity-90">
          <div className="absolute inset-0 z-0 opacity-40 select-none pointer-events-none">
            <Image 
              src="/images/saripalla/view5.webp" 
              alt="Discover" 
              fill 
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)] via-transparent to-[var(--color-saffron)] opacity-40"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            {t("How to Reach the Temple", "ದೇವಸ್ಥಾನಕ್ಕೆ ತಲುಪುವುದು ಹೇಗೆ", "मंदिर तक कैसे पहुँचें")}
          </h1>
          <p className="text-lg text-white italic max-w-2xl mx-auto">
          {t("Find directions from major landmarks in Mangalore to the temple", "ಮಂಗಳೂರಿನ ಪ್ರಮುಖ ಸ್ಥಳಗಳಿಂದ ದೇವಸ್ಥಾನಕ್ಕೆ ತಲುಪುವ ದಾರಿಗಳನ್ನು ತಿಳಿಯಿರಿ", "मंगलौर के प्रमुख स्थलों से मंदिर तक के मार्ग खोजें।")}
        </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8 w-full space-y-16 pb-24">
        {/* Main Temple Location */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[var(--color-gold)]/20">
          <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-gray-100 bg-gradient-to-r from-white to-[var(--color-light-cream)]">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[var(--color-saffron)]/10 rounded-full text-[var(--color-saffron)] mt-1">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-serif font-bold text-[var(--color-text-dark)]">{t("Temple Location", "ದೇವಸ್ಥಾನದ ಸ್ಥಳ", "मंदिर का स्थान")}</h2>
                <p className="text-gray-600 mt-1 leading-relaxed">
                  {t("Adyar, Mangalore, Karnataka - 575007 — Near Sahyadri College on the National Highway", "ಅಡ್ಯಾರ್, ಮಂಗಳೂರು, ಕರ್ನಾಟಕ - 575007 — ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿಯಲ್ಲಿ ಸಹ್ಯಾದ್ರಿ ಕಾಲೇಜಿನ ಹತ್ತಿರ", "अड्यार, मंगलौर, कर्नाटक - 575007 — राष्ट्रीय राजमार्ग पर सह्याद्री कॉलेज के पास")}
                </p>
              </div>
            </div>
            <Button
              href="https://maps.app.goo.gl/kXvA4"
              variant="outline"
              className="w-full md:w-auto text-sm py-2.5"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("Open in Maps", "ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ", "मैप्स में खोलें")} 
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Button>
          </div>
          <div className="aspect-video w-full h-[400px] min-h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.845815349581!2d74.912662!3d12.853245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35741b5d6f3df%3A0x6b8d3f1a2a4b8b6e!2sAdyar%20Sri%20Veeranjaneya%20Swamy%20Temple!5e0!3m2!1sen!2sin!4v1711550000000!5m2!1sen!2sin"
              width="100%"
              height="500px"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Route Details */}
        <div className="grid grid-cols-1 gap-16">
          {locations.map((loc) => (
            <div key={loc.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="p-6 md:p-8 bg-gradient-to-br from-[var(--color-light-cream)] to-white border-b border-gray-100">
                <div className="flex items-start gap-5">
                  <div className="p-3.5 bg-[var(--color-saffron)] text-white rounded-2xl shadow-lg transform -rotate-3">
                    {loc.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)]">{loc.title}</h3>
                    <p className="text-gray-600 mt-2 leading-relaxed">{loc.distance}</p>
                  </div>
                </div>
              </div>
              <div className="aspect-video w-full h-[300px] min-h-[300px]">
                <iframe
                  src={loc.mapUrl}
                  width="100%"
                  height="300px"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
