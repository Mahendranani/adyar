"use client";
import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";

export default function DonationPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "General Donation",
    amount: "1000",
    customAmount: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmountClick = (amt) => {
    setFormData({ ...formData, amount: amt, customAmount: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalAmount = formData.customAmount || formData.amount;
    alert(t(`Initiating secure payment of ₹${finalAmount} for ${formData.category}.`, 
            `₹${finalAmount} ಮೊತ್ತದ ಸುರಕ್ಷಿತ ಪಾವತಿಯನ್ನು ${t(formData.category, {
              "General Donation": "ಸಾಮಾನ್ಯ ದೇಣಿಗೆ",
              "Festival Sponsorship": "ಹಬ್ಬದ ಪ್ರಾಯೋಜಕತ್ವ",
              "Annadanam": "ಅನ್ನದಾನ"
            }[formData.category])} ಗಾಗಿ ಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ.`,
            `₹${finalAmount} का सुरक्षित भुगतान ${t(formData.category, {
              "General Donation": "सामान्य दान",
              "Festival Sponsorship": "उत्सव प्रायोजन",
              "Annadanam": "अन्नदान"
            }[formData.category])} के लिए शुरू किया जा रहा है।`));
  };

  const categories = [
    { id: "General Donation", en: "General Donation", kn: "ಸಾಮಾನ್ಯ ದೇಣಿಗೆ", hi: "सामान्य दान" },
    { id: "Festival Sponsorship", en: "Festival Sponsorship", kn: "ಹಬ್ಬದ ಪ್ರಾಯೋಜಕತ್ವ", hi: "उत्सव प्रायोजन" },
    { id: "Annadanam", en: "Annadanam", kn: "ಅನ್ನದಾನ", hi: "अन्नदान" }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-20 bg-gray-50">
        <section className="h-64 sm:h-80 bg-gray-200 relative w-full flex items-center justify-center overflow-hidden">
        {/* Simulating a map visual or hero image depending on available setup */}
        <div className="absolute inset-0 bg-[var(--color-saffron)] opacity-90">
          <div className="absolute inset-0 z-0 opacity-40 select-none pointer-events-none">
          <Image 
            src="/images/3.jpeg" 
            alt="Discover" 
            fill 
            className="object-cover"
            unoptimized
          />
        </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)] via-transparent to-[var(--color-saffron)] opacity-40"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 drop-shadow-md">{t("Support the Temple", "ದೇವಸ್ಥಾನಕ್ಕೆ ಬೆಂಬಲ ನೀಡಿ", "मंदिर का समर्थन करें")}</h1>
          <p className="text-lg text-white/90 max-w-3xl mx-auto">
            {t("Donations help sustain temple operations, rituals, festivals, and community services. Your generous contribution ensures the continuation of our sacred traditions.",
               "ದೇಣಿಗೆಗಳು ದೇವಸ್ಥಾನದ ನಿರ್ವಹಣೆ, ಉತ್ಸವಗಳು ಮತ್ತು ಸಮುದಾಯ ಸೇವೆಗಳಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ. ನಿಮ್ಮ ಉದಾರ ಕೊಡುಗೆಯು ನಮ್ಮ ಪವಿತ್ರ ಸಂಪ್ರದಾಯಗಳ ಮುಂದುವರಿಕೆಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.",
               "दान मंदिर के संचालन, अनुष्ठानों, त्यौहारों और सामुदायिक सेवाओं को बनाए रखने में मदद करते हैं। आपका उदार योगदान हमारी पवित्र परंपराओं की निरंतरता सुनिश्चित करता है।")}
          </p>
        </div>
        </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-20">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left Side: Information */}
          <div className="lg:w-2/5 bg-[var(--color-saffron)] p-10 text-white relative flex flex-col overflow-hidden">
            <div className="absolute top-0 right-0 opacity-40 -mr-16 -mt-16">
              <Image src="/images/3.jpeg" alt="Temple Decor" width={400} height={400} className="object-cover rounded-full" />
            </div>
            <div className="relative z-10 flex-grow pt-80">
              <h3 className="text-2xl font-serif font-bold mb-8 text-white drop-shadow-sm">{t("Why Donate?", "ಯಾಕೆ ದೇಣಿಗೆ ನೀಡಬೇಕು?", "दान क्यों करें?")}</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <span className="text-white mt-1 mr-4">✓</span>
                  <p className="text-white/90">
                    <strong className="text-white">{t("General Donation:", "ಸಾಮಾನ್ಯ ದೇಣಿಗೆ:", "सामान्य दान:")}</strong> {t("Supports daily poojas, maintenance, and temple staff welfare.", "ದಿನನಿತ್ಯದ ಪೂಜೆಗಳು, ನಿರ್ವಹಣೆ ಮತ್ತು ಸಿಬ್ಬಂದಿ ಕಲ್ಯಾಣಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.", "दैनिक पूजा, रखरखाव और मंदिर के कर्मचारियों के कल्याण का समर्थन करता है।")}
                  </p>
                </li>
                <li className="flex items-start">
                  <span className="text-white mt-1 mr-4">✓</span>
                  <p className="text-white/90">
                    <strong className="text-white">{t("Festival Sponsorship:", "ಹಬ್ಬದ ಪ್ರಾಯೋಜಕತ್ವ:", "उत्सव प्रायोजन:")}</strong> {t("Funds grand celebrations like Hanuman Jayanti and Horakanike.", "ಹನುಮ ಜಯಂತಿ ಮತ್ತು ಹೊರಕಾಣಿಕೆಯಂತಹ ಭವ್ಯ ಆಚರಣೆಗಳಿಗೆ ಧನಸಹಾಯ ನೀಡುತ್ತದೆ.", "हनुमान जयंती और होरकानिके जैसे भव्य उत्सवों के लिए धन प्रदान करता है।")}
                  </p>
                </li>
                <li className="flex items-start">
                  <span className="text-white mt-1 mr-4">✓</span>
                  <p className="text-white/90">
                    <strong className="text-white">{t("Annadanam:", "ಅನ್ನದಾನ:", "अन्नदान:")}</strong> {t("Contributes to feeding thousands of devotees visiting the temple.", "ದೇವಸ್ಥಾನಕ್ಕೆ ಭೇಟಿ ನೀಡುವ ಸಾವಿರಾರು ಭಕ್ತರಿಗೆ ಅನ್ನದಾನ ನೀಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.", "मंदिर आने वाले हजारों भक्तों को भोजन कराने में योगदान देता है।")}
                  </p>
                </li>
              </ul>
            </div>
            
            <div className="relative z-10 mt-12 pt-8 border-t border-white/10 flex items-center gap-4">
              <span className="text-2xl"></span>
              <div>
                <p className="font-semibold text-[var(--color-gold)]">{t("100% Secure Transaction", "100% ಸುರಕ್ಷಿತ ವ್ಯವಹಾರ", "100% सुरक्षित लेनदेन")}</p>
                <p className="text-xs text-white/60">{t("Your payment information is encrypted and safe.", "ನಿಮ್ಮ ಪಾವತಿ ಮಾಹಿತಿಯು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿದ್ದು ಸುರಕ್ಷಿತವಾಗಿದೆ.", "आपकी भुगतान जानकारी एन्क्रिप्टेड और सुरक्षित है।")}</p>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-3/5 p-10 md:p-14">
            <h2 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-8 border-b pb-4">{t("Donation Details", "ದೇಣಿಗೆ ವಿವರಗಳು", "दान विवरण")}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">{t("Select Category *", "ಪ್ರವರ್ಗವನ್ನು ಆರಿಸಿ *")}</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {categories.map((cat) => (
                    <label key={cat.id} className={`border rounded-lg p-4 cursor-pointer text-center transition-all ${
                      formData.category === cat.id ? "border-[var(--color-saffron)] bg-[var(--color-saffron)]/5 ring-1 ring-[var(--color-saffron)]" : "border-gray-200 hover:border-gray-300"
                    }`}>
                      <input type="radio" name="category" value={cat.id} checked={formData.category === cat.id} onChange={handleChange} className="sr-only" />
                      <span className={`font-medium text-sm ${formData.category === cat.id ? "text-[var(--color-saffron)]" : "text-gray-700"}`}>
                        {t(cat.en, cat.kn, cat.hi)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Amount Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">{t("Donation Amount (₹) *", "ದೇಣಿಗೆ ಮೊತ್ತ (₹) *")}</label>
                <div className="flex flex-wrap gap-4 mb-4">
                  {["500", "1000", "5000", "10000"].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleAmountClick(amt)}
                      className={`px-6 py-2 rounded-full border text-sm font-medium transition-colors ${
                        formData.amount === amt && !formData.customAmount
                          ? "bg-[var(--color-saffron)] text-white border-[var(--color-saffron)]"
                          : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium pt-1">₹</span>
                  <input
                    type="number"
                    name="customAmount"
                    placeholder={t("Enter custom amount", "ಕಸ್ಟಮ್ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ", "कस्टम राशि दर्ज करें")}
                    value={formData.customAmount}
                    onChange={(e) => setFormData({ ...formData, customAmount: e.target.value, amount: "" })}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none"
                    min="1"
                  />
                </div>
              </div>

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t("Full Name *", "ಪೂರ್ಣ ಹೆಸರು *", "पूरा नाम *")}</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none" placeholder={t("Your name", "ನಿಮ್ಮ ಹೆಸರು", "आपका नाम")} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t("Phone Number *", "ದೂರವಾಣಿ ಸಂಖ್ಯೆ *", "फ़ोन नंबर *")}</label>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none" placeholder="+91" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t("Email Address (Optional)", "ಇಮೇಲ್ ವಿಳಾಸ (ಐಚ್ಛಿಕ)", "ईमेल पता (वैकल्पिक)")}</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none" placeholder={t("For tax receipt", "ತೆರಿಗೆ ರಸೀದಿಗಾಗಿ", "कर रसीद के लिए")} />
              </div>

              <div className="pt-6">
                <Button type="submit" variant="primary" className="w-full py-4 text-lg shadow-xl flex items-center justify-center gap-3">
                  {t("Donate Securely", "ಸುರಕ್ಷಿತವಾಗಿ ದೇಣಿಗೆ ನೀಡಿ", "सुरक्षित रूप से दान करें")}
                  <span>➔</span>
                </Button>
              </div>
            </form>

          </div>
        </div>
      </section>
    </div>
  );
}
