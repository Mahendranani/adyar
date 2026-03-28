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
      en: "Aarati",
      kn: "ಆರತಿ",
      hi: "आरती",
      price: "20"
    },
    {
      en: "Sesame & Oil Offering (Ellu Enne)",
      kn: "ಎಳ್ಳು ಮತ್ತು ಎಣ್ಣೆ ಸೇವೆ",
      hi: "तिल और तेल सेवा",
      price: "50"
    },
    {
      en: "Flower Pooja (Hoovina Pooja)",
      kn: "ಹೂವಿನ ಪೂಜೆ",
      hi: "पुष्प पूजा",
      price: "100"
    },
    {
      en: "Decoration Pooja (Alankara Pooja)",
      kn: "ಅಲಂಕಾರ ಪೂಜೆ",
      hi: "अलंकार पूजा",
      price: "250"
    },
    {
      en: "Apple Fruit Offering (Sebu Hannu)",
      kn: "ಸೇಬು ಹಣ್ಣು ಸಮರ್ಪಣೆ",
      hi: "सेब फल समर्पण",
      price: "250"
    },
    {
      en: "Sarva Seve",
      kn: "ಸರ್ವ ಸೇವೆ",
      hi: "सर्व सेवा",
      price: "500"
    },
    {
      en: "Navagraha Pooja",
      kn: "ನವಗ್ರಹ ಪೂಜೆ",
      hi: "नवग्रह पूजा",
      price: "250"
    },
    {
      en: "Vaahana Pooja (2-Wheeler)",
      kn: "ವಾಹನ ಪೂಜೆ (ಎರಡು ಚಕ್ರ)",
      hi: "वाहन पूजा (दो पहिया)",
      price: "50"
    },
    {
      en: "Vaahana Pooja (4-Wheeler)",
      kn: "ವಾಹನ ಪೂಜೆ (ನಾಲ್ಕು ಚಕ್ರ)",
      hi: "वाहन पूजा (चार पहिया)",
      price: "100"
    }
  ];

  const grandSevas = [
    {
      en: "Ranga Pooja (with Offering)",
      kn: "ರಂಗ ಪೂಜೆ (ದೇವರಿಗೆ ಕಾಣಿಕೆ ಸಹಿತ)",
      hi: "रंग पूजा (काणिके के साथ)",
      price: "4,000"
    },
    {
      en: "Uyyaale Seve with Bhajans",
      kn: "ಭಜನೆ ಸಹಿತ ಉಯ್ಯಾಲೆ ಸೇವೆ",
      hi: "भजन के साथ पालना सेवा",
      price: "2,000"
    },
    {
      en: "Uyyaale Seve with Rathotsava",
      kn: "ರಥೋತ್ಸವ ಸಹಿತ ಉಯ್ಯಾಲೆ ಸೇವೆ",
      hi: "रथोत्सव के साथ पालना सेवा",
      price: "3,000"
    },
    {
      en: "Vayusthuti Homa",
      kn: "ವಾಯುಸ್ತುತಿ ಹೋಮ",
      hi: "वायुस्तुति होम",
      price: "15,000"
    },
    {
      en: "Anna Dana (One Meal - 125 people)",
      kn: "ಒಂದು ಹೊತ್ತಿನ ಅನ್ನದಾನ (125 ಜನ)",
      hi: "अन्न दान (एक बार का भोजन - 125 लोग)",
      price: "5,600"
    },
    {
      en: "Saturday Breakfast (250 people)",
      kn: "ಶನಿವಾರ ಬೆಳಗಿನ ಉಪಾಹಾರ (250 ಜನ)",
      hi: "शनिवार सुबह का नाश्ता (250 लोग)",
      price: "5,000"
    },
    {
      en: "Pavamana Sukta Homa",
      kn: "ಪವಮಾನ ಸೂಕ್ತ ಹೋಮ",
      hi: "पवमान सूक्त होम",
      price: "10,500"
    },
    {
      en: "Pavamana Kalashabhisheka - 1 Adhyaya (Incl. Offering)",
      kn: "ಪವಮಾನ ಕಲಶಾಭಿಷೇಕ - 1 ಅಧ್ಯಾಯ (ದೇವರಿಗೆ ಕಾಣಿಕೆ ಸಹಿತ)",
      hi: "पवमान कलशाभिषेक - 1 अध्याय (काणिके के साथ)",
      price: "1,000"
    },
    {
      en: "Pavamana Kalashabhisheka - 2 Adhyayas (Incl. Offering)",
      kn: "ಪವಮಾನ ಕಲಶಾಭಿಷೇಕ - 2 ಅಧ್ಯಾಯ (ದೇವರಿಗೆ ಕಾಣಿಕೆ ಸಹಿತ)",
      hi: "पवमान कलशाभिषेक - 2 अध्याय (काणिके के साथ)",
      price: "2,000"
    },
    {
      en: "Pavamana Kalashabhisheka - 3 Adhyayas (Incl. Offering)",
      kn: "ಪವಮಾನ ಕಲಶಾಭಿಷೇಕ - 3 ಅಧ್ಯಾಯ (ದೇವರಿಗೆ ಕಾಣಿಕೆ ಸಹಿತ)",
      hi: "पवमान कलशाभिषेक - 3 अध्याय (काणिके के साथ)",
      price: "3,000"
    },
    {
      en: "Pavamana Kalashabhisheka - 4 Adhyayas (Incl. Offering)",
      kn: "ಪವಮಾನ ಕಲಶಾಭಿಷೇಕ - 4 ಅಧ್ಯಾಯ (ದೇವರಿಗೆ ಕಾಣಿಕೆ ಸಹಿತ)",
      hi: "पवमान कलशाभिषेक - 4 अध्याय (काणिके के साथ)",
      price: "4,000"
    },
    {
      en: "Honey Abhisheka (Saturdays - Only Carry Honey)",
      kn: "ಜೇನುತುಪ್ಪ ಅಭಿಷೇಕ (ಶನಿವಾರ ಮಾತ್ರ, ಜೇನು ತರಬೇಕು)",
      hi: "शहद अभिषेक (केवल शनिवार - शहद लाएं)",
      price: "2,500"
    },
    {
      en: "Permanent Pooja (Shashwatha Pooja)",
      kn: "ಶಾಶ್ವತ ಪೂಜೆ",
      hi: "शाश्वत पूजा (स्थायी पूजा)",
      price: "5,000"
    }
  ];

  const allSevas = [...dailySevas, ...grandSevas];

  return (
    <div className="flex flex-col min-h-screen pt-0">
      {/* Page Header */}
      <section className="py-20 h-100 w-full bg-[var(--color-saffron)] text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)]/40 to-[var(--color-deep-red)]/20 mix-blend-overlay">
          <div className="absolute inset-0 z-0 opacity-40 select-none pointer-events-none">
          <Image 
            src="/images/2.jpeg" 
            alt="Discover" 
            fill 
            className="object-cover"
            unoptimized
          />
        </div>
          </div>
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
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-full mx-auto w-full">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {allSevas.map((seva, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-md border border-[var(--color-saffron)]/10 hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
              {/* Om Watermark */}
              <div className="absolute top-4 right-4 text-4xl text-[var(--color-saffron)]/5 font-serif select-none group-hover:text-[var(--color-saffron)]/10 transition-colors">
                ॐ
              </div>

              <div className="relative z-10">
                <h3 className="text-lg font-bold text-[var(--color-text-dark)] mb-3 min-h-[48px] leading-tight group-hover:text-[var(--color-saffron)] transition-colors">
                  {t(seva.en, seva.kn, seva.hi)}
                </h3>

                <div className="inline-block bg-[var(--color-light-cream)] px-3 py-1 rounded-lg border border-[var(--color-saffron)]/20 mb-6">
                  <span className="text-[var(--color-saffron)] font-bold text-sm">₹{seva.price}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <a
                    href="tel:+919845267451"
                    className="flex items-center justify-center w-full py-2 px-3 rounded-lg bg-orange-50 border border-[var(--color-saffron)] text-[var(--color-saffron)] font-bold text-[10px] uppercase hover:bg-[var(--color-saffron)] hover:text-white transition-all shadow-sm"
                  >
                    <span>{t("Book via Call", "ಕರೆ ಮಾಡಿ ಬುಕ್ ಮಾಡಿ", "कॉल द्वारा बुक करें")}</span>
                  </a>

                  <a
                    href="#book-seva"
                    className="flex items-center justify-center w-full py-2 px-3 rounded-lg bg-[var(--color-saffron)] text-white font-bold text-[10px] uppercase shadow-md hover:bg-orange-600 transition-all"
                  >
                    <span>{t("Book & Pay", "ಬುಕ್ ಮಾಡಿ ಪಾವತಿಸಿ", "बुक करें और भुगतान करें")}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Note Box */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--color-light-cream)] border-2 border-dashed border-[var(--color-saffron)]/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="text-5xl text-[var(--color-saffron)]">🕉️</div>
            <div>
              <p className="text-[var(--color-text-dark)] leading-relaxed italic font-serif text-lg">
                {t("Note: Sri Satyanarayana Pooja, Sri Shaneeshwara Pooja, and various remedial poojas are performed upon request. For horoscope analysis, remedies, and pooja details, please contact Vedamurthi Sri Sitarama Acharya (+91 9845267451).",
                  "ವಿ.ಸೂ : ಭಕ್ತರುಗಳು ಇಚ್ಛಿಸುವ ದಿನದಂದು ಕ್ಷೇತ್ರದಲ್ಲಿ ಶ್ರೀ ಸತ್ಯ ನಾರಾಯಣ ಪೂಜೆ, ಶ್ರೀ ಶನೀಶ್ವರ ಪೂಜೆ ಅಲ್ಲದೇ ವಿವಿಧ ರೀತಿಯ ಪರಿಹಾರ ಪೂಜೆಗಳನ್ನು ನಡೆಸಿಕೊಡಲಾಗುವುದು. ಜಾತಕಾದಿ ದೋಷಗಳು ಮತ್ತು ಅದರ ಪರಿಹಾರಗಳ ಬಗ್ಗೆ ಹಾಗೂ ವಿವಿಧ ಪೂಜೆಗಳ ಬಗ್ಗೆ ವೇದಮೂರ್ತಿ ಶ್ರೀ ಸೀತಾರಾಮ ಆಚಾರ್ಯ ರವರನ್ನು ( ನಂ. 9845267451) ಸಂಪರ್ಕಿಸಬಹುದು.",
                  "विशेष सूचना: श्री सत्यनारायण पूजा, श्री शनीश्वर पूजा और विभिन्न निवारण पूजाएं आयोजित की जाती हैं। कुंडली विश्लेषण, उपायों और पूजा विवरण के लिए कृपया वेदमूर्ति श्री सीताराम आचार्य (+91 9845267451) से संपर्क करें।")}
              </p>
            </div>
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
              <h3 className="text-3xl font-serif font-bold mb-4 z-10 drop-shadow-sm">{t("Book Your Seva Online", "ನಿಮ್ಮ ಸೇವೆಯನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ", "अपनी सेवा ऑनलाइन बुक करें")}</h3>
              <p className="text-white/90 leading-relaxed mb-8 z-10">
                {t("Participate in temple rituals conveniently by booking your offering online. Fill in your details and select your desired seva.",
                  "ದೇವಸ್ಥಾನದ ಧಾರ್ಮಿಕ ವಿಧಿಗಳಲ್ಲಿ ಸುಲಭವಾಗಿ ಪಾಲ್ಗೊಳ್ಳಲು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ. ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ಸೇವೆಯನ್ನು ಆರಿಸಿ.",
                  "ऑनलाइन बुकिंग करके मंदिर के अनुष्ठानों में आसानी से भाग लें। अपना विवरण भरें और अपनी इच्छित सेवा चुनें।")}
              </p>
              <div className="mt-auto z-10">
                <p className="text-sm text-white/70 mb-1">{t("Vedamurthi Sri Sitarama Acharya", "ವೇದಮೂರ್ತಿ ಶ್ರೀ ಸೀತಾರಾಮ ಆಚಾರ್ಯ", "वेदमूर्ति श्री सीताराम आचार्य")}</p>
                <p className="text-sm text-white/70 mb-1">{t("Need help?", "ಸಹಾಯ ಬೇಕೇ?", "सहायता चाहिए?")}</p>
                <p className="font-semibold text-lg hover:underline"><a href="tel:+919845267451">+91 98452 67451</a></p>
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
                      <optgroup label={t("Grand Sevas", "ವಿಶೇಷ ಸೇವೆಗಳು", "भव्य सेवा")}>
                        {grandSevas.map(seva => <option key={seva.en} value={seva.en}>{t(seva.en, seva.kn, seva.hi)}</option>)}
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
