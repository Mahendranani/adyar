"use client";
import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";

export default function PoojasPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    seva: "",
    gotra: "",
    nakshatra: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t("Seva booking request submitted successfully! We will contact you shortly.",
            "ಸೇವಾ ಬುಕಿಂಗ್ ವಿನಂತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ! ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.",
            "सेवा बुकिंग अनुरोध सफलतापूर्वक जमा किया गया! हम जल्द ही आपसे संपर्क करेंगे।"));
  };

  const dailySevas = [
    { 
      en: "Shanidhosha Nivaranartha Mukhyaprana Pooja", 
      kn: "ಶನಿದೋಷ ನಿವಾರಣಾರ್ಥ ಮುಖ್ಯಪ್ರಾಣ ಪೂಜೆ", 
      hi: "शनिदोष निवारणार्थ मुख्यप्राण पूजा",
      price: "100" 
    },
    { 
      en: "Sahasradeepankara Sahitha Rangapooja, Pavamana Rathotsava", 
      kn: "ಸಹಸ್ರದೀಪಂಕರ್ ಸಹಿತ ರಂಗಪೂಜೆ, ಪವಮಾನ ರಥೋತ್ಸವ", 
      hi: "सहस्रदीपंकर सहित रंगपूजा, पवमान रथोत्सव",
      price: "6,000" 
    },
    { 
      en: "Sarva Seva", 
      kn: "ಸರ್ವ ಸೇವೆ", 
      hi: "सर्व सेवा",
      price: "600" 
    }
  ];
  const specialSevas = [
    { 
      en: "Gou Pooja (Inform one day before)", 
      kn: "ಗೋ ಪೂಜೆ (ಒಂದು ದಿನ ಮುಂಚಿತವಾಗಿ ತಿಳಿಸಿ)", 
      hi: "गौ पूजा (एक दिन पहले सूचित करें)",
      price: "1,000" 
    },
    { 
      en: "Vahana Pooja", 
      kn: "ವಾಹನ ಪೂಜೆ", 
      hi: "वाहन पूजा",
      price: "80" 
    },
    { 
      en: "Shashwatha Annadana Seva", 
      kn: "ಶಾಶ್ವತ ಅನ್ನದಾನ ಸೇವೆ", 
      hi: "शाश्वत अन्नदान सेवा",
      price: "25,000" 
    }
  ];

  const allSevas = [...dailySevas, ...specialSevas];

  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Page Header */}
      <section className="py-20 bg-[var(--color-saffron)] text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)]/40 to-[var(--color-deep-red)]/20 mix-blend-overlay"></div>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 drop-shadow-md">{t("Poojas & Sevas", "ಪೂಜೆಗಳು ಮತ್ತು ಸೇವೆಗಳು", "पूजा और सेवा")}</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            {t("Participate in the divine rituals and seek the blessings of Lord Veeranjaneya.",
               "ಭಗವಂತನ ದೈವೀ ಆಚರಣೆಗಳಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಿ ಮತ್ತು ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿಯ ಕೃಪೆಗೆ ಪಾತ್ರರಾಗಿ.",
               "दिव्य अनुष्ठानों में भाग लें और भगवान वीरान्जनेय का आशीर्वाद प्राप्त करें।")}
          </p>
        </div>
      </section>

      {/* Sevas Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allSevas.map((seva, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 shadow-md border border-[var(--color-saffron)]/10 hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
              {/* Om Watermark */}
              <div className="absolute top-4 right-4 text-4xl text-[var(--color-saffron)]/5 font-serif select-none group-hover:text-[var(--color-saffron)]/10 transition-colors">
                ॐ
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-[var(--color-text-dark)] mb-4 min-h-[56px] leading-tight">
                  {t(seva.en, seva.kn, seva.hi)}
                </h3>
                
                <div className="inline-block bg-[var(--color-light-cream)] px-4 py-1 rounded-lg border border-[var(--color-saffron)]/20 mb-8">
                  <span className="text-[var(--color-saffron)] font-bold">₹{seva.price}</span>
                </div>

                <div className="space-y-3">
                  <a 
                    href="tel:+91XXXXXXXXXX" 
                    className="flex items-center justify-center space-x-2 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[var(--color-saffron)] to-orange-500 text-white font-bold text-sm tracking-widest uppercase shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.47 5.47L11 13.04a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <span>{t("Book via Call", "ಕರೆ ಮೂಲಕ ಕಾಯ್ದಿರಿಸಿ", "कॉल के माध्यम से बुक करें")}</span>
                  </a>
                  
                  <a 
                    href="https://wa.me/91XXXXXXXXXX" 
                    className="flex items-center justify-center space-x-2 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-600 to-[var(--color-deep-red)] text-white font-bold text-sm tracking-widest uppercase shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.626 1.433h.005c6.554 0 11.89-5.335 11.893-11.892a11.826 11.826 0 00-3.461-8.413" />
                    </svg>
                    <span>{t("Book via WhatsApp", "ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಕಾಯ್ದಿರಿಸಿ", "व्हाट्सएप के माध्यम से बुक करें")}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="book-seva" className="py-20 bg-gray-50 border-t border-gray-100 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-5">
            
            {/* Form Left Side - Decorative */}
            <div className="md:col-span-2 bg-[var(--color-saffron)] p-10 text-white flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-20 text-9xl -mr-8 -mt-8">🕉️</div>
              <h3 className="text-3xl font-serif font-bold mb-4 z-10 drop-shadow-sm">{t("Book Your Seva Online", "ನಿಮ್ಮ ಸೇವೆಯನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ", "अपनी सेवा ऑनलाइन बुक करें")}</h3>
              <p className="text-white/90 leading-relaxed mb-8 z-10">
                {t("Participate in temple rituals conveniently by booking your offering online. Fill in your details and select your desired seva.",
                   "ದೇವಸ್ಥಾನದ ಧಾರ್ಮಿಕ ವಿಧಿಗಳಲ್ಲಿ ಸುಲಭವಾಗಿ ಪಾಲ್ಗೊಳ್ಳಲು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ. ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ಸೇವೆಯನ್ನು ಆರಿಸಿ.",
                   "ऑनलाइन बुकिंग करके मंदिर के अनुष्ठानों में आसानी से भाग लें। अपना विवरण भरें और अपनी इच्छित सेवा चुनें।")}
              </p>
              <div className="mt-auto z-10">
                <p className="text-sm text-white/70 mb-1">{t("Need help?", "ಸಹಾಯ ಬೇಕೇ?", "सहायता चाहिए?")}</p>
                <p className="font-semibold text-lg">+91 XXXXX XXXXX</p>
              </div>
            </div>

            {/* Form Right Side */}
            <div className="md:col-span-3 p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Full Name *", "ಪೂರ್ಣ ಹೆಸರು *", "पूरा नाम *")}</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder={t("Your name", "ನಿಮ್ಮ ಹೆಸರು", "आपका नाम")} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Phone Number *", "ದೂರವಾಣಿ ಸಂಖ್ಯೆ *", "फ़ोन नंबर *")}</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder="+91" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Gotra (Optional)", "ಗೋತ್ರ (ಐಚ್ಛಿಕ)", "गोत्र (वैकल्पिक)")}</label>
                    <input type="text" name="gotra" value={formData.gotra} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder={t("E.g. Kashyapa", "ಉದಾ: ಕಶ್ಯಪ", "उदा. कश्यप")} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Nakshatra (Optional)", "ನಕ್ಷತ್ರ (ಐಚ್ಛಿಕ)", "नक्षत्र (वैकल्पिक)")}</label>
                    <input type="text" name="nakshatra" value={formData.nakshatra} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder={t("E.g. Ashwini", "ಉದಾ: ಅಶ್ವಿನಿ", "उदा. अश्विनी")} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Select Seva *", "ಸೇವೆಯನ್ನು ಆರಿಸಿ *", "सेवा चुनें *")}</label>
                    <select name="seva" required value={formData.seva} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none bg-white min-h-[44px]">
                      <option value="" disabled>{t("Select a Seva", "ಸೇವೆಯನ್ನು ಆರಿಸಿ", "एक सेवा चुनें")}</option>
                      <optgroup label={t("Daily Sevas", "ದಿನನಿತ್ಯದ ಸೇವೆಗಳು", "दैनिक सेवा")}>
                        {dailySevas.map(seva => <option key={seva.en} value={seva.en}>{t(seva.en, seva.kn, seva.hi)}</option>)}
                      </optgroup>
                      <optgroup label={t("Special Sevas", "ವಿಶೇಷ ಸೇವೆಗಳು", "विशेष सेवा")}>
                        {specialSevas.map(seva => <option key={seva.en} value={seva.en}>{t(seva.en, seva.kn, seva.hi)}</option>)}
                      </optgroup>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Preferred Date *", "ಇಚ್ಛಿತ ದಿನಾಂಕ *", "पसंदीदा तारीख *")}</label>
                    <input type="date" name="date" required value={formData.date} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" />
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" variant="primary" className="w-full py-4 text-base shadow-lg">
                    {t("Proceed to Book Seva", "ಸೇವೆ ಬುಕ್ ಮಾಡಲು ಮುಂದುವರಿಯಿರಿ", "सेवा बुक करने के लिए आगे बढ़ें")}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
