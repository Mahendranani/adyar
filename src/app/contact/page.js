"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t("Message sent successfully! We will get back to you soon.",
            "ಸಂದೇಶವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ! ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.",
            "संदेश सफलतापूर्वक भेजा गया! हम जल्द ही आपसे संपर्क करेंगे।"));
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="flex flex-col min-h-screen pt-0">
      
      {/* Map Placeholder or Visual Banner */}
      <section className="h-100 sm:h-80 bg-gray-200 relative w-full flex items-center justify-center overflow-hidden">
        {/* Simulating a map visual or hero image depending on available setup */}
        <div className="absolute inset-0 bg-[var(--color-saffron)] opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)] via-transparent to-[var(--color-saffron)] opacity-40"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 drop-shadow-md">{t("Contact Us", "ಸಂಪರ್ಕಿಸಿ", "संपर्क करें")}</h1>
          <p className="text-lg text-white/90">{t("We welcome your queries and suggestions.", "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಸಲಹೆಗಳನ್ನು ನಾವು ಸ್ವಾಗತಿಸುತ್ತೇವೆ.", "हम आपके प्रश्नों और सुझावों का स्वागत करते हैं।")}</p>
        </div>
      </section>
      <section className="relative py-24 h-120 w-full flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <Image
                  src="/images/temple-hall.jpeg"
                  alt="Temple Architecture"
                  fill
                  className="object-cover "
                  unoptimized
                />
              </div>
              <div className="relative z-10 text-center px-4 my-5">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-cute-latin font-bold text-white mb-6 drop-shadow-md">{t("About the Temple", "ದೇವಸ್ಥಾನದ ಬಗ್ಗೆ", "मंदिर के बारे में")}</h1>
                <p className="text-white/80 text-sm font-md mb-4 block">{t("A sacred place of devotion dedicated to Lord Hanuman", "ಭಗವಂತ ಹನುಮಂತನಿಗೆ ಸಮರ್ಪಿತವಾದ ಭಕ್ತಿಯ ಪವಿತ್ರ ಸ್ಥಳ", "भगवान हनुमान को समर्पित भक्ति का एक पवित्र स्थान")}</p>
              </div>
            </section>

      {/* Contact Content */}
      <section className="py-20 mt-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full -mt-16">
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-gray-100 relative z-20">
          
          {/* Left Side: Contact Info */}
          <div className="lg:w-1/3 bg-[var(--color-saffron)] p-10 md:p-14 border-r border-[var(--color-saffron)]/10">
            <h2 className="text-3xl font-serif font-bold text-white mb-10">{t("Get in Touch", "ಸಂಪರ್ಕದಲ್ಲಿರಿ", "संपर्क में रहें")}</h2>
            
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="text-2xl text-[var(--color-saffron)] mt-1"></div>
                <div>
                  <h3 className="font-bold text-[var(--color-text-dark)] mb-1 uppercase text-sm">{t("Address", "ವಿಳಾಸ", "पता")}</h3>
                  <p className="text-white leading-relaxed">
                    {t("Adyar Sri Veeranjaneya Swamy Temple", "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ", "अड्यार श्री वीरान्जनेय स्वामी मंदिर")}<br/>
                    {t("Adyar, Mangaluru,", "ಅಡ್ಯಾರ್, ಮಂಗಳೂರು,", "अड्यार, मंगलुरु,")}<br/>
                    {t("Karnataka – 575007", "ಕರ್ನಾಟಕ – 575007", "कर्नाटक – 575007")}
                  </p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start space-x-4">
                <div className="text-2xl text-[var(--color-saffron)] mt-1"></div>
                <div>
                  <h3 className="font-bold text-[var(--color-text-dark)] mb-1 uppercase text-sm">{t("Temple Timings", "ದೇವಸ್ಥಾನದ ಸಮಯ", "मंदिर का समय")}</h3>
                  <p className="text-white leading-relaxed">
                    {t("Morning: 6:00 AM – 12:00 PM", "ಬೆಳಿಗ್ಗೆ: 6:00 – 12:00", "सुबह: 6:00 - 12:00")}<br/>
                    {t("Evening: 5:00 PM – 8:30 PM", "ಸಂಜೆ: 5:00 – 8:30", "शाम: 5:00 - 8:30")}
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-start space-x-4">
                <div className="text-2xl text-[var(--color-saffron)] mt-1"></div>
                <div>
                  <h3 className="font-bold text-[var(--color-text-dark)] mb-1 uppercase text-sm">{t("Contact Details", "ಸಂಪರ್ಕ ವಿವರಗಳು", "संपर्क विवरण")}</h3>
                  <p className="text-white leading-relaxed">
                    {t("Phone:", "ದೂರವಾಣಿ:", "फ़ोन:")} +91 XXXXX XXXXX<br/>
                    {t("Email:", "ಇಮೇಲ್:")} info@veeranjaneyatemple.org
                  </p>
                </div>
              </div>
            </div>

            {/* Social or extra decor */}
            <div className="mt-16 pt-8 border-t border-gray-200 text-center">
              <p className="text-sm italic text-white font-serif">{t("\"Om Sri Hanumate Namaha\"", "\"ಓಂ ಶ್ರೀ ಹನುಮತೇ ನಮಃ\"", "\"ओम श्री हनुमते नमः\"")}</p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-2/3 p-10 md:p-14 bg-white">
            <h2 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-8">{t("Send Us a Message", "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ", "हमें संदेश भेजें")}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t("Your Name *", "ನಿಮ್ಮ ಹೆಸರು *", "आपका नाम *")}</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent outline-none transition-all" placeholder={t("John Doe", "ನಿಮ್ಮ ಹೆಸರು", "आपका नाम")} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t("Email Address *", "ಇಮೇಲ್ ವಿಳಾಸ *", "ईमेल पता *")}</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t("Subject", "ವಿಷಯ", "विषय")}</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent outline-none transition-all" placeholder={t("How can we help you?", "ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?", "हम आपकी कैसे मदद कर सकते हैं?")} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t("Message *", "ಸಂದೇಶ *", "संदेश *")}</label>
                <textarea name="message" required value={formData.message} onChange={handleChange} rows="5" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent outline-none transition-all resize-none" placeholder={t("Write your message here...", "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ...", "अपना संदेश यहाँ लिखें...")}></textarea>
              </div>

              <div className="pt-4">
                <Button type="submit" variant="primary" className="px-8 py-3 text-base shadow-lg">
                  {t("Send Message", "ಸಂದೇಶ ಕಳುಹಿಸಿ", "संदेश भेजें")}
                </Button>
              </div>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
