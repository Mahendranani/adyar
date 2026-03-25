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
            "ಸೇವಾ ಬುಕಿಂಗ್ ವಿನಂತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ! ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ."));
  };

  const dailySevas = [
    { en: "Archana", kn: "ಅರ್ಚನೆ" },
    { en: "Alankara Pooja", kn: "ಅಲಂಕಾರ ಪೂಜೆ" },
    { en: "Hanuman Chalisa Recitation", kn: "ಹನುಮಾನ್ ಚಾಲೀಸಾ ಪಾರಾಯಣ" }
  ];

  const specialSevas = [
    { en: "Abhisheka", kn: "ಅಭಿಷೇಕ" },
    { en: "Sankashta Harana Pooja", kn: "ಸಂಕ್ಷ್ಮಹರ ಪೂಜೆ" },
    { en: "Festival Sevas", kn: "ಹಬ್ಬದ ಸೇವೆಗಳು" }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Page Header */}
      <section className="py-20 bg-[var(--color-saffron)] text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)]/40 to-[var(--color-deep-red)]/20 mix-blend-overlay"></div>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 drop-shadow-md">{t("Poojas & Sevas", "ಪೂಜೆಗಳು ಮತ್ತು ಸೇವೆಗಳು")}</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            {t("Participate in the divine rituals and seek the blessings of Lord Veeranjaneya.",
               "ಭಗವಂತನ ದೈವೀ ಆಚರಣೆಗಳಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಿ ಮತ್ತು ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿಯ ಕೃಪೆಗೆ ಪಾತ್ರರಾಗಿ.")}
          </p>
        </div>
      </section>

      {/* Sevas List */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Daily Sevas */}
          <div className="bg-white p-8 shadow-lg border-l-4 border-[var(--color-saffron)] rounded-r-lg">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm relative shrink-0 border-2 border-[var(--color-saffron)]/20">
                <Image src="/images/7.jpeg" alt="Daily Sevas Icon" fill className="object-cover" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-[var(--color-text-dark)]">{t("Daily Sevas", "ದಿನನಿತ್ಯದ ಸೇವೆಗಳು")}</h2>
            </div>
            <ul className="space-y-4">
              {dailySevas.map((seva, index) => (
                <li key={index} className="flex items-center space-x-3 text-gray-700 text-lg border-b border-gray-100 pb-2">
                  <span className="text-[var(--color-gold)]">✦</span>
                  <span>{t(seva.en, seva.kn)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Special Sevas */}
          <div className="bg-white p-8 shadow-lg border-l-4 border-[var(--color-deep-red)] rounded-r-lg">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm relative shrink-0 border-2 border-[var(--color-deep-red)]/10">
                <Image src="/images/8.jpeg" alt="Special Sevas Icon" fill className="object-cover" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-[var(--color-text-dark)]">{t("Special Sevas", "ವಿಶೇಷ ಸೇವೆಗಳು")}</h2>
            </div>
            <ul className="space-y-4">
              {specialSevas.map((seva, index) => (
                <li key={index} className="flex items-center space-x-3 text-gray-700 text-lg border-b border-gray-100 pb-2">
                  <span className="text-[var(--color-gold)]">✦</span>
                  <span>{t(seva.en, seva.kn)}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* Booking Form Section */}
      <section id="book-seva" className="py-20 bg-gray-50 border-t border-gray-100 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-5">
            
            {/* Form Left Side - Decorative */}
            <div className="md:col-span-2 bg-[var(--color-saffron)] p-10 text-white flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-20 text-9xl -mr-8 -mt-8">🕉️</div>
              <h3 className="text-3xl font-serif font-bold mb-4 z-10 drop-shadow-sm">{t("Book Your Seva Online", "ನಿಮ್ಮ ಸೇವೆಯನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ")}</h3>
              <p className="text-white/90 leading-relaxed mb-8 z-10">
                {t("Participate in temple rituals conveniently by booking your offering online. Fill in your details and select your desired seva.",
                   "ದೇವಸ್ಥಾನದ ಧಾರ್ಮಿಕ ವಿಧಿಗಳಲ್ಲಿ ಸುಲಭವಾಗಿ ಪಾಲ್ಗೊಳ್ಳಲು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ. ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ಸೇವೆಯನ್ನು ಆರಿಸಿ.")}
              </p>
              <div className="mt-auto z-10">
                <p className="text-sm text-white/70 mb-1">{t("Need help?", "ಸಹಾಯ ಬೇಕೇ?")}</p>
                <p className="font-semibold text-lg">+91 XXXXX XXXXX</p>
              </div>
            </div>

            {/* Form Right Side */}
            <div className="md:col-span-3 p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Full Name *", "ಪೂರ್ಣ ಹೆಸರು *")}</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder={t("Your name", "ನಿಮ್ಮ ಹೆಸರು")} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Phone Number *", "ದೂರವಾಣಿ ಸಂಖ್ಯೆ *")}</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder="+91" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Gotra (Optional)", "ಗೋತ್ರ (ಐಚ್ಛಿಕ)")}</label>
                    <input type="text" name="gotra" value={formData.gotra} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder={t("E.g. Kashyapa", "ಉದಾ: ಕಶ್ಯಪ")} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Nakshatra (Optional)", "ನಕ್ಷತ್ರ (ಐಚ್ಛಿಕ)")}</label>
                    <input type="text" name="nakshatra" value={formData.nakshatra} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder={t("E.g. Ashwini", "ಉದಾ: ಅಶ್ವಿನಿ")} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Select Seva *", "ಸೇವೆಯನ್ನು ಆರಿಸಿ *")}</label>
                    <select name="seva" required value={formData.seva} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none bg-white min-h-[44px]">
                      <option value="" disabled>{t("Select a Seva", "ಸೇವೆಯನ್ನು ಆರಿಸಿ")}</option>
                      <optgroup label={t("Daily Sevas", "ದಿನನಿತ್ಯದ ಸೇವೆಗಳು")}>
                        {dailySevas.map(seva => <option key={seva.en} value={seva.en}>{t(seva.en, seva.kn)}</option>)}
                      </optgroup>
                      <optgroup label={t("Special Sevas", "ವಿಶೇಷ ಸೇವೆಗಳು")}>
                        {specialSevas.map(seva => <option key={seva.en} value={seva.en}>{t(seva.en, seva.kn)}</option>)}
                      </optgroup>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("Preferred Date *", "ಇಚ್ಛಿತ ದಿನಾಂಕ *")}</label>
                    <input type="date" name="date" required value={formData.date} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" />
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" variant="primary" className="w-full py-4 text-base shadow-lg">
                    {t("Proceed to Book Seva", "ಸೇವೆ ಬುಕ್ ಮಾಡಲು ಮುಂದುವರಿಯಿರಿ")}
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
